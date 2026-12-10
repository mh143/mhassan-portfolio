"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/content";
import { gsap, maskLines, prefersReducedMotion, revealIn, useIsoLayoutEffect } from "@/lib/motion";
import LivePreview from "./LivePreview";
import { SectionTitle } from "./ui";

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLSpanElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      maskLines(el.querySelector("[data-title]")!);
      revealIn(el.querySelector("[data-head]")!);
      const reduce = prefersReducedMotion();
      const mm = gsap.matchMedia();

      // Desktop: pinned horizontal storytelling
      mm.add("(min-width: 1024px)", () => {
        if (reduce) return;
        const t = track.current!;
        const distance = () => t.scrollWidth - window.innerWidth;
        const tween = gsap.to(t, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: "[data-pin]",
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (s) => gsap.set(progress.current, { scaleX: s.progress }),
          },
        });
        gsap.utils.toArray<HTMLElement>("[data-project]").forEach((card) => {
          gsap.fromTo(card.querySelector("[data-shot]"), { clipPath: "inset(12% 12% 12% 12% round 28px)" }, {
            clipPath: "inset(0% 0% 0% 0% round 28px)", ease: "none",
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 95%", end: "left 45%", scrub: true },
          });
          gsap.fromTo(card.querySelector("[data-num]"), { yPercent: 100 }, {
            yPercent: 0, ease: "expo.out", duration: 1,
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 80%", toggleActions: "play none none reverse" },
          });
        });
      });

      // Mobile / tablet: vertical, alternating cards
      mm.add("(max-width: 1023px)", () => {
        if (reduce) return;
        gsap.utils.toArray<HTMLElement>("[data-project]").forEach((card) => {
          gsap.fromTo(card.querySelector("[data-shot]"), { clipPath: "inset(0 0 100% 0 round 24px)" }, {
            clipPath: "inset(0 0 0% 0 round 24px)", duration: 1.4, ease: "expo.inOut",
            scrollTrigger: { trigger: card, start: "top 85%", once: true },
          });
          gsap.from(card.querySelectorAll("[data-meta]"), {
            y: 30, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.06,
            scrollTrigger: { trigger: card, start: "top 75%", once: true },
          });
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="work" aria-labelledby="work-title" className="relative">
      <div data-head className="wrap pb-12 pt-[clamp(96px,12vw,180px)] lg:pb-0">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div data-title>
            <p data-reveal className="label-tag mb-8">Selected work</p>
            <SectionTitle id="work-title" lines={[<>Selected work.</>, <>Real-world <em className="text-outline">solutions.</em></>]} />
          </div>
          <p data-reveal className="max-w-[40ch] text-mute">
            Live client websites I&apos;ve built and maintain for mortgage, lending and real estate businesses. Every
            preview is the real site: click through to visit it.
          </p>
        </div>
      </div>

      <div data-pin className="relative lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:overflow-hidden">
        <div ref={track} className="wrap flex flex-col gap-20 lg:w-max lg:max-w-none lg:flex-row lg:items-center lg:gap-[4vw] lg:pr-[10vw]">
          {projects.map((p, i) => {
            const flip = i % 2 === 1;
            const domain = new URL(p.url).hostname.replace(/^www\./, "");
            return (
              <article
                key={p.slug}
                data-project
                className={`group relative flex flex-col gap-6 lg:w-[min(52vw,740px)] ${flip ? "lg:flex-col-reverse md:items-end" : ""}`}
              >
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-shot
                  data-cursor="Visit"
                  aria-label={`Visit ${p.name} (opens in a new tab)`}
                  className="relative block aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-line md:w-[88%] lg:w-full lg:rounded-[28px]"
                >
                  <LivePreview key={p.slug} project={p} className="transition-transform duration-[1.4s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]" />
                  <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-bg/75 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] backdrop-blur">
                    <i className="h-1.5 w-1.5 rounded-full bg-[#5dfc9b]" />
                    Live · {domain}
                  </span>
                  <span className="absolute bottom-4 right-4 grid h-12 w-12 translate-y-2 place-items-center rounded-full bg-accent text-bg opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </a>

                <div className={`flex w-full gap-5 md:w-[88%] lg:w-full ${flip ? "md:flex-row-reverse md:text-right" : ""}`}>
                  <span className="overflow-hidden font-display text-[clamp(48px,5vw,80px)] font-bold leading-[.85] tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(245,243,239,.35)]">
                    <span data-num className="block">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <p data-meta className="font-mono text-xs uppercase tracking-[0.14em] text-accent">{p.category}</p>
                    <h3 data-meta className="mt-2 text-[clamp(26px,2.8vw,38px)] font-bold uppercase leading-none tracking-tight">{p.name}</h3>
                    <p data-meta className="mt-3 max-w-[52ch] text-[15px] text-mute md:inline-block">{p.description}</p>
                    <div data-meta className={`mt-4 flex flex-wrap items-center gap-2 ${flip ? "md:justify-end" : ""}`}>
                      {p.tech.map((t) => (
                        <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-mute">{t}</span>
                      ))}
                    </div>
                    <div data-meta className={`mt-5 flex ${flip ? "md:justify-end" : ""}`}>
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="group/l inline-flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-[0.14em] hover:text-accent">
                        Visit live site <ArrowUpRight className="h-4 w-4 transition-transform group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5" aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div aria-hidden="true" className="wrap mt-10 hidden items-center gap-4 font-mono text-xs text-mute lg:flex">
          <span>Scroll</span>
          <span className="relative h-px flex-1 overflow-hidden bg-line">
            <span ref={progress} className="absolute inset-0 origin-left scale-x-0 bg-accent" />
          </span>
          <span>{String(projects.length).padStart(2, "0")} live sites</span>
        </div>
      </div>
    </section>
  );
}
