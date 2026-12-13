"use client";
import { useSyncExternalStore } from "react";
import type { EmploymentDate } from "./employment";
// Employment anniversaries use UTC calendar dates consistently across timezones.
const snapshot = () => new Date().toISOString().slice(0, 10);
const serverSnapshot = () => null;
function subscribe(onChange: () => void) {
  // Recheck open tabs as well as resumed background tabs, including year rollover.
  const timer = window.setInterval(onChange, 30_000);
  window.addEventListener("focus", onChange);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    clearInterval(timer);
    window.removeEventListener("focus", onChange);
    document.removeEventListener("visibilitychange", onChange);
  };
}
export function useCurrentDate(): EmploymentDate | null {
  const day = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  if (!day) return null;
  const [year, month, date] = day.split("-").map(Number);
  return { year, month, day: date };
}

const yearSnapshot = () => new Date().getFullYear();
/** Preserve the visitor's local calendar year without a cached server timestamp. */
export function useCurrentYear(): number | null {
  return useSyncExternalStore(subscribe, yearSnapshot, serverSnapshot);
}
