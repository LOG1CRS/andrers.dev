import { MONOGRAM } from "../monogram-path";
import font from "./glyphs.json";

type Glyph = { w: number[]; c: string; a: number[]; b: number[] };
const glyphs = font.glyphs as Record<string, Glyph>;

/** Box every word fills, in world units. Same block for all: only the width axis changes. */
export type Block = { w: number; h: number; pad: number; rows: 1 | 2 };
export const LANDSCAPE: Block = { w: 3.3, h: 1.02, pad: 0.3, rows: 1 };
export const PORTRAIT: Block = { w: 1.5, h: 1.62, pad: 0.3, rows: 2 };

const TRACK = 26; // font units between letters
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Draws one line so that it fills x, y, w, h exactly, choosing the font width that fits. */
function drawLine(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, w: number, h: number) {
  const set = [...text].map((ch) => glyphs[ch]).filter(Boolean);
  if (!set.length) return;
  const scale = h / font.cap;
  const target = w / scale - TRACK * (set.length - 1);
  const n = set.reduce((s, g) => s + g.w[0], 0);
  const m = set.reduce((s, g) => s + g.w[1], 0);
  const t = Math.min(1, Math.max(0, (target - n) / (m - n)));
  // whatever the width axis cannot absorb is a small horizontal scale, capped for short words
  const sx = Math.min(1.6, target / lerp(n, m, t));
  let cx = x + (w - (lerp(n, m, t) * sx + TRACK * (set.length - 1)) * scale) / 2;
  for (const g of set) {
    let i = 0;
    const pt = (): [number, number] => {
      const px = lerp(g.a[i], g.b[i], t) * sx;
      const py = lerp(g.a[i + 1], g.b[i + 1], t);
      i += 2;
      return [cx + px * scale, y + h - py * scale];
    };
    ctx.beginPath();
    for (const c of g.c) {
      if (c === "M") ctx.moveTo(...pt());
      else if (c === "L") ctx.lineTo(...pt());
      else if (c === "Q") ctx.quadraticCurveTo(...pt(), ...pt());
      else ctx.closePath();
    }
    ctx.fill();
    cx += (lerp(g.w[0], g.w[1], t) * sx + TRACK) * scale;
  }
}

/**
 * Lower envelope of parabolas (Felzenszwalb & Huttenlocher): for each position, the index
 * of the nearest site.
 */
function nearest(f: Float64Array, v: Int32Array, z: Float64Array, n: number) {
  let k = 0;
  v[0] = 0;
  z[0] = -1e20;
  z[1] = 1e20;
  for (let q = 1; q < n; q++) {
    let s: number;
    do {
      const r = v[k];
      s = (f[q] + q * q - f[r] - r * r) / (2 * (q - r));
    } while (s <= z[k] && --k > -1);
    k++;
    v[k] = q;
    z[k] = s;
    z[k + 1] = 1e20;
  }
}

