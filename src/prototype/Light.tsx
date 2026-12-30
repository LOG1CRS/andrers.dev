"use client";

import { useEffect, useRef } from "react";
import { clamp, onFrame, pointer, reduced } from "./scroll";

/**
 * The visitor's light: draws the pointer, lights the edge of the navigation bar and
 * brings into focus whatever carries data-focus when the light gets close to it.
 */
export function Light() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced()) return;
    const root = document.documentElement;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const bar = document.querySelector<HTMLElement>(".bar");
    const beam = document.querySelector<HTMLElement>("[data-beam]");
    const lines = [...document.querySelectorAll<HTMLElement>("[data-focus]")].map((el) => ({
      el,
      f: 0,
      seen: 0,
      to: 0,
    }));
    lines.forEach(({ el }) => el.style.setProperty("--f", "0"));
    let hx = 0;
    let hy = 0;

    const over = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      root.classList.add("has-light");
      ref.current?.toggleAttribute("data-over", !!(e.target as Element).closest?.("a, button"));
    };
    const leave = () => root.classList.remove("has-light");
    if (fine) {
      document.addEventListener("pointerover", over);
      document.documentElement.addEventListener("pointerleave", leave);
    }

    const stop = onFrame((time) => {
      if (fine && ref.current) {
        hx += (pointer.x - hx) * 0.2;
        hy += (pointer.y - hy) * 0.2;
        ref.current.style.setProperty("--x", `${pointer.x}px`);
        ref.current.style.setProperty("--y", `${pointer.y}px`);
        ref.current.style.setProperty("--hx", `${hx}px`);
        ref.current.style.setProperty("--hy", `${hy}px`);
        if (bar) {
          const r = bar.getBoundingClientRect();
          bar.style.setProperty("--mx", `${pointer.x - r.left}px`);
          bar.style.setProperty("--my", `${pointer.y - r.top}px`);
        }
      }
      const vh = innerHeight;
      for (const l of lines) {
        if (l.f > 0.995) continue;
        const r = l.el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        if (!l.seen) l.seen = time;
        const cy = (r.top + r.bottom) / 2;
        let near: number;
        if (fine && time - pointer.at < 9000) {
          const dx = Math.max(r.left - pointer.x, 0, pointer.x - r.right);
          const dy = Math.max(r.top - pointer.y, 0, pointer.y - r.bottom);
          near = 1 - clamp((Math.hypot(dx, dy) - 10) / 190);
        } else near = 1 - clamp((cy - vh * 0.56) / (vh * 0.3));
        // nobody has to play to read: every line resolves by itself after a moment
        if (time - l.seen > 3800 || r.top < vh * 0.2) near = 1;
        l.to = Math.max(l.to, near);
        l.f += (l.to - l.f) * 0.09;
        l.el.style.setProperty("--f", (l.f > 0.995 ? 1 : l.f).toFixed(3));
      }
      if (beam) {
        const r = beam.getBoundingClientRect();
        if (r.top < vh && r.bottom > 0)
          beam.style.setProperty("--open", clamp((vh - r.top) / (vh * 0.62)).toFixed(3));
      }
    });
    return () => {
      stop();
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      leave();
    };
  }, []);

  return (
    <div ref={ref} className="light" aria-hidden="true">
      <i />
      <b />
    </div>
  );
}
