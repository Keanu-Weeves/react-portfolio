import { afterEach, describe, expect, it } from "vitest";
import { countStyles, readStyles, tidyPx, toCode, toHex, toTailwind } from "@/lib/inspect";

const make = (html: string) => {
  document.body.innerHTML = html;
  return document.body.firstElementChild!;
};
afterEach(() => {
  document.body.innerHTML = "";
});

describe("toHex", () => {
  it.each([
    ["rgb(31, 94, 255)", "#1f5eff"],
    ["rgba(0, 0, 0, 0)", "transparent"],
    ["rgba(255, 255, 255, 0.5)", "#ffffff80"],
    ["rgb(0 0 0 / 0.42)", "#0000006b"],
    ["oklch(0.7 0.1 200)", "oklch(0.7 0.1 200)"],
    ["", ""],
  ])("%s becomes %s", (from, to) => expect(toHex(from)).toBe(to));
});

it("rounds long pixel values and leaves whole ones", () => {
  expect(tidyPx("21.33333px 8px")).toBe("21.3px 8px");
});

describe("toTailwind", () => {
  it.each([
    [["padding", "14px 24px"], "py-[14px] px-[24px]"],
    [["padding", "1px 2px 3px"], "[padding:1px_2px_3px]"],
    [["gap", "28px 48px"], "[gap:28px_48px]"],
    [["border-radius", "4px 0px"], "[border-radius:4px_0px]"],
    [["align-items", "center"], "items-center"],
  ] as [[string, string], string][])("%j becomes %s", (style, cls) => expect(toTailwind([style])).toBe(cls));
});

describe("toCode", () => {
  it("leaves out unset values", () => {
    const names = readStyles(make("<p>Hi</p>")).map(([k]) => k);
    for (const k of ["gap", "padding", "background-color", "letter-spacing"]) expect(names).not.toContain(k);
  });
  it("nests children in React, with their text", () => {
    const code = toCode(make("<div>One <b>two</b><img></div>"), "React");
    expect(code).toMatch(
      /^<div className="[^"]*">\n {2}One\n {2}<b className="[^"]*">\n {4}two\n {2}<\/b>\n {2}<img className="[^"]*" \/>\n<\/div>$/,
    );
  });
  it("quotes text that JSX would read as code", () => {
    const pre = document.createElement("pre");
    pre.textContent = 'a {\n  color: "<b>";\n}';
    document.body.append(pre);
    expect(toCode(pre, "React")).toContain('{"a {\\n  color: \\"<b>\\";\\n}"}');
  });
  it("handles an empty element", () => expect(toCode(make("<div></div>"), "React")).toMatch(/">\n<\/div>$/));
  it("doesn't print a whole page", () => {
    const code = toCode(make(`<div>${"<p>x</p>".repeat(40)}</div>`), "React");
    expect(code.split("\n")).toHaveLength(3);
    expect(code).toContain("…");
  });
  it("shortens long text only where children are left out", () => {
    expect(toCode(make(`<div>${"word ".repeat(30)}${"<i></i>".repeat(7)}</div>`), "React")).toContain("…");
  });
});

it("counts nothing as different between two identical elements", () => {
  const box = make("<div><button>a</button><button>a</button></div>");
  const { all, kept } = countStyles(box.children[0], box.children[1]);
  expect(all).toBeGreaterThan(0);
  expect(kept).toBe(0);
});
