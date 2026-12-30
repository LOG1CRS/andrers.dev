"use client";

import { useEffect, useRef, useState } from "react";
import { Monogram } from "./Monogram";
import { signature } from "./Stage";

/**
 * The hidden detail. Pressing the monogram warms the light and casts HOLA; while it keeps
 * the focus, whatever the visitor types is cast by the glass.
 */
export function Signature() {
  const [word, setWord] = useState<string | null>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => signature.say(word), [word]);

  return (
    <div className="sign">
      <button
        ref={button}
        type="button"
        aria-pressed={word !== null}
        aria-label="André’s signature"
        onClick={() => setWord(word === null ? "" : null)}
        onBlur={() => setWord(null)}
        onKeyDown={(e) => {
          if (word === null) return;
          if (e.key === "Backspace") return setWord(word.slice(0, -1));
          if (e.key === "Escape") return setWord(null);
          if (e.metaKey || e.ctrlKey || e.altKey || !/^[a-záéíóúñ]$/i.test(e.key)) return;
          e.preventDefault();
          setWord((word + e.key.toUpperCase()).slice(-9));
        }}
      >
        <Monogram />
      </button>
      <p role="status">
        {word !== null && (
          <span className="sign-hint">{word === "" ? "Hola. Now type your name." : word}</span>
        )}
      </p>
    </div>
  );
}
