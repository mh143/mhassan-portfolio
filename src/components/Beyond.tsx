"use client";

import { useRef } from "react";
import { beyond, certs } from "@/lib/content";
import { gsap, maskLines, prefersReducedMotion, revealIn, useIsoLayoutEffect } from "@/lib/motion";
import { SectionTitle } from "./ui";

function Network() {
  const nodes = [[60, 60], [150, 40], [240, 80], [90, 150], [190, 140], [270, 170], [140, 220], [230, 230], [50, 230]];
  const edges = [[0, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 4], [4, 5], [3, 6], [4, 7], [6, 7], [5, 7], [6, 8], [3, 8]];
  return (
    <svg viewBox="0 0 320 280" className="h-full w-full" aria-hidden="true">
      {edges.map(([a, b], i) => (
        <line key={i} className="edge" x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#F5F3EF" strokeOpacity=".16" />
      ))}
      {edges.map(([a, b], i) => (
        <circle key={`p${i}`} r="2.5" fill="#FF7138" className="signal">
          <animateMotion dur={`${2 + (i % 4) * 0.6}s`} repeatCount="indefinite" path={`M${nodes[a][0]},${nodes[a][1]} L${nodes[b][0]},${nodes[b][1]}`} />
        </circle>
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={`n${i}`} cx={x} cy={y} r={i === 4 ? 12 : 6} fill={i === 4 ? "#FF7138" : "#17191F"} stroke={i === 4 ? "#FF9B65" : "#F5F3EF"} strokeOpacity={i === 4 ? 1 : 0.4} className="node" />
      ))}
    </svg>
  );
}

function Blocks() {
  // Isometric stack that rises apart on hover
  const cube = (x: number, y: number, top: string) => (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0 50 -28 100 0 50 28Z" fill={top} />
      <path d="M0 0v40l50 28V28Z" fill="#1c1f26" />
      <path d="M100 0v40L50 68V28Z" fill="#23262e" />
    </g>
  );
  return (
    <svg viewBox="0 0 320 280" className="h-full w-full" aria-hidden="true">
      <g className="blk b3">{cube(110, 200, "#2a2d35")}</g>
      <g className="blk b2">{cube(110, 140, "#33363f")}</g>
      <g className="blk b1">{cube(110, 80, "#FF7138")}</g>
    </svg>
  );
}

function Orbit() {
  const topics = ["Cyber", "Cloud", "AI", "Eng"];
  return (
    <svg viewBox="0 0 320 280" className="h-full w-full" aria-hidden="true">
      <circle cx="160" cy="140" r="28" fill="#FF7138" />
      {[60, 95, 125].map((r, i) => (
        <g key={r} className="orbit" style={{ animationDuration: `${14 + i * 8}s`, animationDirection: i % 2 ? "reverse" : "normal" }}>
          <circle cx="160" cy="140" r={r} fill="none" stroke="#F5F3EF" strokeOpacity=".14" />
          <g>
            <circle cx={160 + r} cy="140" r="16" fill="#17191F" stroke="#F5F3EF" strokeOpacity=".35" />
            <text x={160 + r} y="144" textAnchor="middle" fontSize="9" fill="#F5F3EF" fontFamily="inherit">{topics[i]}</text>
          </g>
        </g>
      ))}
      <circle cx="35" cy="140" r="5" fill="#FF9B65" className="orbit" style={{ animationDuration: "30s" }} />
    </svg>
  );
}

const arts = { network: Network, blocks: Blocks, orbit: Orbit };

export default function Beyond() {
  const root = useRef<HTMLElement>(null);
  useIsoLayoutEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      maskLines(el.querySelector("[data-title]")!);
      revealIn(el);
      if (!prefersReducedMotion()) {
        gsap.from("[data-feature]", {
          yPercent: 20, opacity: 0, duration: 1.3, ease: "expo.out", stagger: 0.12,
          scrollTrigger: { trigger: "[data-features]", start: "top 80%", once: true },
        });
      }
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="beyond" aria-labelledby="beyond-title">
      <style>{`
        .orbit{transform-origin:160px 140px;animation:spin-slow linear infinite}
        .blk{transition:transform .9s cubic-bezier(.16,1,.3,1)}
        [data-feature]:hover .b1{transform:translateY(-26px)} [data-feature]:hover .b3{transform:translateY(16px)}
        .node{transition:transform .6s cubic-bezier(.16,1,.3,1);transform-box:fill-box;transform-origin:center}
        [data-feature]:hover .node{transform:scale(1.35)}
        .signal{opacity:.0;transition:opacity .5s} [data-feature]:hover .signal{opacity:1}
        @media (hover:none){.signal{opacity:1}}
      `}</style>
      <div className="wrap section-pad">
        <div data-title>
          <p data-reveal className="label-tag mb-8">Beyond code</p>
          <SectionTitle id="beyond-title" lines={[<>Always building.</>, <>Always <em className="text-outline">exploring.</em></>]} />
        </div>

        <div data-features className="mt-16 grid gap-4 md:grid-cols-3 lg:mt-24">
          {beyond.map((b, i) => {
            const Art = arts[b.art];
            return (
              <article
                key={b.title}
                data-feature
                className={`group relative flex flex-col overflow-hidden rounded-[28px] border border-line p-7 transition-colors duration-500 hover:border-accent/40 ${
                  i === 1 ? "bg-card md:translate-y-12" : "bg-bg2"
                }`}
              >
                <div className="aspect-[8/7] w-full">
                  <Art />
                </div>
                <h3 className="mt-4 text-2xl font-semibold uppercase tracking-tight">{b.title}</h3>
                <p className="mt-3 text-mute">{b.body}</p>
                {b.art === "orbit" && (
                  <div className="mt-5 flex flex-wrap gap-1.5 text-xs">
                    {certs.earned.map((c) => (
                      <span key={c} className="rounded-full border border-line px-3 py-1">{c}</span>
                    ))}
                    {certs.inProgress.map((c) => (
                      <span key={c} className="rounded-full border border-dashed border-accent/50 px-3 py-1 text-mute">
                        {c} · in progress
                      </span>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
