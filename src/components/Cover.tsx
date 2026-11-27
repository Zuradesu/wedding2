"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import { HeartMark } from "./Ornaments";
import { wedding } from "@/data/wedding";

type CoverProps = {
  guest: string;
  onOpen: () => void;
  onReveal: () => void;
};

export function Cover({ guest, onOpen, onReveal }: CoverProps) {
  const ref = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const [gone, setGone] = useState(false);

  if (gone) return null;

  const open = () => {
    if (busy.current || !ref.current) return;
    busy.current = true;
    onOpen();

    const el = ref.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      onReveal();
      setGone(true);
      return;
    }

    const tl = gsap.timeline({ onComplete: () => setGone(true) });
    tl.to(el.querySelectorAll("[data-cover-item]"), {
      opacity: 0,
      y: -18,
      duration: 0.45,
      stagger: 0.06,
      ease: "power2.in",
    })
      .to(el, { yPercent: -100, duration: 1.15, ease: "power4.inOut" }, "-=0.15")
      .add(onReveal, "-=0.6");
  };

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Open the invitation"
      className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-blush px-6 pb-12 pt-10 text-ink"
    >
      <span aria-hidden="true" className="animate-float absolute -right-14 top-28 h-44 w-44 rounded-full bg-clay/45" />
      <span
        aria-hidden="true"
        className="animate-float absolute -left-10 bottom-44 h-28 w-28 rounded-full bg-cream/70"
        style={{ animationDelay: "-3s" }}
      />

      <p data-cover-item className="relative font-mono text-xs uppercase tracking-[0.2em] text-mocha">
        {wedding.cover.eyebrow}
      </p>

      <div className="relative text-center">
        <p
          data-cover-item
          className="font-serif text-[clamp(3rem,15vw,7.5rem)] font-light italic leading-[0.95] tracking-[-0.02em]"
        >
          {wedding.groom.name} &amp; {wedding.bride.name}
        </p>
        <div data-cover-item className="mx-auto mt-10 max-w-xs">
          <p className="text-sm text-mocha">{wedding.cover.salutation}</p>
          <p className="mt-1 text-sm text-mocha">{wedding.cover.addressee}</p>
          <p className="mt-3 font-serif text-3xl leading-tight md:text-4xl">
            {guest || wedding.cover.guestFallback}
          </p>
          <p className="mt-6 text-xs leading-relaxed text-mocha/90">{wedding.cover.apology}</p>
        </div>
      </div>

      <button
        data-cover-item
        type="button"
        onClick={open}
        className="group relative grid h-40 w-40 place-items-center rounded-full"
        aria-label={wedding.cover.openLabel}
      >
        <svg viewBox="0 0 160 160" className="animate-spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <path id="ring" d="M80,80 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0" />
          </defs>
          <text className="fill-mocha font-sans text-[11px] uppercase" letterSpacing="3.2">
            <textPath href="#ring">Tap to open · Tap to open · Tap to open ·</textPath>
          </text>
        </svg>
        <span className="grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full bg-clay text-cream transition-transform duration-300 group-hover:scale-110 group-active:scale-95">
          <HeartMark className="h-7 w-7" />
        </span>
      </button>
    </div>
  );
}
