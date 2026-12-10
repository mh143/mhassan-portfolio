"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { gsap, prefersReducedMotion } from "@/lib/motion";
import Magnetic from "./Magnetic";
import { scrollToId } from "./SmoothScroll";
import { Phone } from "lucide-react";

export default function Nav() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  // Glass panel + hide on scroll down
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > last && y > 400 && !open);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  // Active section tracking
  useEffect(() => {
    if (!home) return;
    const els = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const top = () => window.scrollY < window.innerHeight * 0.5 && setActive("");
    window.addEventListener("scroll", top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", top);
    };
  }, [home]);

  // Sliding active indicator
  useEffect(() => {
    const list = listRef.current, p = pill.current;
    if (!list || !p) return;
    const a = list.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!a) {
      gsap.to(p, { opacity: 0, duration: 0.3 });
      return;
    }
    gsap.to(p, { x: a.offsetLeft, width: a.offsetWidth, opacity: 1, duration: 0.6, ease: "expo.out" });
  }, [active]);

  // Mobile menu transition
  useEffect(() => {
    const m = menu.current;
    if (!m) return;
    const reduce = prefersReducedMotion();
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    if (open) {
      gsap.set(m, { display: "flex" });
      gsap.fromTo(m, { clipPath: "circle(0% at 92% 4%)" }, { clipPath: "circle(150% at 92% 4%)", duration: reduce ? 0 : 0.9, ease: "expo.inOut" });
      gsap.fromTo(m.querySelectorAll("[data-m]"), { yPercent: 110 }, { yPercent: 0, duration: reduce ? 0 : 0.9, ease: "expo.out", stagger: 0.06, delay: reduce ? 0 : 0.25 });
    } else {
      gsap.to(m, { clipPath: "circle(0% at 92% 4%)", duration: reduce ? 0 : 0.6, ease: "expo.inOut", onComplete: () => { gsap.set(m, { display: "none" }); } });
    }
  }, [open]);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  const href = (id: string) => (home ? `#${id}` : `/#${id}`);

  /** Smooth-scrolls to a section; on the mobile menu, waits for the menu to close first. */
  const go = (e: React.MouseEvent, id: string) => {
    if (!home) return;
    e.preventDefault();
    if (open) {
      setOpen(false);
      window.setTimeout(() => scrollToId(id), 450);
    } else {
      scrollToId(id);
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${hidden ? "-translate-y-full" : ""}`}
      >
        <nav
          aria-label="Main"
          className={`mx-auto mt-3 flex w-[calc(100%-24px)] max-w-[1320px] items-center justify-between gap-4 rounded-full px-4 py-2.5 transition-[background,border-color,backdrop-filter] duration-500 md:px-5 ${
            scrolled || open ? "glass" : "border border-transparent"
          }`}
        >
          <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name} — back to top`} onClick={(e) => go(e, "top")}>
            <span className="relative grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-[13px] font-bold tracking-tight transition-colors duration-500 group-hover:border-accent">
              <span>M<span className="text-accent">H</span></span>
            </span>
            <span className="whitespace-nowrap text-[15px] font-semibold tracking-tight">{site.name}</span>
          </Link>

          <ul ref={listRef} className="relative hidden items-center gap-1 lg:flex">
            <span ref={pill} aria-hidden="true" className="absolute left-0 top-0 h-full rounded-full bg-white/[0.07] opacity-0" />
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  data-id={l.id}
                  href={href(l.id)}
                  onClick={(e) => go(e, l.id)}
                  aria-current={active === l.id ? "true" : undefined}
                  className={`relative z-10 block rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${active === l.id ? "text-ink" : "text-mute hover:text-ink"}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Magnetic className="max-sm:!hidden">
              <a
                href={site.phoneHref}
                aria-label={`Let's talk — call ${site.phone}`}
                className="group relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-full bg-accent px-5 text-[12px] font-bold uppercase tracking-[0.16em] text-bg"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-ink transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" />
                <span className="relative flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  Let&apos;s talk
                </span>
              </a>
            </Magnetic>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-line lg:hidden"
            >
              <span className={`absolute h-px w-4 bg-ink transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
              <span className={`absolute h-px w-4 bg-ink transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        ref={menu}
        className="fixed inset-0 z-40 hidden flex-col justify-between bg-bg2 px-6 pb-10 pt-28 lg:hidden"
        style={{ clipPath: "circle(0% at 92% 4%)" }}
        aria-hidden={!open}
      >
        <ul className="flex flex-col gap-1">
          {navLinks.map((l, i) => (
            <li key={l.id} className="overflow-hidden">
              <a
                data-m
                href={href(l.id)}
                onClick={(e) => go(e, l.id)}
                tabIndex={open ? 0 : -1}
                className="flex items-baseline gap-4 py-1 text-[clamp(40px,12vw,64px)] font-semibold uppercase leading-[1.05] tracking-tight"
              >
                <span className="text-xs font-medium text-accent">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="overflow-hidden text-sm text-mute">
          <div data-m className="flex flex-col gap-1">
            <a href={site.phoneHref} tabIndex={open ? 0 : -1} className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-accent px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-bg">
              <Phone className="h-4 w-4" aria-hidden="true" /> Let&apos;s talk · {site.phone}
            </a>
            <a href={`mailto:${site.email}`} tabIndex={open ? 0 : -1} className="text-ink">{site.email}</a>
            <span>{site.location}</span>
          </div>
        </div>
      </div>
    </>
  );
}
