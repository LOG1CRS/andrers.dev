"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { work } from "./content";
import { benchFragment } from "./gl/bench.glsl";
import { createQuad } from "./gl/quad";
import { clamp, onFrame, reduced } from "./scroll";

/** Same condition as the stylesheet: a stage only where there is motion and height for it. */
const STAGE = "(prefers-reduced-motion: no-preference) and (min-height: 561px)";

/**
 * The case. Without JavaScript, or with reduced motion, it is a plain sequence of blocks.
 * Otherwise the stage stays in place while the scroll takes the rays from chaos to order.
 */
export function Work() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const story = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const slab = useRef<HTMLParagraphElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [live, setLive] = useState(false);
  const [pick, setPick] = useState(0);
  const picked = useRef(0);

  useEffect(() => {
    setLive(true);
    const root = section.current!;
    const stage = matchMedia(STAGE);
    const quad = createQuad(canvas.current!, benchFragment);
    const sel = [1, 0, 0];
    let p = 0;
    let step = -1;
    let drawn = "";
    const stop = onFrame((time) => {
      const r = track.current!.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const still = !stage.matches;
      root.toggleAttribute("data-still", still);
      const to = still ? 1 : clamp((-r.top + innerHeight * 0.3) / (r.height - innerHeight * 0.9));
      p = still ? 1 : p + (to - p) * 0.12;
      const s = p < 0.3 ? 0 : p < 0.66 ? 1 : 2;
      if (s !== step) root.dataset.step = String((step = s));
      if (!quad) return;
      const key = `${picked.current}|${innerWidth}`;
      if (still && key === drawn) return;
      drawn = key;
      const c = canvas.current!.getBoundingClientRect();
      const b = slab.current!.getBoundingClientRect();
      const t = tabs.current.map((el) => el!.getBoundingClientRect());
      for (let i = 0; i < 3; i++) sel[i] += ((picked.current === i ? 1 : 0) - sel[i]) * (still ? 1 : 0.12);
      const px = Math.min(devicePixelRatio || 1, 1.75);
      quad.size(Math.round(c.width * px), Math.round(c.height * px));
      quad.set("uPx", px);
      quad.set("uP", p);
      quad.set("uTime", reduced() ? 0 : time / 1000);
      quad.set("uSlab", b.left - c.left, b.top - c.top, b.right - c.left, b.bottom - c.top);
      quad.set(
        "uLand",
        ...(t.map((q) => (q.left + q.right) / 2 - c.left) as [number, number, number]),
        t[0].top - c.top - 4,
      );
      const q = story.current!.getBoundingClientRect();
      quad.set("uText", q.left - c.left, q.top - c.top, q.right - c.left, q.bottom - c.top);
      quad.set("uSel", sel[0], sel[1], sel[2]);
      quad.draw();
    });
    return stop;
  }, []);

  const choose = (i: number) => {
    picked.current = i;
    setPick(i);
  };
  const keys = (e: KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? 2 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d) % 3;
    choose(n);
    tabs.current[n]?.focus();
  };
  // reaching the products with the keyboard takes the stage to the moment they exist
  const reveal = () => {
    const { step, still } = section.current!.dataset;
    const r = track.current!;
    if (step === "2" || still !== undefined) return;
    scrollTo({ top: scrollY + r.getBoundingClientRect().bottom - innerHeight });
  };

  return (
    <section
      ref={section}
      id="work"
      className="work"
      data-live={live || undefined}
      data-hall="3 0 0 0"
      data-covers
    >
      <div ref={track} className="work-track">
        <div className="work-stage">
          <canvas ref={canvas} className="work-bench" aria-hidden="true" />
          <div ref={story} className="work-story">
            <h2>{work.title}</h2>
            <p className="work-place">
              {work.name}, {work.place}
            </p>
            <ol className="work-steps">
              {work.steps.map((s) => (
                <li key={s.label}>
                  <h3>{s.label}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="work-glass">
            <p ref={slab} className="work-slab">
              {work.name}
            </p>
            <div className="work-products">
              <div
                className="work-tabs"
                role={live ? "tablist" : undefined}
                aria-label={live ? "Built on the warehouse" : undefined}
              >
                {work.products.map((q, i) => (
                  <button
                    key={q.name}
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    type="button"
                    id={`tab-${i}`}
                    role={live ? "tab" : undefined}
                    aria-selected={live ? pick === i : undefined}
                    aria-controls={live ? `panel-${i}` : undefined}
                    tabIndex={live && pick !== i ? -1 : 0}
                    onClick={() => choose(i)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && choose(i)}
                    onKeyDown={(e) => keys(e, i)}
                    onFocus={reveal}
                  >
                    <strong>{q.name}</strong>
                    <span>{q.figure}</span>
                  </button>
                ))}
              </div>
              {work.products.map((q, i) => (
                <p
                  key={q.name}
                  id={`panel-${i}`}
                  role={live ? "tabpanel" : undefined}
                  aria-labelledby={live ? `tab-${i}` : undefined}
                  className="work-panel"
                  data-on={!live || pick === i || undefined}
                >
                  {q.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="work-notes">
        {work.notes.map((n) => (
          <div key={n.label}>
            <h3>{n.label}</h3>
            <p>{n.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
