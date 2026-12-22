import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// jsdom has none of these browser features.
export const observers: { fire: (...visible: boolean[]) => void }[] = [];
vi.stubGlobal(
  "IntersectionObserver",
  class {
    constructor(private cb: (entries: { isIntersecting: boolean }[]) => void) {
      observers.push({ fire: (...visible) => this.cb(visible.map((isIntersecting) => ({ isIntersecting }))) });
    }
    observe() {}
    disconnect() {}
  },
);
export const media = { matches: false };
vi.stubGlobal("matchMedia", () => ({
  get matches() {
    return media.matches;
  },
  addEventListener() {},
  removeEventListener() {},
}));
Element.prototype.animate = vi.fn() as never;
document.elementFromPoint = () => null;

afterEach(() => {
  cleanup();
  observers.length = 0;
  media.matches = false;
  vi.useRealTimers();
});
