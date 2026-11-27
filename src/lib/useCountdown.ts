"use client";

import { useEffect, useState } from "react";

export type Remaining = { days: number; hours: number; minutes: number; seconds: number; done: boolean };

function compute(target: number): Remaining {
  const ms = Math.max(0, target - Date.now());
  const total = Math.floor(ms / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    done: ms === 0,
  };
}

/** Returns null until mounted (avoids server/client hydration mismatch), then ticks every second. */
export function useCountdown(iso: string): Remaining | null {
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    const target = new Date(iso).getTime();
    if (Number.isNaN(target)) return;
    const tick = () => setRemaining(compute(target));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [iso]);

  return remaining;
}
