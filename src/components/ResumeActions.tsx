"use client";

import { useEffect } from "react";
import { Printer } from "lucide-react";
import { gsap, prefersReducedMotion } from "@/lib/motion";

/** Print button + the page's entrance animation (the sheet rises in, sections stagger). */
export default function ResumeActions() {
  useEffect(() => {
    window.scrollTo(0, 0);
    window.__lenis?.scrollTo(0, { immediate: true });
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-rv]", { y: 40, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.12 });
      gsap.from(".sheet-head > *", { y: 24, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.08, delay: 0.25 });
      gsap.from("[data-rs]", { y: 24, opacity: 0, duration: 0.9, ease: "expo.out", stagger: 0.06, delay: 0.45 });
    });
    return () => ctx.revert();
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-line px-5 text-[13px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink/60"
    >
      <Printer className="h-4 w-4" aria-hidden="true" /> Print
    </button>
  );
}
