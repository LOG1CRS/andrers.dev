/** Shared frame loop: one rAF for the whole page, and one pointer. */
type Tick = (time: number) => void;
const ticks = new Set<Tick>();
let id = 0;
const loop = (t: number) => {
  ticks.forEach((f) => f(t));
  id = requestAnimationFrame(loop);
};
export function onFrame(f: Tick) {
  ticks.add(f);
  if (!id) id = requestAnimationFrame(loop);
  return () => {
    ticks.delete(f);
    if (!ticks.size) {
      cancelAnimationFrame(id);
      id = 0;
    }
  };
}

/** Last known light position in CSS pixels. `at` is when it last moved. */
export const pointer = { x: -1e4, y: -1e4, at: -1e6, touch: false };
if (typeof window !== "undefined") {
  const move = (e: PointerEvent) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.at = performance.now();
    pointer.touch = e.pointerType === "touch";
  };
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerdown", move, { passive: true });
}

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
