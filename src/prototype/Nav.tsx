"use client";

import { useEffect, useRef, useState } from "react";
import { links, nav } from "./content";
import { Monogram } from "./Monogram";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState("");
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setHere(`#${e.target.id}`)),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const out = (e: PointerEvent) => !(e.target as Element).closest(".bar") && setOpen(false);
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", out);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", out);
    };
  }, [open]);

  return (
    <header className="bar" data-open={open || undefined}>
      <a className="bar-sign" href="#top" aria-label="André Ruiz, back to top">
        <Monogram />
      </a>
      <nav id="menu" className="bar-links" aria-label="Sections">
        {nav.map((n) => (
          <a
            key={n.href}
            href={n.href}
            aria-current={here === n.href ? "true" : undefined}
            onClick={() => setOpen(false)}
          >
            {n.label}
          </a>
        ))}
      </nav>
      <div className="bar-act">
        <a href={links.cv} target="_blank" rel="noreferrer" aria-label="CV, PDF in a new tab">
          CV
        </a>
        <a className="bar-talk" href="#contact">
          Contact
        </a>
        <button
          ref={button}
          type="button"
          className="bar-menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
