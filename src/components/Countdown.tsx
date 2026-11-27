"use client";

import { useCountdown } from "@/lib/useCountdown";
import { wedding } from "@/data/wedding";

const pad = (n: number) => String(n).padStart(2, "0");

export function Countdown() {
  const r = useCountdown(wedding.date.iso);

  if (r?.done) {
    return (
      <p className="font-serif text-4xl italic text-mocha md:text-6xl" role="status">
        {wedding.countdownDone}
      </p>
    );
  }

  const units = [
    { label: "days", value: r ? String(r.days) : "--" },
    { label: "hours", value: r ? pad(r.hours) : "--" },
    { label: "minutes", value: r ? pad(r.minutes) : "--" },
    { label: "seconds", value: r ? pad(r.seconds) : "--" },
  ];

  return (
    <div role="timer" aria-label="Time until the wedding" className="grid grid-cols-4 gap-2 md:gap-6">
      {units.map((u) => (
        <div key={u.label} className="border-t border-ink/30 pt-3">
          <p className="font-mono text-3xl tabular-nums leading-none md:text-6xl">{u.value}</p>
          <p className="mt-2 text-xs text-mocha md:text-sm">{u.label}</p>
        </div>
      ))}
    </div>
  );
}
