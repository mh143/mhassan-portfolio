"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowDownRight, FileText, MapPin } from "lucide-react";
import { site } from "@/lib/site";
import { gsap, ScrollTrigger, prefersReducedMotion, useIsoLayoutEffect } from "@/lib/motion";
import { READY_EVENT } from "./Preloader";
import Slogan from "./Slogan";
import { Button } from "./ui";

const lines = [
  <>I build digital</>,
  <>experiences.</>,
  <>And make them</>,
  <>
    work <em className="text-outline">smarter.</em>
  </>,
];

const chips = [
  { value: "3,000+", label: "Clients supported" },
  { value: "20", label: "Team members led" },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current!;
    const reduce = prefersReducedMotion();
    const q = gsap.utils.selector(el);
    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set("[data-hero], [data-photo], [data-photo-img], .mask-line > span", { clearProps: "all", opacity: 1 });
        return;
      }
      // Starting states also exist in CSS (html.js), so nothing flashes before this runs.
      // y: 0 replaces the CSS translateY(110%) starting state, so only yPercent moves the line.
      gsap.set(".mask-line > span", { y: 0, yPercent: 110 });
      gsap.set("[data-hero]", { opacity: 0, y: 30 });
      gsap.set("[data-photo]", { opacity: 0, y: 40, clipPath: "inset(18% 8% 0% 8% round 32px)" });
      gsap.set("[data-photo-img]", { scale: 1.08, filter: "blur(14px)" });

      let played = false;
      const play = async () => {
        if (played) return;
        played = true;
        await Promise.resolve(); // let the context finish setting up first
        // Wait until the photo is decoded so the reveal never shows a half-loaded image.
        const img = el.querySelector<HTMLImageElement>("[data-photo-img] img");
        if (img) {
          try {
            if (!img.complete) await new Promise((r) => img.addEventListener("load", r, { once: true }));
            await img.decode();
          } catch {}
        }
        // Runs after an await, so selectors are scoped to the hero explicitly and the timeline joins the context.
        ctx.add(() => {
          const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
          tl.to(q(".mask-line > span"), { yPercent: 0, duration: 1.4, stagger: 0.1 })
            .to(q("[data-photo]"), { opacity: 1, y: 0, duration: 1.6, ease: "power3.out" }, 0.15)
            .to(q("[data-photo]"), { clipPath: "inset(0% 0% 0% 0% round 32px)", duration: 1.8, ease: "expo.out" }, 0.15)
            .to(q("[data-photo-img]"), { scale: 1, filter: "blur(0px)", duration: 2.2, ease: "power3.out" }, 0.15)
            .to(q("[data-hero]"), { opacity: 1, y: 0, duration: 1.1, stagger: 0.08 }, 0.5)
            .set(q("[data-photo-img]"), { clearProps: "filter,transform" });
        });
      };
      if (window.__mhReady) play();
      else window.addEventListener(READY_EVENT, play, { once: true });

      // Gentle parallax on the whole portrait card, so the photo itself is never cropped.
      gsap.fromTo("[data-photo-par]", { y: 0 }, {
        y: 60,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
      });
      gsap.to("[data-hero-title]", {
        yPercent: -14,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
      });
    }, el);
    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section
      ref={root}
      id="top"
      aria-label="Introduction"
      className="relative isolate min-h-[100svh] overflow-hidden pb-16 pt-28 md:pt-32 lg:pb-12"
    >
      <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden md:block"
        style={{ background: "radial-gradient(600px circle at var(--cx, 70%) var(--cy, 30%), rgba(255,113,56,.13), transparent 60%)" }}
      />
      <div aria-hidden="true" className="absolute -right-40 top-10 -z-10 h-[520px] w-[520px] rounded-full bg-accent/10 blur-[140px]" />

      <div className="wrap grid items-center gap-12 lg:min-h-[calc(100svh-190px)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)] lg:gap-16">
        <div className="relative z-10">
          <p data-hero className="label-tag mb-4 max-w-full">
            Software Engineer / Technical Leader / AI Builder
          </p>
          <div data-hero className="mb-8 min-h-[1.6em]">
            <Slogan />
          </div>

          <h1 data-hero-title className="display text-[clamp(40px,5vw,64px)] leading-[0.95]">
            {lines.map((l, i) => (
              <span key={i} className="mask-line">
                <span>{l}</span>
              </span>
            ))}
          </h1>

          <p data-hero className="mt-8 max-w-[54ch] text-[15px] text-mute md:text-base">
            I&apos;m a software engineer and technical leader passionate about building scalable software, intelligent
            systems, and meaningful digital experiences. I combine engineering, product thinking, and technical
            problem-solving to turn complex ideas into practical solutions.
          </p>

          <div data-hero className="mt-6 flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.16em] text-mute">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
            {site.location}
          </div>

          <div data-hero className="mt-9 flex flex-wrap gap-3">
            <Button href="#work" cursor="Work">
              Explore my work <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="/resume" variant="ghost" cursor="Resume">
              <FileText className="h-4 w-4" aria-hidden="true" /> View resume
            </Button>
          </div>
        </div>

        {/* Portrait — one column on every screen, stats aligned to its edges */}
        <div data-photo-par className="relative mx-auto w-full max-w-[380px] sm:max-w-[420px] lg:ml-auto lg:mr-0">
          <div
            data-photo
            data-cursor="Hello"
            className="relative aspect-[3/4] w-full overflow-hidden rounded-[32px] border border-line bg-card"
          >
            <div className="absolute inset-0">
             <div data-photo-img className="absolute inset-0 will-change-transform">
              <Image
                src={site.photo}
                alt={`${site.fullName}, software engineer and technical support team lead`}
                fill
                priority
                sizes="(min-width: 640px) 420px, 92vw"
                className="object-cover object-center"
              />
             </div>
            </div>
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-bg via-bg/50 to-transparent" />
            <span className="absolute right-4 top-4 flex items-center gap-2 rounded-full border border-line bg-bg/60 px-3 py-1.5 text-xs backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[#5dfc9b]" style={{ animation: "pulse-ring 2s infinite" }} />
              Open to opportunities
            </span>
            <div className="absolute inset-x-5 bottom-5">
              <p className="font-display text-xl font-bold">{site.fullName}</p>
              <p className="text-sm text-mute">Technical Support Team Lead · rebel iQ</p>
            </div>
          </div>

          {/* Rotating badge, anchored to the photo's top-left corner */}
          <div data-hero aria-hidden="true" className="absolute -left-5 -top-5 z-20 grid h-24 w-24 place-items-center rounded-full bg-accent text-bg md:-left-8 md:-top-8 md:h-28 md:w-28">
            <svg viewBox="0 0 100 100" className="absolute inset-0" style={{ animation: "spin-slow 16s linear infinite" }}>
              <defs>
                <path id="badge-c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text fontSize="8.4" fill="currentColor" letterSpacing="2.6" fontWeight="600">
                <textPath href="#badge-c">ENGINEER · LEADER · BUILDER · </textPath>
              </text>
            </svg>
            <span className="font-display text-lg font-bold">MH</span>
          </div>

          <dl data-hero className="mt-3 grid grid-cols-2 gap-3">
            {chips.map((c) => (
              <div key={c.label} className="flex flex-col rounded-2xl border border-line bg-card/80 px-4 py-3 backdrop-blur-md">
                <dt className="order-2 mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">{c.label}</dt>
                <dd className="order-1 font-display text-2xl font-bold leading-none tracking-tight">{c.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div data-hero aria-hidden="true" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-mute md:flex [@media(max-height:820px)]:!hidden">
        Scroll
        <span className="h-12 w-px bg-ink/70" style={{ animation: "scroll-drop 2.2s ease-in-out infinite" }} />
      </div>
    </section>
  );
}
