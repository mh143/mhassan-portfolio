"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { scrollToId } from "./SmoothScroll";

/** Floating button with a scroll-progress ring. Appears after the first screen. */
export default function BackToTop() {
  const [show, setShow] = useState(false);
  const ring = useRef<SVGCircleElement>(null);
  const C = 2 * Math.PI * 22;

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      setShow(window.scrollY > window.innerHeight * 0.8);
      if (ring.current) ring.current.style.strokeDashoffset = String(C * (1 - p));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [C]);

  return (
    <button
      type="button"
      onClick={() => scrollToId("top")}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      className={`group fixed bottom-5 right-5 z-[60] grid h-14 w-14 place-items-center rounded-full border border-line bg-bg2/80 backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:border-accent md:bottom-8 md:right-8 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <svg viewBox="0 0 50 50" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="25" cy="25" r="22" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="2" />
        <circle ref={ring} cx="25" cy="25" r="22" fill="none" stroke="#FF7138" strokeWidth="2" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C} />
      </svg>
      <ArrowUp className="relative h-5 w-5 transition-transform duration-500 group-hover:-translate-y-1 group-hover:text-accent" aria-hidden="true" />
    </button>
  );
}
