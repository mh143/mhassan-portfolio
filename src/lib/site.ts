/**
 * Central place for personal details and links.
 * Change these values (or the env vars in .env) — never hard-code contact info elsewhere.
 */
/**
 * The public address used for share images, canonical links and the sitemap.
 * 1. NEXT_PUBLIC_SITE_URL if you set it (use this once you have your own domain).
 * 2. On Vercel, the project's production address (e.g. mhassan-portfolio-nu.vercel.app), set by Vercel automatically.
 * 3. On a Vercel preview build, that deployment's own address.
 * 4. Otherwise localhost, for local development.
 */
function resolveSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const vercelDeploy = process.env.VERCEL_URL;
  const isPreview = process.env.VERCEL_ENV === "preview";
  const url =
    fromEnv ||
    (!isPreview && vercelProd ? `https://${vercelProd}` : "") ||
    (vercelDeploy ? `https://${vercelDeploy}` : "") ||
    "http://localhost:3000";
  return url.replace(/\/$/, "");
}

export const site = {
  name: "M. Hassan",
  fullName: "Muhammad Hassan",
  monogram: "MH",
  title: "Software Engineer | Technical Leader | AI Builder",
  positioning:
    "I build digital experiences, scalable software, and intelligent solutions by combining engineering expertise with technical leadership and product thinking.",
  location: "Mississauga, Ontario, Canada",
  email: "mh03354417@gmail.com",
  phone: "647-200-9348",
  phoneHref: "tel:+16472009348",
  linkedin: "https://www.linkedin.com/in/muhammad-hassan24",
  github: process.env.NEXT_PUBLIC_GITHUB_URL || "",
  /** Put your PDF in /public with this exact name, or change the path. */
  resume: "/M-Hassan-Resume.pdf",
  url: resolveSiteUrl(),
  photo: "/images/m-hassan.webp",
  photoSmall: "/images/m-hassan-sm.webp",
  ogImage: "/images/og.jpg",
} as const;

export const navLinks = [
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;
