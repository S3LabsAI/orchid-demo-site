"use client";

import { useSyncExternalStore } from "react";
import { hours } from "@/lib/site";

function isOpenNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: hours.timeZone,
    weekday: "short",
    hour: "numeric",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const weekday = get("weekday") !== "Sat" && get("weekday") !== "Sun";
  const hour = Number(get("hour"));
  return weekday && hour >= hours.openHour && hour < hours.closeHour;
}

// Re-check once a minute; the snapshot only changes when the office opens or closes.
function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
}

/** Live office status in Central time. Empty in the prerendered page, filled in on the client. */
export function OpenStatus() {
  const open = useSyncExternalStore(subscribe, isOpenNow, () => null);

  return (
    <span className={`label min-h-4 ${open ? "text-[#9be0a8]" : "text-orchid-200"}`} aria-live="polite">
      {open === null ? "" : open ? "Open now" : "Closed now, email anytime"}
    </span>
  );
}
