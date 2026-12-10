"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useIsoLayoutEffect } from "@/lib/motion";

/**
 * Animated MH emblem: the monogram draws itself when it scrolls into view,
 * a ring of text orbits it, and an orange glow breathes behind it.
 */
export default function FooterEmblem() {
  const root = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const el = root.current!;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-stroke]",
        { strokeDashoffset: (_i: number, t: SVGPathElement) => t.getTotalLength() },
        {
          strokeDashoffset: 0,
          duration: 1.8,
          ease: "power3.inOut",
          stagger: 0.18,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        },
      );
      gsap.from("[data-dot]", { scale: 0, transformOrigin: "center", duration: 0.8, ease: "back.out(3)", delay: 1.4, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="group relative h-36 w-36 shrink-0 md:h-44 md:w-44" aria-hidden="true">
      <div className="absolute inset-4 rounded-full bg-accent/25 blur-2xl" style={{ animation: "emblem-breathe 4s ease-in-out infinite" }} />
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
        <defs>
          <path id="emblem-ring" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
          <linearGradient id="emblem-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FF9B65" />
            <stop offset="1" stopColor="#FF7138" />
          </linearGradient>
        </defs>
        <g className="origin-center transition-[animation-duration] group-hover:[animation-duration:6s]" style={{ animation: "spin-slow 22s linear infinite", transformOrigin: "100px 100px" }}>
          <text fontSize="11.5" fill="#92949B" letterSpacing="3.4" fontFamily="var(--font-mono)">
            <textPath href="#emblem-ring">M. HASSAN · SOFTWARE ENGINEER · TECHNICAL LEADER · </textPath>
          </text>
        </g>
        <circle cx="100" cy="100" r="62" fill="#111318" stroke="rgba(255,255,255,.1)" />
        <circle cx="100" cy="100" r="62" fill="none" stroke="url(#emblem-g)" strokeWidth="1.5" strokeDasharray="6 10" style={{ animation: "spin-slow 30s linear infinite reverse", transformOrigin: "100px 100px" }} />
        {/* M */}
        <path data-stroke d="M66 124V76l17 24 17-24v48" fill="none" stroke="#F5F3EF" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="400" />
        {/* H */}
        <path data-stroke d="M112 76v48M136 76v48M112 100h24" fill="none" stroke="url(#emblem-g)" strokeWidth="6" strokeLinecap="round" strokeDasharray="400" />
        <circle data-dot cx="100" cy="138" r="4" fill="#FF7138" />
      </svg>
    </div>
  );
}
