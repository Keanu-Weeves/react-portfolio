"use client";
import { useEffect, useRef, useState } from "react";

const FINDINGS = {
  hidden: {
    title: "Tab is hidden",
    detail: "The project is active, but its tab is hidden, so the dashboard would skip it without telling anyone.",
  },
  status: {
    title: "Status isn’t recognized",
    detail: "“Actve” isn’t a status the dashboard knows. It would drop the whole project from every page.",
  },
  missing: {
    title: "Tab can’t be found",
    detail: "No tab has this name. The check points to the row so its owner can fix it.",
  },
};
type Finding = keyof typeof FINDINGS;
type Cell = string | { text: string; finding: Finding };

const ROWS: Cell[][] = [
  ["Harbor", "Harbor scores", "Active"],
  ["Juniper", { text: "Juniper (hidden)", finding: "hidden" }, "Active"],
  ["Lantern", "Lantern scores", { text: "Actve", finding: "status" }],
  ["Meridian", { text: "Meridan scores", finding: "missing" }, "Active"],
  ["Orchard", "Orchard scores", "Archived"],
];
const SCAN_MS = 2000;

export function SheetCheck() {
  const [picked, setPicked] = useState<Finding>("status");
  // Rows the scan has passed. Every mistake is outlined unless a scan is running.
  const [checked, setChecked] = useState(ROWS.length);
  const body = useRef<HTMLTableSectionElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rows = body.current!;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const seen = new IntersectionObserver(
      (changes) => {
        if (!changes[changes.length - 1].isIntersecting) return;
        seen.disconnect();
        setChecked(0);
        const end = `translateY(${rows.offsetHeight}px)`;
        line.current?.animate(
          [
            { opacity: 1, transform: "none" },
            { opacity: 1, transform: end, offset: 0.94 },
            { opacity: 0, transform: end },
          ],
          { duration: SCAN_MS, easing: "linear" },
        );
        ROWS.forEach((_, i) => {
          const at = (SCAN_MS * 0.94 * (i + 0.8)) / ROWS.length;
          timers.push(setTimeout(() => setChecked((n) => Math.max(n, i + 1)), at));
        });
      },
      { threshold: 0.6 },
    );
    seen.observe(rows);
    return () => {
      seen.disconnect();
      timers.forEach(clearTimeout);
      setChecked(ROWS.length);
    };
  }, []);

  const pick = (finding: Finding) => {
    setPicked(finding);
    setChecked(ROWS.length);
  };

  return (
    <div className="sheet">
      <div>
        <div className="tbl">
          <table>
            <thead>
              <tr>
                <th scope="col">Project</th>
                <th scope="col">Tab</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody ref={body}>
              {ROWS.map((cells, i) => (
                <tr key={i} className={i < checked ? "hit" : undefined}>
                  {cells.map((c, j) => (
                    <td key={j}>
                      {typeof c === "string" ? (
                        c
                      ) : (
                        <button type="button" aria-pressed={c.finding === picked} onClick={() => pick(c.finding)}>
                          {c.text}
                        </button>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="scan" ref={line} />
        </div>
        <p className="note">
          Redrawn for this site with invented data. Select an outlined cell to see what the check reports.
        </p>
      </div>
      <div className="find" aria-live="polite">
        <strong>{FINDINGS[picked].title}</strong>
        <p>{FINDINGS[picked].detail}</p>
      </div>
    </div>
  );
}
