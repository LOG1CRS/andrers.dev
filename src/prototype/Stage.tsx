"use client";

import { useEffect, useRef } from "react";
import { createHall, type HallState } from "./gl/hall";
import { clamp, onFrame, pointer, reduced } from "./scroll";

/** Lets the signature speak to the scene without sharing React state. */
export const signature: { say: (text: string | null) => void } = { say: () => {} };

type Anchor = { el: HTMLElement; v: number[] };
const KEYS = ["scene", "power", "solid", "dolly"] as const;

/**
 * The hall lives behind the whole page. Sections declare the state they need with
 * data-hall="scene power solid dolly"; the scroll travels between those states.
 */
export function Stage() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const hall = createHall(canvas);
    const root = document.documentElement;
    if (!hall) {
      root.classList.add("no-gl");
      return;
    }
    signature.say = hall.say;

    const anchors: Anchor[] = [...document.querySelectorAll<HTMLElement>("[data-hall]")].map((el) => ({
      el,
      v: el.dataset.hall!.split(" ").map(Number),
    }));
    let spans: { from: number; to: number; open: boolean; top: number; bottom: number }[] = [];
    let vh = 0;
    const measure = () => {
      vh = window.innerHeight;
      hall.resize();
      spans = anchors.map(({ el }) => {
        const r = el.getBoundingClientRect();
        const top = r.top + scrollY;
        const half = Math.min(r.height, vh) / 2;
        return {
          from: top + half,
          to: top + r.height - half,
          open: !el.hasAttribute("data-covers"),
          top,
          bottom: top + r.height,
        };
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);

    const still = reduced();
    let drawn = "";
    let shown = false;
    let scene = 0;
    let warmed = 0;

    const stop = onFrame((time) => {
      const y = scrollY;
      const c = y + vh / 2;
      const visible = spans.some((s) => s.open && s.bottom > y && s.top < y + vh);
      if (!visible) return;

      let v = anchors[anchors.length - 1].v;
      for (let i = 0; i < spans.length; i++) {
        if (c <= spans[i].to) {
          if (c >= spans[i].from || i === 0) v = anchors[i].v;
          else {
            const a = spans[i - 1].to;
            const t = clamp((c - a) / (spans[i].from - a));
            v = still
              ? anchors[t < 0.5 ? i - 1 : i].v
              : anchors[i].v.map((n, k) => anchors[i - 1].v[k] + (n - anchors[i - 1].v[k]) * t);
          }
          break;
        }
      }
      const s = Object.fromEntries(KEYS.map((k, i) => [k, v[i]])) as Record<(typeof KEYS)[number], number>;
      scene = still || Math.abs(s.scene - scene) > 1.2 ? s.scene : scene + (s.scene - scene) * 0.14;

      if (still) {
        const key = `${v.join()}|${innerWidth}x${innerHeight}`;
        if (key === drawn) return;
        drawn = key;
      }
      const active = !still && performance.now() - pointer.at < (pointer.touch ? 2600 : 9000);
      const state: HallState = {
        scene,
        power: s.power,
        solid: s.solid,
        dolly: s.dolly,
        blur: 0,
        still,
        pointer: active ? [(pointer.x / innerWidth) * 2 - 1, 1 - (pointer.y / vh) * 2] : null,
      };
      hall.frame(time, state);
      if (!shown) {
        shown = true;
        root.classList.add("lit");
      }
      // the remaining words are prepared one at a time, once the page is quiet
      if (warmed < 5 && time > 2500 + warmed * 500) hall.warm(warmed++);
    });

    return () => {
      stop();
      ro.disconnect();
      window.removeEventListener("resize", measure);
      hall.destroy();
    };
  }, []);

  return <canvas ref={ref} className="hall" aria-hidden="true" />;
}
