"use client";

import { useRef } from "react";
import { expertise, type ExpertiseArt } from "@/lib/content";
import { gsap, maskLines, prefersReducedMotion, revealIn, useIsoLayoutEffect } from "@/lib/motion";
import { SectionTitle } from "./ui";

/** Small animated line illustrations — each one draws itself on hover via the .art class rules below. */
function Art({ kind }: { kind: ExpertiseArt }) {
  const common = "art h-full w-full";
  switch (kind) {
    case "code":
      return (
        <svg viewBox="0 0 160 100" className={common} fill="none" strokeWidth="2" strokeLinecap="round">
          <path className="draw" d="M52 30 30 50l22 20M108 30l22 20-22 20M90 22 70 78" stroke="#FF7138" />
          <g className="float-a" stroke="#F5F3EF" opacity=".35"><path d="M10 90h40M110 90h40" /></g>
        </svg>
      );
    case "layout":
      return (
        <svg viewBox="0 0 160 100" className={common} fill="none" strokeWidth="2">
          <rect className="draw" x="22" y="14" width="116" height="74" rx="8" stroke="#F5F3EF" opacity=".6" />
          <path className="draw" d="M22 30h116" stroke="#F5F3EF" opacity=".6" />
          <rect className="pop" x="34" y="42" width="40" height="34" rx="4" fill="#FF7138" />
          <path className="draw" d="M86 46h40M86 58h30M86 70h36" stroke="#F5F3EF" opacity=".5" />
        </svg>
      );
    case "ai":
      return (
        <svg viewBox="0 0 160 100" className={common} fill="none" strokeWidth="1.6">
          <path className="draw" d="M30 30 80 50 130 26M30 70l50-20 50 24M80 50V14M80 50v36" stroke="#F5F3EF" opacity=".45" />
          {[[30, 30], [30, 70], [130, 26], [130, 74], [80, 14], [80, 86]].map(([x, y], i) => (
            <circle key={i} className="pulse" style={{ animationDelay: `${i * 0.2}s` }} cx={x} cy={y} r="5" fill="#F5F3EF" />
          ))}
          <circle className="pop" cx="80" cy="50" r="11" fill="#FF7138" />
        </svg>
      );
    case "team":
      return (
        <svg viewBox="0 0 160 100" className={common} fill="none" strokeWidth="2">
          <circle className="pop" cx="80" cy="34" r="12" fill="#FF7138" />
          <path className="draw" d="M58 84c0-14 10-24 22-24s22 10 22 24" stroke="#FF7138" />
          {[[38, 46], [122, 46]].map(([x, y], i) => (
            <g key={i} opacity=".55" stroke="#F5F3EF">
              <circle className="draw" cx={x} cy={y} r="9" />
              <path className="draw" d={`M${x - 16} 86c0-11 7-19 16-19s16 8 16 19`} />
            </g>
          ))}
        </svg>
      );
    case "api":
      return (
        <svg viewBox="0 0 160 100" className={common} fill="none" strokeWidth="2">
          <rect className="draw" x="14" y="36" width="34" height="28" rx="6" stroke="#F5F3EF" opacity=".6" />
          <rect className="draw" x="112" y="36" width="34" height="28" rx="6" stroke="#F5F3EF" opacity=".6" />
          <path className="draw dash" d="M48 50h64" stroke="#FF7138" strokeDasharray="6 6" />
          <circle className="travel" cx="56" cy="50" r="5" fill="#FF7138" />
        </svg>
      );
    case "seo":
      return (
        <svg viewBox="0 0 160 100" className={common} fill="none" strokeWidth="2">
          <path className="draw" d="M20 82h120" stroke="#F5F3EF" opacity=".4" />
          {[22, 40, 30, 58, 70].map((h, i) => (
            <rect key={i} className="grow" style={{ transitionDelay: `${i * 60}ms` }} x={30 + i * 22} y={82 - h} width="12" height={h} rx="3" fill={i === 4 ? "#FF7138" : "#F5F3EF"} opacity={i === 4 ? 1 : 0.35} />
          ))}
          <circle className="draw" cx="118" cy="26" r="10" stroke="#FF7138" />
          <path className="draw" d="m125 33 9 9" stroke="#FF7138" />
        </svg>
      );
  }
}

