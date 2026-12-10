"use client";

import Image from "next/image";
import { useRef } from "react";
import { MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { stats } from "@/lib/content";
import { gsap, maskLines, prefersReducedMotion, revealIn, useIsoLayoutEffect } from "@/lib/motion";
import { SectionTitle } from "./ui";

const marquee = ["Software engineering", "Technical leadership", "SaaS platforms", "AI & automation", "Support operations", "Web development"];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      maskLines(el.querySelector("[data-title]")!);
      revealIn(el);
      const reduce = prefersReducedMotion();

      // Portrait: clip reveal + parallax
      if (!reduce) {
        gsap.fromTo("[data-about-photo]", { clipPath: "inset(0 0 100% 0)" }, {
          clipPath: "inset(0 0 0% 0)", duration: 1.6, ease: "expo.inOut",
          scrollTrigger: { trigger: "[data-about-photo]", start: "top 80%", once: true },
        });
        gsap.fromTo("[data-about-wrap]", { y: 40 }, {
          y: -40, ease: "none",
          scrollTrigger: { trigger: "[data-about-wrap]", start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
      }

      // Counters
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((n) => {
        const to = Number(n.dataset.count), to2 = n.dataset.to ? Number(n.dataset.to) : null, suf = n.dataset.suffix || "";
        const fmt = (v: number) => Math.round(v).toLocaleString("en-US");
        const final = (to2 ? `${fmt(to)}–${fmt(to2)}` : fmt(to)) + suf;
        if (reduce) { n.textContent = final; return; }
        const s = { v: 0, w: 0 };
        gsap.to(s, {
          v: to, w: to2 ?? 0, duration: 2, ease: "power3.out",
          scrollTrigger: { trigger: n, start: "top 88%", once: true },
          onUpdate: () => (n.textContent = (to2 ? `${fmt(s.v)}–${fmt(s.w)}` : fmt(s.v)) + suf),
          onComplete: () => { n.textContent = final; },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="about" aria-labelledby="about-title" className="relative">
      <div aria-hidden="true" className="overflow-hidden border-y border-line py-6">
        <div className="marquee-track flex w-max gap-12 whitespace-nowrap font-display text-[clamp(28px,4vw,52px)] font-bold uppercase tracking-tight text-ink/90">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="flex items-center gap-12">
              {i % 2 ? <em className="text-outline">{m}</em> : m}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="wrap section-pad">
        <p data-reveal className="label-tag mb-8">About</p>
        <div data-title>
          <SectionTitle
            id="about-title"
            lines={[<>Not just writing code.</>, <>Building solutions</>, <>that <em className="text-outline">matter.</em></>]}
          />
        </div>

        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div data-about-wrap className="relative mx-auto w-full max-w-[420px] lg:mx-0">
            <div data-about-photo className="relative aspect-[3/4] w-full overflow-hidden rounded-[28px] border border-line bg-card">
              <div data-about-img className="absolute inset-0">
                <Image src={site.photo} alt={`Portrait of ${site.fullName}`} fill sizes="(min-width: 640px) 420px, 90vw" className="object-cover object-center" loading="lazy" />
              </div>
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-transparent" />
              <p className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-line bg-bg/70 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] backdrop-blur">
                <MapPin className="h-3 w-3 text-accent" aria-hidden="true" /> Mississauga, ON
              </p>
            </div>
            <div data-reveal className="relative z-10 mt-4 rounded-3xl border border-accent/30 bg-card/95 p-6 shadow-[0_30px_60px_-30px_rgba(255,113,56,.45)] backdrop-blur-md sm:mx-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">The short version</p>
              <p className="mt-3 text-[15px] leading-relaxed">
                I joined LeadPops in technical support and was promoted to <strong>Team Lead within my first year</strong>,
                ahead of more senior colleagues.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-6 text-[17px] leading-relaxed text-mute md:text-lg">
            <p data-reveal className="text-ink">
              I&apos;m a software engineer and technical leader with extensive experience across SaaS platforms, web
              development, technical support, team leadership, and AI-powered solutions.
            </p>
            <p data-reveal>
              Throughout my career, I&apos;ve worked at the intersection of technology and customer experience. I&apos;ve
              developed web solutions, solved complex technical challenges, led support operations, and explored
              emerging technologies.
            </p>
            <p data-reveal>
              I enjoy understanding the bigger picture, identifying problems, and creating technology that makes things
              better.
            </p>
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-[28px] border border-line bg-line min-[420px]:grid-cols-2 md:mt-28 xl:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} data-reveal className="flex flex-col gap-3 bg-bg p-6 md:p-8">
              <dt className="order-2 text-sm text-mute">{s.label}</dt>
              <dd
                className="order-1 whitespace-nowrap font-display text-[clamp(36px,4.2vw,56px)] font-bold leading-none tracking-tight tabular-nums"
                data-count={s.value}
                data-to={"to" in s ? s.to : undefined}
                data-suffix={s.suffix}
              >
                {"to" in s ? `${s.value}–${s.to}` : `${s.value.toLocaleString("en-US")}${s.suffix}`}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
