import { hallFragment } from "./hall.glsl";
import { createQuad } from "./quad";
import { LANDSCAPE, PORTRAIT, wordSdf, type Block } from "./sdf";

/** Each word of glass and the word its light casts. A slash splits it in two on portrait. */
export const SCENES = [
  { glass: "DA/TA", cast: "PRO/DUCT" },
  { glass: "PRO/DUCT", cast: "IMP/ACT" },
  { glass: "IMP/ACT", cast: "CHA/NGE" },
  { glass: "GSF", cast: "RE/USE" },
  { glass: "AR", cast: "HEL/LO" },
] as const;

export type HallState = {
  /** position along SCENES; fractions are the moment one word becomes the next */
  scene: number;
  /** pointer, -1..1 from the centre of the screen, or null when idle */
  pointer: [number, number] | null;
  /** strength of the projection, 0..1 */
  power: number;
  /** presence of the glass, 0..1 */
  solid: number;
  /** extra defocus */
  blur: number;
  /** camera advance, 0..1 */
  dolly: number;
  still: boolean;
};

const damp = (a: number, b: number, k: number, dt: number) => b + (a - b) * Math.exp(-k * dt);
const smooth = (t: number) => t * t * (3 - 2 * t);

export function createHall(canvas: HTMLCanvasElement) {
  const coarse = matchMedia("(pointer: coarse)").matches;
  const quad = createQuad(
    canvas,
    hallFragment(
      coarse
        ? { fog: 9, dispersion: false, reflection: true }
        : { fog: 18, dispersion: true, reflection: true },
    ),
  );
  if (!quad) return null;
  const { gl } = quad;
  quad.unit("tGlass0", 0);
  quad.unit("tGlass1", 1);
  quad.unit("tCast0", 2);
  quad.unit("tCast1", 3);

  let block: Block = LANDSCAPE;
  let cache = new Map<string, WebGLTexture>();
  const word = (text: string, glass = false) => {
    const key = glass ? `${text}|` : text;
    let t = cache.get(key);
    if (!t) {
      const f = wordSdf(text, block, glass);
      t = quad.field(f.data, f.w, f.h);
      cache.set(key, t);
    }
    return t;
  };

  // resolution adapts to the machine: the scene must stay fluid before it is sharp
  let scale = coarse ? 0.7 : 0.85;
  let slow = 0;
  let fast = 0;
  let cssW = 0;
  let cssH = 0;

  const light = { x: 0, y: 0 };
  const now = { power: 0, solid: 0, blur: 1, dolly: 0, warm: 0, focus: 0 };
  let custom: string | null = null;
  let customAt = 0;
  let last = 0;

  const resize = () => {
    cssW = canvas.clientWidth;
    cssH = canvas.clientHeight;
    const next = cssW / cssH < 0.85 ? PORTRAIT : LANDSCAPE;
    if (next !== block) {
      cache.forEach((t) => gl.deleteTexture(t));
      cache = new Map();
      block = next;
    }
  };
  resize();

  return {
    resize,
    /** Replaces the last projection: the hidden detail. */
    say(text: string | null) {
      custom = text;
      customAt = performance.now();
    },
    warm(scene: number) {
      const i = Math.min(SCENES.length - 1, Math.max(0, scene));
      word(SCENES[i].glass, true);
      word(SCENES[i].cast);
    },
    frame(time: number, s: HallState) {
      const dt = Math.min(0.05, last ? (time - last) / 1000 : 0.016);
      if (last && !s.still) {
        const ms = time - last;
        slow = ms > 24 ? slow + 1 : Math.max(0, slow - 0.5);
        fast = ms < 14 ? fast + 1 : 0;
        if (slow > 12 && scale > 0.4) {
          scale -= 0.1;
          slow = 0;
        } else if (fast > 400 && scale < 0.9) {
          scale += 0.05;
          fast = 0;
        }
      }
      last = time;
      const T = s.still ? 4 : time / 1000;
      const tall = block === PORTRAIT;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const budget = coarse ? 520_000 : 1_900_000;
      const px = Math.min(1, Math.sqrt(budget / (cssW * cssH * dpr * dpr))) * dpr * scale;
      quad.size(Math.max(2, Math.round(cssW * px)), Math.max(2, Math.round(cssH * px)));

      const i = Math.min(SCENES.length - 1, Math.floor(s.scene));
      const j = Math.min(SCENES.length - 1, i + 1);
      const f = smooth(Math.min(1, Math.max(0, (s.scene - i - 0.25) / 0.5)));
      const change = 1 - Math.abs(f * 2 - 1); // 1 in the middle of a transformation

      const warmTo = custom !== null ? 1 : 0;
      const k = s.still ? 1e3 : 1;
      now.power = damp(now.power, s.power * (1 - change * 0.35), 3 * k, dt);
      now.solid = damp(now.solid, s.solid, 5 * k, dt);
      now.dolly = damp(now.dolly, s.dolly, 5 * k, dt);
      now.warm = damp(now.warm, warmTo, 3 * k, dt);

      // at rest the light breathes around the point where the word resolves
      const idle = [Math.sin(T * 0.31) * 0.22, Math.sin(T * 0.23 + 1) * 0.16];
      const p = custom !== null ? idle : (s.pointer ?? idle);
      const glassX = tall ? 0 : 1.15;
      const homeX = tall ? 0 : 1.58;
      const homeY = tall ? -1.52 : -1.42;
      const toX = homeX + p[0] * (tall ? 0.55 : 1.0);
      const toY = homeY + p[1] * (tall ? 0.45 : 0.5) - change * 0.2;
      const lk = (s.pointer ? 4.5 : 1.6) * k;
      light.x = damp(light.x || homeX, toX, lk, dt);
      light.y = damp(light.y || homeY, toY, lk, dt);
      // off that point the projection loses focus, but the word can always be read
      const away = Math.hypot((light.x - homeX) * (tall ? 1.4 : 0.9), (light.y - homeY) * 1.5);
      const typed = custom !== null ? Math.exp(-(time - customAt) / 260) * 0.5 : 0;
      now.blur = damp(
        now.blur,
        Math.min(1, Math.min(0.13, Math.max(0, away - 0.32) * 0.3) + change * 0.8 + s.blur + typed),
        6 * k,
        dt,
      );

      const floor = -1.62;
      const d = now.dolly;
      quad.set("uTime", T);
      quad.set("uFloor", floor);
      quad.set("uHalf", block.w / 2 + block.pad, block.h / 2 + block.pad);
      quad.set("uGlass", glassX, floor + 0.62 + block.h / 2 + 0.005);
      quad.set("uLight", light.x, light.y, tall ? 2.9 : 2.5);
      const sway = s.still ? 0 : Math.sin(T * 0.17) * 0.1 + (light.x - homeX) * -0.16;
      if (tall) {
        quad.set("uCam", sway, 0.15 + d * 0.1, 7.6 - d * 1.1);
        quad.set("uLook", 0, -0.95, -2);
        // tablets are wider: the projection grows with them
        const wide = Math.pow(Math.min(1, 0.462 / (cssW / cssH)), 0.3);
        quad.set("uFov", 2 * Math.atan(Math.tan(0.585) * wide));
      } else {
        const aspect = cssW / cssH;
        quad.set("uCam", sway + d * 0.5, -0.2 + d * 0.1, 7.5 - d * 1.3);
        quad.set("uLook", 0.1 + d * 0.25, 0.42, -3);
        // keep the projection whole on narrower screens
        quad.set("uFov", 2 * Math.atan(Math.tan(0.33) * Math.max(1, 1.62 / aspect)));
      }
      quad.set("uMorph", f);
      quad.set("uBlur", now.blur);
      quad.set("uPower", now.power);
      quad.set("uSolid", now.solid);
      quad.set("uWarm", now.warm);
      // all words first: creating a texture disturbs the unit that is active at that moment
      const cast1 = custom !== null && j === SCENES.length - 1 ? custom || "HOLA" : SCENES[j].cast;
      [
        word(SCENES[i].glass, true),
        word(SCENES[j].glass, true),
        word(i === j ? cast1 : SCENES[i].cast),
        word(cast1),
      ].forEach((t, unit) => quad.bind(unit, t));
      quad.draw();
    },
    get scale() {
      return scale;
    },
    destroy() {
      cache.forEach((t) => gl.deleteTexture(t));
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
export type Hall = NonNullable<ReturnType<typeof createHall>>;
