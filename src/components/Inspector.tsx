"use client";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useEffectEvent, useState, type ReactNode } from "react";
import { toCode } from "@/lib/inspect";
import { useMedia } from "@/lib/useMedia";
import { CodePanel, useFormat } from "./CodePanel";
import { useCopy } from "./CopyButton";

const Inspect = createContext<{ on: boolean; toggle: () => void }>({ on: false, toggle: () => {} });

export function InspectProvider({ children }: { children: ReactNode }) {
  // Remembers the page it was turned on for, so changing page turns it off.
  const path = usePathname();
  const [onPath, setOnPath] = useState<string | null>(null);
  const on = onPath === path;
  return (
    <Inspect value={{ on, toggle: () => setOnPath(on ? null : path) }}>
      {children}
      {on && <Overlay stop={() => setOnPath(null)} />}
    </Inspect>
  );
}

export function InspectToggle() {
  const { on, toggle } = useContext(Inspect);
  return (
    <button type="button" className="tog" aria-pressed={on} onClick={toggle}>
      {on ? "Inspecting" : "Inspect"}
    </button>
  );
}

export function InspectLink() {
  const { toggle } = useContext(Inspect);
  return (
    <button type="button" className="btn" onClick={toggle}>
      Inspect this page
    </button>
  );
}

function Overlay({ stop }: { stop: () => void }) {
  const [target, setTarget] = useState<{ el: Element; box: DOMRect } | null>(null);
  // A click holds the panel on one element, so there's time to compare formats and copy.
  const [held, setHeld] = useState(false);
  const [format, setFormat] = useFormat();
  const { result, copy } = useCopy();
  const touch = useMedia("(pointer: coarse)");

  const aim = (el: EventTarget | null) => {
    const found = el instanceof Element ? el.closest("main *") : null;
    if (found) setTarget({ el: found, box: found.getBoundingClientRect() });
    return found;
  };

  const onMove = useEffectEvent((e: Event) => {
    if (!held) aim(e.target);
  });
  const onClick = useEffectEvent((e: MouseEvent) => {
    const found = aim(e.target);
    if (!found) return;
    e.preventDefault();
    e.stopPropagation();
    // Clicking the held element again lets it go.
    setHeld(!(held && found === target?.el));
  });
  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.key !== "Escape") return;
    if (held) setHeld(false);
    else stop();
  });
  const follow = useEffectEvent(() => {
    if (target?.el.isConnected) aim(target.el);
    else {
      setTarget(null);
      setHeld(false);
    }
  });

  useEffect(() => {
    document.body.classList.add("on");
    const start = requestAnimationFrame(() => {
      const heading = document.querySelector("main h1");
      const seen = heading && heading.getBoundingClientRect().bottom > 0;
      onMove({
        target: seen ? heading : document.elementFromPoint(innerWidth / 3, innerHeight / 2),
      } as unknown as Event);
    });
    const off = new AbortController();
    const { signal } = off;
    document.addEventListener("pointermove", (e) => onMove(e), { signal });
    document.addEventListener("focusin", (e) => onMove(e), { signal });
    document.addEventListener("click", (e) => onClick(e), { signal, capture: true });
    document.addEventListener("keydown", (e) => onKey(e), { signal });
    window.addEventListener("scroll", () => follow(), { signal, passive: true });
    window.addEventListener("resize", () => follow(), { signal });
    return () => {
      document.body.classList.remove("on");
      cancelAnimationFrame(start);
      off.abort();
    };
  }, []);

  const box = target?.box;
  return (
    <>
      {box && (
        <div
          className={`hl${box.top < 90 ? " low" : ""}${held ? " held" : ""}`}
          style={{ left: box.left, top: box.top, width: box.width, height: box.height }}
        >
          <span>
            {target.el.tagName.toLowerCase()} {Math.round(box.width)} × {Math.round(box.height)}
          </span>
        </div>
      )}
      <aside className="win fp" aria-label="Inspector">
        <CodePanel
          el={target?.el ?? null}
          format={format}
          onFormat={setFormat}
          hint={
            held
              ? touch
                ? "Held. Tap it again to let go."
                : "Held. Esc to let go."
              : touch
                ? "Tap anything to hold it"
                : "Click to hold. Esc to stop."
          }
          action={
            <button type="button" className="cp" onClick={() => target && copy(toCode(target.el, format))}>
              {result || "Copy"}
            </button>
          }
        />
        <span className="sr" role="status">
          {result}
        </span>
      </aside>
    </>
  );
}
