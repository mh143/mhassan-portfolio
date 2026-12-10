"use client";

import { useRef } from "react";
import { Check } from "lucide-react";
import { timeline } from "@/lib/content";
import { gsap, maskLines, prefersReducedMotion, revealIn, useIsoLayoutEffect } from "@/lib/motion";
import { SectionTitle } from "./ui";

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      maskLines(el.querySelector("[data-title]")!);
      revealIn(el);
      if (prefersReducedMotion()) {
        gsap.set("[data-line]", { scaleY: 1 });
        return;
      }
      gsap.fromTo("[data-line]", { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: "[data-tl]", start: "top 70%", end: "bottom 70%", scrub: true },
      });
      gsap.utils.toArray<HTMLElement>("[data-step]").forEach((s) => {
        gsap.from(s, {
          x: 40, opacity: 0, duration: 1.1, ease: "expo.out",
          scrollTrigger: { trigger: s, start: "top 80%", once: true },
        });
        gsap.to(s.querySelector("[data-dot]"), {
          backgroundColor: "#FF7138", borderColor: "#FF7138", scale: 1.15, duration: 0.4,
          scrollTrigger: { trigger: s, start: "top 70%", toggleActions: "play none none reverse" },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="experience" aria-labelledby="experience-title" className="relative bg-bg2">
      <div className="wrap section-pad grid gap-14 lg:grid-cols-[.9fr_1.4fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start" data-title>
          <p data-reveal className="label-tag mb-8">Experience</p>
          <SectionTitle
            id="experience-title"
            className="!text-[clamp(40px,5.2vw,80px)]"
            lines={[<>The journey</>, <>behind the</>, <em key="w" className="text-outline">work.</em>]}
          />
          <p data-reveal className="mt-8 max-w-[38ch] text-mute">
            I started on the support desk and earned the lead role in under a year. That path is why I build software
            with the people who use it in mind.
          </p>
        </div>

        <ol data-tl className="relative pl-10 md:pl-14">
          <span aria-hidden="true" className="absolute bottom-0 left-[9px] top-2 w-px bg-line md:left-[13px]" />
          <span data-line aria-hidden="true" className="absolute bottom-0 left-[9px] top-2 w-px origin-top bg-gradient-to-b from-accent to-accent2 md:left-[13px]" />
          {timeline.map((t) => (
            <li key={t.title} data-step className="relative pb-16 last:pb-0">
              <span
                data-dot
                aria-hidden="true"
                className="absolute -left-10 top-1.5 h-[19px] w-[19px] rounded-full border-2 border-line bg-bg2 md:-left-14 md:h-[27px] md:w-[27px]"
              />
              <p className="flex flex-wrap items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-accent">
                {t.when}
                {"current" in t && t.current && (
                  <span className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] tracking-[0.2em] text-bg">Current</span>
                )}
              </p>
              <h3 className="mt-3 text-[clamp(24px,2.6vw,34px)] font-semibold uppercase leading-[1.05] tracking-tight">{t.title}</h3>
              {t.org && <p className="mt-2 text-[15px] text-ink/70">{t.org}</p>}
              <p className="mt-4 max-w-[60ch] text-mute">{t.body}</p>
              {t.points.length > 0 && (
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {t.points.map((p) => (
                    <li key={p} className="flex gap-3 rounded-2xl border border-line bg-card/60 p-4 text-[14px] leading-snug text-ink/90">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
