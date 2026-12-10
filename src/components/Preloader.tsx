"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/motion";

/** Fires once the intro is done so the hero can play its entrance. */
export const READY_EVENT = "mh:ready";

declare global {
  interface Window {
    __mhReady?: boolean;
  }
}

function markReady() {
  window.__mhReady = true;
  window.dispatchEvent(new Event(READY_EVENT));
}

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("mh-intro") === "1";
    } catch {}
    if (seen || prefersReducedMotion()) {
      const id = requestAnimationFrame(() => {
        setDone(true);
        markReady();
      });
      return () => cancelAnimationFrame(id);
    }
    const el = root.current!;
    const counter = el.querySelector<HTMLElement>("[data-count]")!;
    const state = { n: 0 };
    document.documentElement.style.overflow = "hidden";

    const tl = gsap.timeline({
      onComplete: () => {
        document.documentElement.style.overflow = "";
        try {
          sessionStorage.setItem("mh-intro", "1");
        } catch {}
        setDone(true);
      },
    });
    tl.to(el.querySelectorAll(".mono-stroke"), { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut", stagger: 0.12 }, 0)
      .to(el.querySelector(".mono-fill"), { opacity: 1, duration: 0.5 }, 1.0)
      .to(state, {
        n: 100,
        duration: 1.6,
        ease: "power2.inOut",
        onUpdate: () => (counter.textContent = String(Math.round(state.n)).padStart(3, "0")),
      }, 0)
      .to(el.querySelector("[data-bar]"), { scaleX: 1, duration: 1.6, ease: "power2.inOut" }, 0)
      .to(el.querySelector("[data-inner]"), { opacity: 0, y: -20, duration: 0.4 }, 1.75)
      .add(markReady, 1.85)
      .to(el, { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "expo.inOut" }, 1.85);

    return () => {
      tl.kill();
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="fixed inset-0 z-[100] grid place-items-center bg-bg"
      style={{ clipPath: "inset(0 0 0% 0)" }}
    >
      <div data-inner className="flex flex-col items-center gap-8">
        <svg viewBox="0 0 120 80" className="w-40 md:w-52" fill="none">
          <path
            className="mono-stroke"
            d="M8 72V8l26 36L60 8v64"
            stroke="#F5F3EF"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeDasharray="260"
            strokeDashoffset="260"
          />
          <path
            className="mono-stroke"
            d="M76 8v64M112 8v64M76 40h36"
            stroke="#FF7138"
            strokeWidth="3"
            strokeDasharray="200"
            strokeDashoffset="200"
          />
          <circle className="mono-fill" cx="68" cy="72" r="3.5" fill="#FF7138" opacity="0" />
        </svg>
        <div className="flex w-52 items-center gap-4 text-xs tracking-[0.3em] text-mute">
          <span className="relative h-px flex-1 overflow-hidden bg-line">
            <span data-bar className="absolute inset-0 origin-left scale-x-0 bg-accent" />
          </span>
          <span data-count className="tabular-nums text-ink">000</span>
        </div>
      </div>
    </div>
  );
}
