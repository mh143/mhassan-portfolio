import Link from "next/link";
import type { ReactNode } from "react";
import Magnetic from "./Magnetic";

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
  external?: boolean;
  cursor?: string;
  className?: string;
  download?: boolean;
};

/** Pill button with a liquid fill on hover, wrapped in a magnetic effect. */
export function Button({ href, children, variant = "solid", external, cursor, className = "", download }: BtnProps) {
  const base =
    "group relative inline-flex min-h-[52px] items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors duration-500";
  const styles =
    variant === "solid"
      ? "bg-accent text-bg"
      : "border border-line text-ink hover:border-ink/60 hover:text-bg";
  const fill = variant === "solid" ? "bg-ink" : "bg-ink";
  const inner = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 translate-y-full rounded-[inherit] ${fill} transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0`}
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </>
  );
  const cls = `${base} ${styles} ${className}`;
  return (
    <Magnetic strength={0.25}>
      {external || download || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") ? (
        <a href={href} className={cls} data-cursor={cursor} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} download={download || undefined}>
          {inner}
        </a>
      ) : (
        <Link href={href} className={cls} data-cursor={cursor}>
          {inner}
        </Link>
      )}
    </Magnetic>
  );
}

export function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.66 4.8 6.13V21h-4v-5.02c0-1.2-.02-2.74-1.67-2.74-1.67 0-1.93 1.3-1.93 2.65V21h-4V9.75Z" />
    </svg>
  );
}

export function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

/** Section heading with masked line reveal: pass lines; wrap words in <em> for the serif accent. */
export function SectionTitle({ lines, className = "", as: Tag = "h2", id }: { lines: ReactNode[]; className?: string; as?: "h1" | "h2"; id?: string }) {
  return (
    <Tag id={id} className={`display text-[clamp(36px,4.4vw,60px)] ${className}`}>
      {lines.map((l, i) => (
        <span key={i} className="mask-line">
          <span>{l}</span>
        </span>
      ))}
    </Tag>
  );
}
