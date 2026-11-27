"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const outsideHero = (n: HTMLElement) => !n.closest("[data-hero]");

/** Scroll-driven reveals. Everything is skipped when the user prefers reduced motion. */
export function useScrollMotion(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const scope = root.current;
    if (!scope) return;

    const q = (selector: string) =>
      gsap.utils.toArray<HTMLElement>(selector, scope).filter(outsideHero);

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        q("[data-fade]").forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              delay: Number(el.dataset.delay ?? 0),
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            },
          );
        });

        q("[data-words]").forEach((el) => {
          gsap.fromTo(
            el.querySelectorAll("[data-word]"),
            { yPercent: 115, opacity: 1 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.95,
              stagger: 0.05,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          );
        });

        q("[data-stagger]").forEach((el) => {
          gsap.fromTo(
            el.querySelectorAll("[data-stagger-item]"),
            { opacity: 0, y: 32 },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.14,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 85%", once: true },
            },
          );
        });

        q("[data-img]").forEach((el) => {
          const inner = el.querySelector("[data-img-inner]");
          const tl = gsap.timeline({
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          });
          tl.fromTo(
            el,
            { clipPath: "inset(0 0 100% 0)" },
            { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power3.inOut" },
            0,
          );
          if (inner) {
            tl.fromTo(inner, { scale: 1.18 }, { scale: 1, duration: 1.5, ease: "power2.out" }, 0);
          }
        });

        q("[data-tilt]").forEach((el) => {
          const rot = Number(el.dataset.rot ?? 0);
          gsap.fromTo(
            el,
            { opacity: 0, y: 48, rotation: rot * 3 },
            {
              opacity: 1,
              y: 0,
              rotation: rot,
              duration: 1.1,
              ease: "back.out(1.4)",
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            },
          );
        });

        q("[data-pop]").forEach((el) => {
          const rot = Number(el.dataset.rot ?? 0);
          gsap.fromTo(
            el,
            { opacity: 0, scale: 0.4, rotation: rot - 30 },
            {
              opacity: 1,
              scale: 1,
              rotation: rot,
              duration: 0.9,
              ease: "back.out(2.2)",
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
            },
          );
        });

        q("[data-slide-x]").forEach((el) => {
          gsap.fromTo(
            el,
            { xPercent: Number(el.dataset.slideX ?? -20) },
            {
              xPercent: 0,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "top 40%", scrub: true },
            },
          );
        });

        q("[data-marquee-track]").forEach((el) => {
          gsap.fromTo(
            el,
            { xPercent: 0 },
            {
              xPercent: -25,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            },
          );
        });
      },
      scope,
    );

    // Parallax only on larger screens to keep phones smooth.
    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        q("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: el.closest("[data-img]") ?? el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });
      },
      scope,
    );

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh).catch(() => {});

    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, [root]);
}

/** One-time entrance for the hero, played right after the cover opens. */
export function playHeroIntro(root: HTMLElement | null) {
  if (!root || !document.documentElement.classList.contains("motion")) return;
  const hero = root.querySelector<HTMLElement>("[data-hero]");
  if (!hero) return;

  const photo = hero.querySelector<HTMLElement>("[data-img]");
  const inner = hero.querySelector<HTMLElement>("[data-img-inner]");
  const words = hero.querySelectorAll("[data-word]");
  const fades = hero.querySelectorAll("[data-fade]");
  const pops = gsap.utils.toArray<HTMLElement>("[data-pop]", hero);

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  if (photo) {
    tl.fromTo(
      photo,
      { clipPath: "inset(0 0 100% 0)" },
      { clipPath: "inset(0 0 0% 0)", duration: 1.25, ease: "power3.inOut" },
      0,
    );
  }
  if (inner) tl.fromTo(inner, { scale: 1.25 }, { scale: 1, duration: 1.8 }, 0);
  tl.fromTo(
    words,
    { yPercent: 115, opacity: 1 },
    { yPercent: 0, opacity: 1, duration: 1, stagger: 0.07 },
    0.4,
  );
  tl.fromTo(fades, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1 }, 0.8);
  pops.forEach((el, i) => {
    const rot = Number(el.dataset.rot ?? 0);
    tl.fromTo(
      el,
      { opacity: 0, scale: 0.4, rotation: rot - 30 },
      { opacity: 1, scale: 1, rotation: rot, duration: 0.9, ease: "back.out(2.2)" },
      1.2 + i * 0.12,
    );
  });
}
