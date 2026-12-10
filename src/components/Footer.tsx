"use client";

import Link from "next/link";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { navLinks, site } from "@/lib/site";
import { gsap, prefersReducedMotion, useIsoLayoutEffect } from "@/lib/motion";
import { GitHubIcon, LinkedInIcon } from "./ui";
import { scrollToId } from "./SmoothScroll";
import FooterEmblem from "./FooterEmblem";

const words = ["Build", "something", "meaningful."];

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  const router = useRouter();

  useIsoLayoutEffect(() => {
    const el = root.current!;
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-fw] > span", {
        yPercent: 110, rotate: 4, duration: 1.4, ease: "expo.out", stagger: 0.1,
        scrollTrigger: { trigger: el, start: "top 75%", once: true },
      });
      gsap.from("[data-foot]", {
        y: 30, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.06,
        scrollTrigger: { trigger: "[data-foot-row]", start: "top 95%", once: true },
      });
      gsap.fromTo(el.querySelector("[data-inner]"), { yPercent: -18 }, {
        yPercent: 0, ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const year = new Date().getFullYear();
  const home = (id: string) => `/#${id}`;

  return (
    <footer ref={root} className="relative overflow-hidden border-t border-line bg-bg2">
      <div data-inner className="wrap pb-10 pt-24 md:pt-32">
        <p className="display text-[clamp(52px,11vw,190px)] leading-[0.86]" aria-label="Build something meaningful.">
          {words.map((w, i) => (
            <span key={w} data-fw className="mask-line">
              <span className={i === 2 ? "text-outline" : ""}>{w}</span>
            </span>
          ))}
        </p>

        <div data-foot-row className="mt-20 grid gap-10 border-t border-line pt-10 text-sm sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div data-foot className="flex items-center gap-5 sm:col-span-2 lg:col-span-1">
            <button type="button" onClick={() => (location.pathname === "/" ? scrollToId("top") : router.push("/"))} aria-label={`${site.name} — back to top`} data-cursor="Top" className="rounded-full">
              <FooterEmblem />
            </button>
            <div>
              <p className="font-display text-2xl font-bold tracking-tight">
                M<span className="text-accent">.</span> Hassan
              </p>
              <p className="mt-1 max-w-[26ch] text-mute">{site.title}</p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">&gt;_ Less Question More Work.</p>
            </div>
          </div>
          <nav data-foot aria-label="Footer">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-mute">Navigate</p>
            <ul className="grid gap-1.5">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    className="hover:text-accent"
                    href={home(l.id)}
                    onClick={(e) => {
                      if (location.pathname !== "/") return;
                      e.preventDefault();
                      scrollToId(l.id);
                    }}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div data-foot>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-mute">Elsewhere</p>
            <ul className="grid gap-1.5">
              <li><a className="inline-flex items-center gap-2 hover:text-accent" href={site.linkedin} target="_blank" rel="noopener noreferrer"><LinkedInIcon className="h-3.5 w-3.5" />LinkedIn</a></li>
              {site.github && (
                <li><a className="inline-flex items-center gap-2 hover:text-accent" href={site.github} target="_blank" rel="noopener noreferrer"><GitHubIcon className="h-3.5 w-3.5" />GitHub</a></li>
              )}
              <li><Link className="hover:text-accent" href="/resume">Resume</Link></li>
            </ul>
          </div>
          <div data-foot>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-mute">Let&apos;s talk</p>
            <a className="break-all hover:text-accent" href={`mailto:${site.email}`}>{site.email}</a>
            <p className="mt-1.5"><a className="hover:text-accent" href={site.phoneHref}>{site.phone}</a></p>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 text-xs text-mute">
          <p>© {year} {site.fullName}. All rights reserved.</p>
          <button
            type="button"
            onClick={() => (location.pathname === "/" ? scrollToId("top") : router.push("/"))}
            className="group inline-flex items-center gap-2 uppercase tracking-[0.2em] hover:text-ink"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
