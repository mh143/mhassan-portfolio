import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap grid min-h-[80svh] place-content-center gap-6 pt-32 text-center">
      <p className="label-tag justify-center">404</p>
      <h1 className="display text-[clamp(48px,9vw,140px)]">
        Lost in <em className="text-outline">space.</em>
      </h1>
      <p className="text-mute">This page doesn&apos;t exist, or it moved.</p>
      <Link href="/" className="mx-auto inline-flex min-h-[52px] items-center rounded-full bg-accent px-7 text-[13px] font-semibold uppercase tracking-[0.14em] text-bg">
        Back home
      </Link>
    </section>
  );
}
