"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight, FileDown, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { gsap, maskLines, prefersReducedMotion, revealIn, useIsoLayoutEffect } from "@/lib/motion";
import Magnetic from "./Magnetic";
import { Button, GitHubIcon, LinkedInIcon, SectionTitle } from "./ui";

export default function Contact() {
  const root = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = root.current!;
    const ctx = gsap.context(() => {
      maskLines(el.querySelector("[data-title]")!);
      revealIn(el);
      if (!prefersReducedMotion()) {
        gsap.from("[data-card]", {
          y: 60, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.1,
          scrollTrigger: { trigger: "[data-cards]", start: "top 85%", once: true },
        });
        gsap.from("[data-digit]", {
          yPercent: 100, duration: 0.9, ease: "expo.out", stagger: 0.035,
          scrollTrigger: { trigger: "[data-phone]", start: "top 85%", once: true },
        });
      }
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="contact" aria-labelledby="contact-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute left-1/2 top-0 -z-10 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-accent/10 blur-[160px]" />
      <div className="wrap section-pad grid gap-14 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
        <div>
          <div data-title>
            <p data-reveal className="label-tag mb-8">Contact</p>
            <SectionTitle id="contact-title" lines={[<>Have a challenge</>, <>worth <em className="text-outline">solving?</em></>]} />
          </div>
          <p data-reveal className="mt-8 max-w-[46ch] text-lg text-mute">
            Whether it&apos;s building a digital product, solving a technical challenge, exploring AI, or creating something
            entirely new, I&apos;d love to hear about it.
          </p>
          <div data-reveal className="mt-10 flex flex-wrap gap-3">
            <Button href={site.phoneHref} cursor="Call"><Phone className="h-4 w-4" aria-hidden="true" /> Let&apos;s talk</Button>
            <Button href={`mailto:${site.email}`} variant="ghost"><Mail className="h-4 w-4" aria-hidden="true" /> Email me</Button>
            <Button href={site.linkedin} variant="ghost" external><LinkedInIcon /> LinkedIn</Button>
            {site.github && (
              <Button href={site.github} variant="ghost" external><GitHubIcon /> GitHub</Button>
            )}
          </div>
        </div>

        <div data-cards className="grid content-start gap-4">
          {/* Call card */}
          <a
            href={site.phoneHref}
            data-card
            data-cursor="Call"
            className="group relative overflow-hidden rounded-[32px] border border-accent/40 bg-card p-6 transition-colors duration-500 [container-type:inline-size] hover:border-accent sm:p-7 md:p-9"
          >
            <span aria-hidden="true" className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl transition-transform duration-700 group-hover:scale-125" />
            <div className="relative flex items-center justify-between gap-4">
              <p className="label-tag">Let&apos;s talk — call or text</p>
              <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-accent text-bg">
                <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-accent/50" />
                <Phone className="relative h-5 w-5" aria-hidden="true" />
              </span>
            </div>
            <p data-phone className="relative mt-8 flex overflow-hidden whitespace-nowrap pb-1 font-display text-[clamp(26px,11.5cqi,60px)] font-bold leading-none tracking-tight">
              {site.phone.split("").map((ch, i) => (
                <span key={i} data-digit className={`inline-block ${ch === "-" ? "px-[0.08em] text-accent" : ""}`}>{ch}</span>
              ))}
            </p>
            <p className="relative mt-4 flex items-center gap-2 text-sm text-mute">
              Tap to call · Eastern Time
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </p>
          </a>

          <div className="grid gap-4 sm:grid-cols-2">
            <a href={`mailto:${site.email}`} data-card className="group rounded-[24px] border border-line bg-card/70 p-6 transition-colors hover:border-ink/40">
              <Mail className="h-5 w-5 text-accent" aria-hidden="true" />
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">Email</p>
              <p className="mt-1 break-all text-[15px] group-hover:text-accent">{site.email}</p>
            </a>
            <Link href="/resume" data-card className="group rounded-[24px] border border-line bg-card/70 p-6 transition-colors hover:border-ink/40">
              <FileDown className="h-5 w-5 text-accent" aria-hidden="true" />
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">Resume</p>
              <p className="mt-1 text-[15px] group-hover:text-accent">View online · download PDF</p>
            </Link>
          </div>

          <div data-card className="flex items-center justify-between gap-4 rounded-[24px] border border-line px-6 py-5 text-sm">
            <span className="flex items-center gap-2 text-mute"><MapPin className="h-4 w-4 text-accent" aria-hidden="true" />{site.location}</span>
            <Magnetic>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="grid h-10 w-10 place-items-center rounded-full border border-line hover:border-accent hover:text-accent">
                <LinkedInIcon />
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
