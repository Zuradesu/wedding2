"use client";

import { useEffect, useRef, useState } from "react";
import { Cover } from "./Cover";
import { Hero } from "./Hero";
import { Marquee } from "./Marquee";
import { Opening } from "./Opening";
import { Couple } from "./Couple";
import { SaveTheDate } from "./SaveTheDate";
import { Schedule } from "./Schedule";
import { Gallery } from "./Gallery";
import { Rsvp } from "./Rsvp";
import { Closing } from "./Closing";
import { playHeroIntro, useScrollMotion } from "@/lib/motion";

export function Invitation() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [opened, setOpened] = useState(false);
  const [guest, setGuest] = useState("");

  useScrollMotion(rootRef);

  useEffect(() => {
    const to = new URLSearchParams(window.location.search).get("to");
    if (to) setGuest(to.trim().slice(0, 60));
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  // Keep the page still behind the cover until it is opened.
  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = opened ? "" : "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [opened]);

  return (
    <div ref={rootRef}>
      <Cover guest={guest} onOpen={() => setOpened(true)} onReveal={() => playHeroIntro(rootRef.current)} />
      <main inert={!opened}>
        <Hero />
        <Marquee />
        <Opening />
        <Couple />
        <SaveTheDate />
        <Schedule />
        <Gallery />
        <Rsvp guest={guest} />
        <Closing />
      </main>
    </div>
  );
}
