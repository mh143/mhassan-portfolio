"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { READY_EVENT } from "./Preloader";

const SLOGAN = "Less Question More Work.";

/** Types the slogan, holds it, erases it and types it again, with a blinking caret. */
export default function Slogan({ className = "" }: { className?: string }) {
  const [text, setText] = useState(SLOGAN);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let i = 0;
    let deleting = false;
    let timer = 0;
    const step = () => {
      if (!deleting) {
        i++;
        setText(SLOGAN.slice(0, i));
        if (i === SLOGAN.length) {
          deleting = true;
          timer = window.setTimeout(step, 4200);
          return;
        }
        timer = window.setTimeout(step, 70 + Math.random() * 60);
      } else {
        i--;
        setText(SLOGAN.slice(0, i));
        if (i === 0) {
          deleting = false;
          timer = window.setTimeout(step, 500);
          return;
        }
        timer = window.setTimeout(step, 28);
      }
    };
    const start = () => {
      i = 0;
      setText("");
      timer = window.setTimeout(step, 700);
    };
    if (window.__mhReady) start();
    else window.addEventListener(READY_EVENT, start, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(READY_EVENT, start);
    };
  }, []);

  return (
    <p className={`font-mono text-[clamp(14px,1.4vw,18px)] font-medium uppercase tracking-[0.12em] text-accent ${className}`}>
      <span className="sr-only">{SLOGAN}</span>
      <span aria-hidden="true">
        <span className="text-mute">&gt;_ </span>
        {text}
        <span className="caret" />
      </span>
    </p>
  );
}
