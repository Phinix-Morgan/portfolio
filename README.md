# Shivansh — Portfolio

Personal portfolio for Shivansh, an AI / ML engineer and full-stack developer. Built with Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS v4, Motion and lucide-react. Dark editorial design with hand-built DOM/SVG project mockups — no bitmap screenshots.

## What's inside

- **Hero** — intro plus an animated Ella training-run specimen (`src/components/HeroSpecimen.tsx`).
- **01 Selected Work** — DeepTravel (Hubsafari), GeoFlare, Voice ID and Recruiter Agent, each with a custom interactive-looking visual, highlights and verified links.
- **02 ML from Scratch** — Ella, Sophon / Chat Max, Text Summarizer, IMDB Sentiment and House Price (span 7/5/4 grid), with metrics, specs and per-project visuals.
- **03 Stack**, **04 About** (timeline, certifications) and **05 Contact**.
- **`/resume`** — printable résumé sheet with a "Save as PDF" action and print styles.
- **Metadata routes** — `/opengraph-image`, `/icon.svg`, `/robots.txt`, `/sitemap.xml`, plus a custom `not-found` page.

## Project structure

```
src/
  app/                 layout, home page, /resume, metadata routes
  components/          section components (Nav, Hero, FeaturedWork, LabGrid, ...)
  components/visuals/  VisualFrame, ScaledCanvas and the 9 project visuals
  data/projects.ts     project copy, metrics, links and visual mapping
  data/site.ts         personal info, nav, hero stats, stack, timeline
```

## Editing content

- **Projects, links, metrics, visuals** — `src/data/projects.ts`.
- **Email, socials, location, stack, timeline** — `src/data/site.ts`.
- **Résumé content** — `src/app/resume/page.tsx`. The phone number is intentionally left off the public page (noted there); add it back if you want it public.
- **Links** — only the four public GitHub repos (`DeepTravel`, `GeoFlare`, `voice-id`, `recruiter-agent`) and their live demos are linked. The train-from-scratch models have no public repos, so those cards state "Source and checkpoints available on request."

## Visuals

Each project mockup in `src/components/visuals/` is pure JSX + SVG and is wrapped in `ScaledCanvas`, which renders it at a fixed design size (e.g. 640×400) and scales it to fit the card width. That keeps typography and layout identical from mobile to desktop.

## Development

```bash
npm install
npm run dev          # http://localhost:3000
npm run build
npm run start
npm run lint
npx tsc --noEmit
```

Tailwind CSS v4 is wired through `@tailwindcss/turbopack` in `next.config.ts`. Fonts (Geist, Instrument Serif, JetBrains Mono) are loaded with `next/font`.

## Deployment

Deploy to Vercel or any Node.js host that supports `next build` / `next start`. Everything is statically prerendered and no database or server configuration is required.

Set `NEXT_PUBLIC_SITE_URL` to the production origin (for example `https://your-domain.com`) so `metadataBase`, Open Graph images, `sitemap.xml` and `robots.txt` use absolute URLs. It defaults to `http://localhost:3000`.

## Notes

- Motion animations respect `prefers-reduced-motion`.
- Print styles in `src/app/globals.css` hide the site chrome and keep the résumé sheet clean.
