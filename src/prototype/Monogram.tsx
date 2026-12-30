import { MONOGRAM } from "./monogram-path";

export function Monogram() {
  return (
    <svg viewBox="0 0 194 100" className="monogram" aria-hidden="true" focusable="false">
      <path d={MONOGRAM} fillRule="evenodd" fill="currentColor" />
    </svg>
  );
}
