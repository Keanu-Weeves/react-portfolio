import { describe, expect, it } from "vitest";
import { clock, progressFor, sceneAt, STAGES, upcoming } from "@/lib/day";

describe("sceneAt", () => {
  it("stays on the hearth for anything before the scene starts", () => {
    for (const p of [-5, 0, 0.159, NaN, -Infinity]) expect(sceneAt(p).stage).toBe(0);
  });
  it("stays on night past the end", () => {
    for (const p of [1, 1.4, Infinity]) expect(sceneAt(p)).toEqual({ stage: 4, minute: 1410 });
  });
  it("never goes back in time while scrolling down", () => {
    let last = sceneAt(0);
    for (let p = 0; p <= 1; p += 0.005) {
      const now = sceneAt(p);
      expect(now.minute).toBeGreaterThanOrEqual(last.minute);
      expect(now.stage).toBeGreaterThanOrEqual(last.stage);
      last = now;
    }
  });
  it("lands on the stage each button names", () => {
    STAGES.forEach((_, i) => expect(sceneAt(progressFor(i)).stage).toBe(i));
  });
  it("treats an unknown stage as the start", () => expect(progressFor(9)).toBe(0));
});

describe("clock", () => {
  it.each([
    [0, "12:00", "am"],
    [719, "11:59", "am"],
    [720, "12:00", "pm"],
    [1439, "11:59", "pm"],
    [1440, "12:00", "am"],
    [1860, "7:00", "am"],
  ])("%i minutes is %s %s", (m, time, half) => expect(clock(m)).toEqual({ time, half }));
});

describe("upcoming", () => {
  it("always has three events, even at the last minute of the scene", () => {
    for (const m of [360, 1215, 1216, 1410]) expect(upcoming(m)).toHaveLength(3);
  });
  it("keeps an event that starts right now, and marks tomorrow's", () => {
    expect(upcoming(1215).map((e) => [e.title, e.tomorrow])).toEqual([
      ["Bins out, Sam", false],
      ["Early run, Ana", true],
      ["Drop-off, Mia", true],
    ]);
  });
});
