"use client";
import { useSyncExternalStore } from "react";

const say = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", ...options }).format(new Date());

const subscribe = (changed: () => void) => {
  const id = setInterval(changed, 5000);
  return () => clearInterval(id);
};

export function LocalTime() {
  // The page is built ahead of time, so the server has no useful time to show.
  const time = useSyncExternalStore(
    subscribe,
    () => say({ hour: "numeric", minute: "2-digit" }),
    () => "",
  );
  const day = useSyncExternalStore(
    subscribe,
    () => say({ weekday: "long" }),
    () => "",
  );
  return (
    <div>
      <b>{time || "Georgia"}</b>
      <span>{day ? `${day} in Georgia, USA` : "USA"}</span>
    </div>
  );
}
