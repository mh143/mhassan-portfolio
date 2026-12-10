"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** True on devices with a precise pointer (mouse / trackpad) and wide screens. */
export function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (min-width: 900px)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fine;
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

/**
 * Generic scroll reveal for every [data-reveal] element inside `scope`.
 * data-reveal="" fades up; data-delay sets a delay in seconds.
 */
export function revealIn(scope: Element) {
  const els = gsap.utils.toArray<HTMLElement>("[data-reveal]", scope);
  if (prefersReducedMotion()) {
    gsap.set(els, { opacity: 1, y: 0 });
    return;
  }
  els.forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 1.1,
      ease: "expo.out",
      delay: Number(el.dataset.delay || 0),
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
  });
}

/** Reveals every `.mask-line > span` inside `scope` with a staggered upward mask. */
export function maskLines(scope: Element, opts: { delay?: number; trigger?: boolean } = {}) {
  const lines = gsap.utils.toArray<HTMLElement>(".mask-line > span", scope);
  if (prefersReducedMotion()) return;
  gsap.fromTo(
    lines,
    { yPercent: 110 },
    {
      yPercent: 0,
      duration: 1.2,
      ease: "expo.out",
      stagger: 0.09,
      delay: opts.delay ?? 0,
      scrollTrigger: opts.trigger === false ? undefined : { trigger: scope, start: "top 80%", once: true },
    },
  );
}
