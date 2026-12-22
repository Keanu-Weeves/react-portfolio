"use client";
import { useMemo, useState } from "react";
import { countStyles, toCode } from "@/lib/inspect";
import { CodePanel, useFormat } from "./CodePanel";
import { CopyButton } from "./CopyButton";

const SampleButton = () => (
  <button type="button" className="s-btn">
    Start free trial
  </button>
);

const SAMPLES = {
  Button: <SampleButton />,
  Ticket: (
    <div className="s-tick">
      <i>B12</i>
      <span>
        Gate closes 6:40<small>Boarding group 2</small>
      </span>
    </div>
  ),
  Badge: <span className="s-tag">Payment received</span>,
};
type Sample = keyof typeof SAMPLES;

export function BurglarDemo() {
  const [picked, setPicked] = useState<Sample>("Button");
  const [slot, setSlot] = useState<HTMLDivElement | null>(null);
  const [format, setFormat] = useFormat();
  const el = slot?.firstElementChild ?? null;
  return (
    <div className="lab">
      <div className="stage">
        <div className="slot" key={picked} ref={setSlot}>
          {SAMPLES[picked]}
        </div>
        <div className="pick">
          {(Object.keys(SAMPLES) as Sample[]).map((name) => (
            <button type="button" key={name} aria-pressed={name === picked} onClick={() => setPicked(name)}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="win">
        <CodePanel
          el={el}
          format={format}
          onFormat={setFormat}
          hint="Read from the component"
          action={<CopyButton className="cp" label="Copy" text={el ? toCode(el, format) : ""} />}
        />
      </div>
    </div>
  );
}

/** Measures the blue button against a plain one, in the visitor's own browser. */
export function StyleCount() {
  const [pair, setPair] = useState<HTMLDivElement | null>(null);
  const count = useMemo(() => (pair ? countStyles(pair.children[0], pair.children[1]) : null), [pair]);
  return (
    <div className="wide count">
      <div>
        <b>{count?.all ?? "All"}</b>values reported by your browser
      </div>
      <div>
        <b>{count?.kept ?? "Few"}</b>differ from a plain button
      </div>
      <div ref={setPair} aria-hidden inert style={{ position: "absolute", visibility: "hidden" }}>
        <SampleButton />
        <button type="button" style={{ all: "revert" }}>
          Start free trial
        </button>
      </div>
    </div>
  );
}