/** Signed distance in pixels to the exact contour, not to the pixel that contains it. */
function distances(alpha: Float32Array, w: number, h: number) {
  const at = (x: number, y: number) =>
    alpha[Math.min(h - 1, Math.max(0, y)) * w + Math.min(w - 1, Math.max(0, x))];
  const ex = new Float32Array(w * h); // contour point of each edge pixel
  const ey = new Float32Array(w * h);
  const nx = new Float32Array(w * h); // outward normal
  const ny = new Float32Array(w * h);
  const grid = new Float64Array(w * h).fill(1e12);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const a = alpha[i];
      if (a === 0) continue;
      if (a === 1 && at(x - 1, y) && at(x + 1, y) && at(x, y - 1) && at(x, y + 1)) continue;
      const gx =
        2 * (at(x - 1, y) - at(x + 1, y)) +
        at(x - 1, y - 1) -
        at(x + 1, y - 1) +
        at(x - 1, y + 1) -
        at(x + 1, y + 1);
      const gy =
        2 * (at(x, y - 1) - at(x, y + 1)) +
        at(x - 1, y - 1) -
        at(x - 1, y + 1) +
        at(x + 1, y - 1) -
        at(x + 1, y + 1);
      const l = Math.hypot(gx, gy) || 1;
      nx[i] = gx / l;
      ny[i] = gy / l;
      ex[i] = x + nx[i] * (a - 0.5);
      ey[i] = y + ny[i] * (a - 0.5);
      grid[i] = 0;
    }
  const n = Math.max(w, h);
  const f = new Float64Array(n);
  const v = new Int32Array(n);
  const z = new Float64Array(n + 1);
  const row = new Int32Array(w * h);
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) f[y] = grid[y * w + x];
    nearest(f, v, z, h);
    for (let y = 0, k = 0; y < h; y++) {
      while (z[k + 1] < y) k++;
      row[y * w + x] = v[k];
      grid[y * w + x] = (y - v[k]) ** 2 + f[v[k]];
    }
  }
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) f[x] = grid[y * w + x];
    nearest(f, v, z, w);
    for (let x = 0, k = 0; x < w; x++) {
      while (z[k + 1] < x) k++;
      const s = row[y * w + v[k]] * w + v[k];
      const dx = x - ex[s];
      const dy = y - ey[s];
      const far = Math.hypot(dx, dy);
      const i = y * w + x;
      const d = far < 2 ? Math.abs(dx * nx[s] + dy * ny[s]) : far;
      out[i] = alpha[i] > 0.5 ? -d : d;
    }
  }
  return out;
}

export type Sdf = { data: Float32Array; w: number; h: number };

/** Signed distance field of a word, in world units: negative inside the letters. */
export function wordSdf(text: string, block: Block, oneLine = false): Sdf {
  const W = block.w + block.pad * 2;
  const H = block.h + block.pad * 2;
  const k = Math.sqrt((block.rows === 1 ? 190_000 : 170_000) / (W * H)); // px per world unit
  const w = Math.round(W * k);
  const h = Math.round(H * k);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  const lines = oneLine ? [text.replace("/", "")] : text.split("/");
  if (text === "AR") {
    const mh = block.rows === 1 ? block.h : block.w / 1.94;
    ctx.translate((block.pad + (block.w - mh * 1.94) / 2) * k, (block.pad + block.h - mh) * k);
    ctx.scale((mh * k) / 100, (mh * k) / 100);
    ctx.fill(new Path2D(MONOGRAM), "evenodd");
  } else if (block.rows === 1 || lines.length === 1) {
    const one = lines.join("");
    // a single short line keeps its proportions and stands on the base of the tall block
    const lh = block.rows === 1 ? block.h : Math.min(block.h, block.w * (one.length > 5 ? 0.42 : 0.6));
    drawLine(ctx, one, block.pad * k, (block.pad + block.h - lh) * k, block.w * k, lh * k);
  } else {
    const gap = 0.07;
    const lh = (block.h - gap * (lines.length - 1)) / lines.length;
    lines.forEach((l, i) =>
      drawLine(ctx, l, block.pad * k, (block.pad + i * (lh + gap)) * k, block.w * k, lh * k),
    );
  }
  const px = ctx.getImageData(0, 0, w, h).data;
  const alpha = new Float32Array(w * h);
  // flipped vertically: texture v grows upwards
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) alpha[(h - 1 - y) * w + x] = px[(y * w + x) * 4 + 3] / 255;
  const data = distances(alpha, w, h);
  for (let i = 0; i < data.length; i++) data[i] /= k;
  // a light blur keeps the bevels of the glass free of pixel steps
  const tmp = new Float32Array(w * h);
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < w * h; i++)
      tmp[i] = (data[Math.max(0, i - 1)] + 2 * data[i] + data[Math.min(w * h - 1, i + 1)]) / 4;
    for (let i = 0; i < w * h; i++)
      data[i] = (tmp[i - w] ?? tmp[i]) / 4 + tmp[i] / 2 + (tmp[i + w] ?? tmp[i]) / 4;
  }
  return { data, w, h };
}