export default function Expertise() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      maskLines(el.querySelector("[data-title]")!);
      revealIn(el);
      if (!prefersReducedMotion()) {
        gsap.from("[data-card]", {
          y: 80, opacity: 0, rotateX: -12, duration: 1.2, ease: "expo.out", stagger: 0.08,
          scrollTrigger: { trigger: "[data-grid]", start: "top 82%", once: true },
        });
      }
    }, el);

    // 3D tilt with moving glare (desktop pointer only)
    const fine = window.matchMedia("(pointer: fine)").matches && !prefersReducedMotion();
    const cleanups: (() => void)[] = [];
    if (fine) {
      el.querySelectorAll<HTMLElement>("[data-card]").forEach((card) => {
        const rx = gsap.quickTo(card, "rotateX", { duration: 0.6, ease: "power3" });
        const ry = gsap.quickTo(card, "rotateY", { duration: 0.6, ease: "power3" });
        const move = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          ry((x - 0.5) * 12);
          rx((0.5 - y) * 12);
          card.style.setProperty("--gx", `${x * 100}%`);
          card.style.setProperty("--gy", `${y * 100}%`);
        };
        const leave = () => { rx(0); ry(0); };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        cleanups.push(() => { card.removeEventListener("pointermove", move); card.removeEventListener("pointerleave", leave); });
      });
    }
    return () => { ctx.revert(); cleanups.forEach((c) => c()); };
  }, []);

  return (
    <section ref={root} id="expertise" aria-labelledby="expertise-title" className="relative bg-bg2">
      <style>{`
        .art .draw{stroke-dasharray:240;stroke-dashoffset:0;transition:stroke-dashoffset 1.2s cubic-bezier(.16,1,.3,1)}
        [data-card]:not(:hover) .art .draw{stroke-dashoffset:0}
        [data-card]:hover .art .draw{animation:redraw 1.2s cubic-bezier(.16,1,.3,1)}
        @keyframes redraw{from{stroke-dashoffset:240}to{stroke-dashoffset:0}}
        .art .pop{transform-box:fill-box;transform-origin:center;transition:transform .6s cubic-bezier(.16,1,.3,1)}
        [data-card]:hover .art .pop{transform:scale(1.18)}
        .art .pulse{transform-box:fill-box;transform-origin:center;animation:dotpulse 2.4s ease-in-out infinite}
        @keyframes dotpulse{50%{transform:scale(.55);opacity:.5}}
        .art .grow{transform-box:fill-box;transform-origin:bottom;transition:transform .7s cubic-bezier(.16,1,.3,1);transform:scaleY(.6)}
        [data-card]:hover .art .grow{transform:scaleY(1)}
        .art .travel{animation:travel 2.6s cubic-bezier(.76,0,.24,1) infinite}
        @keyframes travel{0%,100%{transform:translateX(0)}50%{transform:translateX(48px)}}
        .art .dash{animation:dashmove 1.2s linear infinite}
        @keyframes dashmove{to{stroke-dashoffset:-24}}
      `}</style>
      <div className="wrap section-pad">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div data-title>
            <p data-reveal className="label-tag mb-8">Expertise</p>
            <SectionTitle
              id="expertise-title"
              lines={[<>Where engineering</>, <>meets <em className="text-outline">problem</em></>, <>solving.</>]}
            />
          </div>
          <p data-reveal className="max-w-[38ch] text-mute">
            Six areas I work across every week, from writing the code to leading the people who keep it running.
          </p>
        </div>

        <div data-grid className="mt-16 grid gap-4 [perspective:1400px] sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
          {expertise.map((e, i) => (
            <article
              key={e.title}
              data-card
              className="group relative flex min-h-[380px] flex-col overflow-hidden rounded-[28px] border border-line bg-card p-7 transition-[border-color] duration-500 [transform-style:preserve-3d] hover:border-accent/50"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "radial-gradient(420px circle at var(--gx,50%) var(--gy,50%), rgba(255,113,56,.14), transparent 50%)" }}
              />
              <div className="flex items-start justify-between">
                <span className="text-xs font-medium tabular-nums text-mute">0{i + 1}</span>
                <span className="h-2 w-2 rounded-full bg-line transition-colors duration-500 group-hover:bg-accent" />
              </div>
              <div className="my-6 h-28 [transform:translateZ(40px)]">
                <Art kind={e.art} />
              </div>
              <h3 className="mt-auto text-2xl font-semibold uppercase tracking-tight [transform:translateZ(30px)]">{e.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5 [transform:translateZ(20px)]">
                {e.items.map((it) => (
                  <li key={it} className="rounded-full border border-line px-3 py-1 text-[13px] text-mute transition-colors group-hover:text-ink">
                    {it}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
