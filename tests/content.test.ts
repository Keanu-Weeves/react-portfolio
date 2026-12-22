import { existsSync, readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { STAGES } from "@/lib/day";
import { CASES, nextCase } from "@/lib/site";

const home = readFileSync("src/app/page.tsx", "utf8") + readFileSync("src/components/HearthScene.tsx", "utf8");

it.each(CASES)("$slug has a page, a homepage section and a link", ({ slug }) => {
  expect(existsSync(`src/app/work/${slug}/page.tsx`)).toBe(true);
  expect(home).toContain(`id="${slug}"`);
  expect(home).toContain(`href="/work/${slug}"`);
});

it("goes through every case study before repeating", () => {
  const seen = [CASES[0].slug as string];
  for (let c = nextCase(CASES[0].slug); c.slug !== CASES[0].slug; c = nextCase(c.slug)) seen.push(c.slug);
  expect(seen).toHaveLength(CASES.length);
});

it("has a video and a still for every stage", () => {
  for (const { file } of STAGES)
    for (const ext of ["mp4", "webp"]) expect(existsSync(`public/media/${file}.${ext}`)).toBe(true);
});
