"use client";

import { useEffect, useRef } from "react";
import { gsap, useFinePointer, useReducedMotion } from "@/lib/motion";

/**
 * Desktop-only cursor: a dot plus a lagging ring that grows and shows a label
 * over elements carrying data-cursor="Label".
 */
export default function Cursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!fine || reduced) return;
    const d = dot.current!, r = ring.current!, l = label.current!;
    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3" });
    const rx = gsap.quickTo(r, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.5, ease: "power3" });

    const move = (e: PointerEvent) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
      document.documentElement.style.setProperty("--cx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--cy", `${e.clientY}px`);
    };
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button, input, textarea");
      const text = t?.dataset.cursor || "";
      const big = !!text;
      const hover = !!t && !big;
      l.textContent = text;
      gsap.to(r, { width: big ? 96 : hover ? 54 : 34, height: big ? 96 : hover ? 54 : 34, backgroundColor: big ? "#FF7138" : "rgba(255,113,56,0)", borderColor: big ? "#FF7138" : "rgba(245,243,239,.35)", duration: 0.4, ease: "expo.out" });
      gsap.to(d, { scale: big ? 0 : 1, duration: 0.3 });
    };
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    gsap.to([d, r], { opacity: 1, duration: 0.4 });
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
    };
  }, [fine, reduced]);

  if (!fine || reduced) return null;
  return (
    <>
      <div
        ref={ring}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] grid h-[34px] w-[34px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-ink/35 opacity-0"
      >
        <span ref={label} className="text-[11px] font-semibold uppercase tracking-widest text-bg" />
      </div>
      <div
        ref={dot}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[91] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent opacity-0"
      />
    </>
  );
}
