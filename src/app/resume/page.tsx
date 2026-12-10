import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, Globe, Mail, MapPin, Phone } from "lucide-react";
import { LinkedInIcon } from "@/components/ui";
import { resume } from "@/lib/resume";
import { site } from "@/lib/site";
import ResumeActions from "@/components/ResumeActions";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${site.fullName}: ${resume.headline}, ${site.location}. View online or download the PDF.`,
  alternates: { canonical: "/resume/" },
};

const siteHost = site.url.replace(/^https?:\/\//, "");
// Only list the website once a real domain is set (NEXT_PUBLIC_SITE_URL), never "localhost".
const hasDomain = !/localhost|127\.0\.0\.1/.test(site.url);

export default function ResumePage() {
  const contacts = [
    { icon: Phone, label: site.phone, href: site.phoneHref },
    { icon: Mail, label: site.email, href: `mailto:${site.email}` },
    { icon: LinkedInIcon, label: "linkedin.com/in/muhammad-hassan24", href: site.linkedin },
    ...(hasDomain ? [{ icon: Globe, label: siteHost, href: site.url }] : []),
    { icon: MapPin, label: "Mississauga, ON, Canada", href: "" },
  ];

  return (
    <div className="resume-page pb-24 pt-28 md:pt-32">
      {/* Toolbar (hidden in print) */}
      <div data-noprint className="wrap mb-8 flex flex-wrap items-center justify-between gap-4" data-rv>
        <Link href="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-mute hover:text-ink">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to portfolio
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <ResumeActions />
          <a
            href={site.resume}
            download="Muhammad-Hassan-Resume.pdf"
            className="group relative inline-flex min-h-[48px] items-center gap-2 overflow-hidden rounded-full bg-accent px-6 text-[13px] font-bold uppercase tracking-[0.14em] text-bg"
          >
            <span className="absolute inset-0 translate-y-full rounded-full bg-ink transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" />
            <span className="relative flex items-center gap-2"><Download className="h-4 w-4" aria-hidden="true" /> Download PDF</span>
          </a>
        </div>
      </div>

      {/* The sheet */}
      <article className="sheet mx-auto w-[min(100%-24px,920px)] overflow-hidden rounded-[24px] bg-[#FBFAF7] text-[#16171c] shadow-[0_60px_120px_-40px_rgba(0,0,0,.9)]" data-rv>
        <header className="sheet-head relative overflow-hidden bg-[#111318] px-7 pb-8 pt-9 text-[#F5F3EF] sm:px-10 sm:pt-11">
          <div aria-hidden="true" className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl" />
          <div className="relative flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#92949B]">
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#5dfc9b] align-middle" />
                Resume · {new Date().getFullYear()}
              </p>
              <h1 className="mt-3 font-display text-[clamp(34px,6vw,54px)] font-bold uppercase leading-[0.95] tracking-tight">
                Muhammad <span className="text-outline">Hassan</span>
              </h1>
              <p className="mt-3 text-[15px] font-medium text-[#F5F3EF]/85">{resume.headline}</p>
              <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.14em] text-accent">&gt;_ Less Question More Work.</p>
            </div>
            <span className="hidden h-16 w-16 shrink-0 place-items-center rounded-full bg-accent sm:grid font-display text-xl font-bold text-[#090A0D]">
              <span>M<span className="text-[#F5F3EF]">H</span></span>
            </span>
          </div>
          <ul className="relative mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-[13px] text-[#F5F3EF]/80">
            {contacts.map(({ icon: Icon, label, href }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                {href ? (
                  <a href={href} className="hover:text-accent" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{label}</a>
                ) : (
                  label
                )}
              </li>
            ))}
          </ul>
        </header>

        {/* Highlights */}
        <dl className="grid grid-cols-2 border-b border-[#e7e4dd] sm:grid-cols-4">
          {resume.highlights.map((h, i) => (
            <div key={h.label} className={`flex flex-col px-6 py-5 sm:px-7 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t sm:border-t-0" : ""} sm:border-l sm:first:border-l-0 border-[#e7e4dd]`}>
              <dt className="order-2 text-[12px] leading-snug text-[#5f6168]">{h.label}</dt>
              <dd className="order-1 font-display text-[28px] font-bold leading-none tracking-tight text-[#e2551f]">{h.value}</dd>
            </div>
          ))}
        </dl>

        <div className="grid md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          {/* Main column */}
          <div className="px-7 py-8 sm:px-10">
            <Section title="Profile">
              <p className="text-[14.5px] leading-relaxed text-[#2b2d33]">{resume.summary}</p>
            </Section>

            <Section title="Experience">
              <div className="space-y-7">
                {resume.experience.map((job) => (
                  <div key={job.company} className="job relative pl-5">
                    <span aria-hidden="true" className="absolute left-0 top-[7px] h-2.5 w-2.5 rounded-full border-2 border-accent bg-[#FBFAF7]" />
                    <span aria-hidden="true" className="absolute bottom-0 left-[4.5px] top-5 w-px bg-[#e7e4dd]" />
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-display text-[17px] font-bold leading-tight">{job.role}</h3>
                      <span className="whitespace-nowrap font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#e2551f]">{job.dates}</span>
                    </div>
                    <p className="mt-1 text-[13.5px] font-semibold text-[#2b2d33]">{job.company}</p>
                    <p className="text-[12.5px] text-[#6b6d74]">{job.meta}</p>
                    <ul className="mt-3 space-y-2">
                      {job.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5 text-[13.5px] leading-[1.55] text-[#2b2d33]">
                          <span aria-hidden="true" className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Projects">
              <ul className="space-y-3">
                {resume.projects.map((p) => (
                  <li key={p.name} className="avoid-break">
                    <p className="font-display text-[15px] font-bold">{p.name}</p>
                    <p className="text-[13px] leading-relaxed text-[#4a4c53]">{p.detail}</p>
                  </li>
                ))}
              </ul>
            </Section>
          </div>

          {/* Side column */}
          <aside className="side border-t border-[#e7e4dd] bg-[#F3F1EC] px-7 py-8 sm:px-10 md:border-l md:border-t-0 md:px-7">
            <Section title="Skills">
              <div className="space-y-4">
                {resume.skills.map((g) => (
                  <div key={g.group} className="avoid-break">
                    <p className="mb-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6b6d74]">{g.group}</p>
                    <ul className="flex flex-wrap gap-1.5">
                      {g.items.map((s) => (
                        <li key={s} className="rounded-full border border-[#dcd8cf] bg-white px-2.5 py-1 text-[11.5px] leading-none text-[#2b2d33]">{s}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Certifications">
              <ul className="space-y-2.5">
                {resume.certifications.map((c) => (
                  <li key={c.name} className="avoid-break flex gap-2.5">
                    <span aria-hidden="true" className={`mt-[6px] h-2 w-2 shrink-0 rounded-full ${c.pending ? "border-[1.5px] border-accent" : "bg-accent"}`} />
                    <span>
                      <span className="block text-[13px] font-semibold leading-snug">{c.name}</span>
                      <span className={`text-[12px] ${c.pending ? "text-[#e2551f]" : "text-[#6b6d74]"}`}>{c.by}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Education">
              <ul className="space-y-2.5">
                {resume.education.map((e) => (
                  <li key={e.name} className="avoid-break">
                    <span className="block text-[13px] font-semibold leading-snug">{e.name}</span>
                    <span className="text-[12px] text-[#6b6d74]">{e.by}</span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="Languages">
              <p className="text-[13px] text-[#2b2d33]">{resume.languages.join(" · ")}</p>
            </Section>
          </aside>
        </div>
      </article>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rs-section mb-8 last:mb-0" data-rs>
      <h2 className="mb-4 flex items-center gap-3 font-display text-[12px] font-bold uppercase tracking-[0.2em] text-[#16171c]">
        <span aria-hidden="true" className="h-[2px] w-6 bg-accent" />
        {title}
      </h2>
      {children}
    </section>
  );
}
