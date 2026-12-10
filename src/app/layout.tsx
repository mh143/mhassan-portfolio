import type { Metadata, Viewport } from "next";
import "@fontsource-variable/sora";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import { site } from "@/lib/site";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import SmoothScroll from "@/components/SmoothScroll";
import BackToTop from "@/components/BackToTop";

const description =
  "M. Hassan (Muhammad Hassan) — software engineer, technical support team lead and AI builder in Mississauga, Ontario. " +
  "I build digital experiences, scalable software and intelligent solutions.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.title}`, template: `%s — ${site.name}` },
  description,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.fullName, url: site.linkedin }],
  creator: site.fullName,
  keywords: [
    "Muhammad Hassan", "M. Hassan", "software engineer", "technical support team lead", "full-stack developer",
    "Mississauga", "Toronto", "SaaS", "WordPress", "Node.js", "PHP", "AI",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: `${site.name} Portfolio`,
    title: `${site.name} — ${site.title}`,
    description,
    locale: "en_CA",
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: `${site.fullName} — portfolio` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.title}`,
    description,
    images: [site.ogImage],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#090A0D",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.fullName,
      alternateName: site.name,
      jobTitle: "Software Engineer & Technical Support Team Lead",
      worksFor: { "@type": "Organization", name: "rebel iQ" },
      email: `mailto:${site.email}`,
      telephone: "+1-647-200-9348",
      address: { "@type": "PostalAddress", addressLocality: "Mississauga", addressRegion: "ON", addressCountry: "CA" },
      image: `${site.url}${site.photo}`,
      url: site.url,
      sameAs: [site.linkedin, site.github].filter(Boolean),
      knowsAbout: ["Software engineering", "Technical support leadership", "Web development", "WordPress", "PHP", "Node.js", "AI integrations", "Technical SEO"],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: `${site.name} Portfolio`,
      publisher: { "@id": `${site.url}/#person` },
      inLanguage: "en-CA",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('mh-reduced')",
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <a href="#main" className="sr-only z-[200] rounded-full bg-accent px-5 py-3 font-semibold text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <SmoothScroll />
        <Preloader />
        <Cursor />
        <div className="grain" aria-hidden="true" />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
