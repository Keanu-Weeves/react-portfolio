"use client";
import { useState, type ReactNode } from "react";
import { FORMATS, toCode, type Format } from "@/lib/inspect";

/** Shows an element's styles, with the format chosen here and the copy button supplied by the caller. */
export function CodePanel({
  el,
  hint,
  format,
  onFormat,
  action,
}: {
  el: Element | null;
  hint: string;
  format: Format;
  onFormat: (f: Format) => void;
  action: ReactNode;
}) {
  return (
    <>
      <header>
        <b>{el?.tagName.toLowerCase()}</b>
        {FORMATS.map((f) => (
          <button type="button" key={f} aria-pressed={f === format} onClick={() => onFormat(f)}>
            {f}
          </button>
        ))}
      </header>
      <pre tabIndex={0}>{el && toCode(el, format)}</pre>
      <footer>
        <span>{hint}</span>
        {action}
      </footer>
    </>
  );
}

export function useFormat() {
  return useState<Format>("CSS");
}
