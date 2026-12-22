"use client";
import { useEffect, useRef, useState } from "react";

export function useCopy() {
  const [result, setResult] = useState<"" | "Copied" | "Copy blocked">("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (text: string) => {
    let next: typeof result = "Copied";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      next = "Copy blocked";
    }
    setResult(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setResult(""), 1400);
  };
  return { result, copy };
}

export function CopyButton({ text, label, className }: { text: string; label: string; className: string }) {
  const { result, copy } = useCopy();
  return (
    <>
      <button type="button" className={className} onClick={() => copy(text)}>
        {result || label}
      </button>
      <span className="sr" role="status">
        {result}
      </span>
    </>
  );
}
