# M. Hassan — Portfolio

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · GSAP + ScrollTrigger · Lenis
Fonts: Space Grotesk (headings) + Sora (body), self-hosted.

## Run it

```bash
npm install
cp .env.example .env      # then fill in the values
npm run dev               # http://localhost:3000
npm run build && npm start
```

Checks: `npm run lint`, `npm run typecheck`.

## Deploy

- **Vercel / Node host:** push the repo and deploy as-is. Set `NEXT_PUBLIC_SITE_URL` to your domain.
- **Any static host (Netlify, GitHub Pages, cPanel):** `STATIC_EXPORT=1 npm run build` → upload the `out/` folder.

## Where to change things

| What | File |
| --- | --- |
| Name, email, phone, LinkedIn, GitHub, resume path | `src/lib/site.ts` (+ `.env`) |
| Projects, stats, expertise, timeline, certifications | `src/lib/content.ts` |
| Colours, fonts, spacing tokens | `src/app/globals.css` (`@theme`) |
| Your photo | `public/images/m-hassan.webp` |
| Share image | `public/images/og.jpg` |

### Project previews
Each card loads a live screenshot of the real site in the visitor's browser (WordPress.com mShots).
The first capture of a site can take a few seconds; until then a browser-frame placeholder shows.
To use your own screenshot instead, save it as `public/projects/<slug>.webp` (about 1600×1000)
and add `image: "/projects/<slug>.webp"` to that project in `src/lib/content.ts`.

### Resume
Put your PDF at `public/M-Hassan-Resume.pdf` (or change `resume` in `src/lib/site.ts`).

### Contact
"Let's talk" buttons call the phone number in `src/lib/site.ts`; there is no form to configure.

## Structure

```
src/app/            layout (SEO, JSON-LD), home page, sitemap, robots, 404
src/components/     Nav, Hero, Slogan, About, Expertise, Work, LivePreview, Experience, Beyond,
                    Contact, Footer, FooterEmblem, BackToTop, Preloader, Cursor, SmoothScroll, Magnetic, ui
src/lib/            site config, content, motion helpers
```

Motion respects `prefers-reduced-motion`. The custom cursor and magnetic effects run only on desktop with a mouse.
