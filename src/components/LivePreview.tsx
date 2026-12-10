"use client";

import { useRef, useState } from "react";
import type { Project } from "@/lib/content";

/**
 * Shows a real screenshot of the project's live site.
 * 1. `project.image` (a file you saved in /public/projects) if set.
 * 2. Otherwise a live capture from WordPress.com's free mShots service, loaded in the visitor's browser.
 *    mShots answers with a small "generating" image the first time, so we retry a few times.
 * While loading, or if the capture fails, a browser frame with the site's address is shown.
 */
const shotUrl = (url: string, bust = 0) =>
  `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=1280&h=800${bust ? `&r=${bust}` : ""}`;

export default function LivePreview({ project, className = "" }: { project: Project; className?: string }) {
  const [src, setSrc] = useState(project.image || shotUrl(project.url));
  const [ready, setReady] = useState(false);
  const tries = useRef(0);
  const domain = new URL(project.url).hostname.replace(/^www\./, "");

  const onLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    // mShots' "still generating" image is small; a real capture is 1280px wide.
    if (!project.image && img.naturalWidth < 1000 && tries.current < 4) {
      tries.current += 1;
      window.setTimeout(() => setSrc(shotUrl(project.url, Date.now())), 3500);
      return;
    }
    setReady(true);
  };

  const h = project.hue;
  return (
    <div
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{ background: `radial-gradient(120% 90% at 85% 0%, hsl(${h} 45% 20%), #111318 60%)` }}
    >
      {/* Browser frame placeholder */}
      <div aria-hidden="true" className={`absolute inset-[7%] bottom-0 overflow-hidden rounded-t-2xl border border-white/10 bg-[#0d0f13] transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}>
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: `hsl(${h} 90% 62%)` }} />
          <span className="ml-3 truncate rounded-full bg-white/5 px-3 py-1 font-mono text-[11px] text-white/50">{domain}</span>
        </div>
        <div className="space-y-3 p-6">
          <div className="h-4 w-2/3 animate-pulse rounded bg-white/10" />
          <div className="h-4 w-1/2 animate-pulse rounded bg-white/10" />
          <div className="mt-6 h-24 animate-pulse rounded-xl bg-white/[0.06]" />
        </div>
      </div>

      {/* eslint-disable-next-line @next/next/no-img-element -- remote capture service, not optimisable by next/image in a static export */}
      <img
        src={src}
        alt={`Screenshot of ${project.name} (${domain})`}
        loading="lazy"
        decoding="async"
        onLoad={onLoad}
        onError={() => setReady(false)}
        className={`absolute inset-0 h-full w-full object-cover object-top transition-[opacity,transform] duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] ${ready ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
