/** Turns an element on the page into CSS, Tailwind or React. A small version of the idea behind DivBurglar. */
export const FORMATS = ["CSS", "Tailwind", "React"] as const;
export type Format = (typeof FORMATS)[number];
export type Style = [property: string, value: string];

const byte = (n: number) => Math.round(n).toString(16).padStart(2, "0");

export function toHex(value: string) {
  return value.replace(/rgba?\(([^)]+)\)/g, (_, inner: string) => {
    const [r, g, b, a = 1] = inner
      .split(/[ ,/]+/)
      .filter(Boolean)
      .map(Number);
    if (a === 0) return "transparent";
    return `#${byte(r)}${byte(g)}${byte(b)}${a < 1 ? byte(a * 255) : ""}`;
  });
}

/** 21.33333px becomes 21.3px. */
export const tidyPx = (value: string) => value.replace(/\d+\.\d+px/g, (m) => `${+parseFloat(m).toFixed(1)}px`);

const DISPLAYS = ["flex", "inline-flex", "grid", "inline-block"];

export function readStyles(el: Element): Style[] {
  const c = getComputedStyle(el);
  const out: Style[] = [];
  const add = (k: string, v: string) => out.push([k, tidyPx(toHex(v))]);
  const set = (v: string) => v !== "" && v !== "normal" && v !== "0px";

  if (DISPLAYS.includes(c.display)) add("display", c.display);
  if (/flex|grid/.test(c.display)) {
    if (c.alignItems === "center") add("align-items", "center");
    if (set(c.gap)) add("gap", c.gap);
  }
  if (set(c.padding)) add("padding", c.padding);
  if (set(c.borderRadius)) add("border-radius", c.borderRadius);
  if (c.backgroundColor && toHex(c.backgroundColor) !== "transparent") add("background-color", c.backgroundColor);
  add("color", c.color);
  add("font-size", c.fontSize);
  add("font-weight", c.fontWeight);
  if (set(c.lineHeight)) add("line-height", c.lineHeight);
  if (set(c.letterSpacing)) add("letter-spacing", c.letterSpacing);
  return out;
}

const PREFIX: Record<string, string> = {
  "font-size": "text",
  "font-weight": "font",
  "line-height": "leading",
  "letter-spacing": "tracking",
  color: "text",
  "background-color": "bg",
  padding: "p",
  "border-radius": "rounded",
  gap: "gap",
};

export function toTailwind(styles: Style[]) {
  return styles
    .map(([k, v]) => {
      if (k === "display") return v;
      if (k === "align-items") return "items-center";
      const parts = v.split(" ");
      if (k === "padding" && parts.length === 2) return `py-[${parts[0]}] px-[${parts[1]}]`;
      if (parts.length > 1) return `[${k}:${parts.join("_")}]`;
      return `${PREFIX[k]}-[${v}]`;
    })
    .join(" ");
}

const VOID = /^(img|hr|br|input|video)$/;

/** Braces and angle brackets mean something in JSX, so text with them has to be quoted. */
const jsxText = (text: string) => (/[{}<>]/.test(text) ? `{${JSON.stringify(text)}}` : text);

const ownText = (el: Element) =>
  [...el.childNodes]
    .filter((n) => n.nodeType === Node.TEXT_NODE)
    .map((n) => n.textContent?.trim())
    .join(" ")
    .trim();

function toReact(el: Element, depth = 0): string {
  const tag = el.tagName.toLowerCase();
  const pad = "  ".repeat(depth);
  const open = `${pad}<${tag} className="${toTailwind(readStyles(el))}"`;
  if (VOID.test(tag)) return `${open} />`;

  let children: string;
  if (tag === "svg" || el.querySelectorAll("*").length > 6) {
    const text = ownText(el);
    children = `${pad}  ${jsxText(text.length > 44 ? `${text.slice(0, 44).trim()}…` : text || "…")}`;
  } else {
    children = [...el.childNodes]
      .map((n) => {
        if (n instanceof Element) return toReact(n, depth + 1);
        const text = n.nodeType === Node.TEXT_NODE ? n.textContent?.trim() : "";
        return text ? `${pad}  ${jsxText(text)}` : "";
      })
      .filter(Boolean)
      .join("\n");
  }
  return `${open}>\n${children}${children && "\n"}${pad}</${tag}>`;
}

export function toCode(el: Element, format: Format) {
  if (format === "React") return toReact(el);
  const styles = readStyles(el);
  if (format === "Tailwind") return toTailwind(styles);
  return `${el.tagName.toLowerCase()} {\n${styles.map(([k, v]) => `  ${k}: ${v};`).join("\n")}\n}`;
}

/** How many computed values an element has, and how many differ from a plain one. */
export function countStyles(el: Element, plain: Element) {
  const a = getComputedStyle(el);
  const b = getComputedStyle(plain);
  const names = Array.from(a);
  // Logical and vendor names repeat other values, so they'd be counted twice.
  const kept = names.filter(
    (p) => !/^-|block|inline|origin/.test(p) && a.getPropertyValue(p) !== b.getPropertyValue(p),
  );
  return { all: names.length, kept: kept.length };
}
