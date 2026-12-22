import { useSyncExternalStore } from "react";

/** Whether a media query matches. False on the server and until the page is interactive. */
export function useMedia(query: string) {
  return useSyncExternalStore(
    (changed) => {
      const list = matchMedia(query);
      list.addEventListener("change", changed);
      return () => list.removeEventListener("change", changed);
    },
    () => matchMedia(query).matches,
    () => false,
  );
}

const connection = () => (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;

/** Whether the visitor has asked their browser to use less data. */
export function useSaveData() {
  return useSyncExternalStore(
    () => () => {},
    () => connection()?.saveData === true,
    () => false,
  );
}

export const REDUCED = "(prefers-reduced-motion: reduce)";
