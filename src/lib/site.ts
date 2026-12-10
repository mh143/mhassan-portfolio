/**
 * Central place for personal details and links.
 * Change these values (or the env vars in .env) — never hard-code contact info elsewhere.
 */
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
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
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
