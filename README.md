# Gas Contracting Company Nigeria Limited — Corporate Website

A modern, responsive corporate website built with **Next.js (App Router)**,
**Tailwind CSS v4**, **framer-motion**, **lucide-react** and
**three.js / react-three-fiber** (interactive 3D hero scene).

## Getting Started

Requires [Node.js](https://nodejs.org) 18.18+ (LTS recommended).

```bash
npm install     # install dependencies
npm run dev     # start the dev server → http://localhost:3000
npm run build   # verify a production build
```

## Project Structure

```
app/
  layout.tsx            Root layout — fonts, SEO defaults, Navbar + Footer
  globals.css           Tailwind v4 + brand design tokens (edit colours here)
  page.tsx              HOME (Task A) — composes the sections below
  about/page.tsx        /about route → renders components/About.tsx
  projects/page.tsx     /projects route → renders components/Portfolio.tsx
  contact/page.tsx      /contact — contact channels + enquiry form
components/
  About.tsx             ABOUT US page content (Task B)
  Portfolio.tsx         PORTFOLIO grid + TypeScript interface + mock data (Task C)
  home/                 Hero, AboutSummary, ServicesGrid, StatsSection
  layout/               Navbar (fixed, responsive), Footer
  shared/               SectionHeading, PageHeader, CtaBanner
  motion/FadeIn.tsx     Reusable framer-motion scroll-reveal wrapper
  motion/Magnetic.tsx   Magnetic-hover wrapper for CTAs
  providers/SmoothScroll.tsx  Lenis inertial scrolling (site-wide)
  shared/Preloader.tsx  Branded curtain on first load
  shared/GrainOverlay.tsx     Animated film-grain texture layer
  three/                Interactive 3D construction site (hero)
    Hero3D.tsx          Lazy-loading wrapper (code-split, ssr:false)
    ConstructionScene.tsx  Procedural crane/building scene (R3F + drei)
lib/site.ts             Company identity + nav links (single source of truth)
```

## Swapping In the Real Portfolio Data

Open [`components/Portfolio.tsx`](components/Portfolio.tsx) and replace the
entries in the `portfolioProjects` array. Each entry must match the
`PortfolioProject` interface (TypeScript will flag anything missing).
Filter buttons are **derived from the data**, so new categories appear
automatically. When photos arrive, drop them in `public/projects/` and
follow the `TODO` inside `ProjectCard` to switch from the branded CSS
placeholder to `next/image`.

## Pre-Launch Checklist (placeholders to replace)

- [ ] `lib/site.ts` — real **phone**, **email**, **domain** and **RC number**
- [ ] `components/home/StatsSection.tsx` — verified impact figures
- [ ] `components/Portfolio.tsx` — real project list (arriving tomorrow)
- [ ] `components/About.tsx` — confirm vision wording + company narrative
- [ ] Hero / About visuals — replace CSS placeholders with photography
- [ ] `app/contact/page.tsx` — wire the enquiry form to a backend
- [ ] Replace the icon wordmark in Navbar/Footer with the final logo asset

## Design System Notes

- **Brand palette** lives in one `@theme` block in `app/globals.css`:
  `brand-*` (engineering navy) and `accent-*` (safety amber).
- **shadcn/ui**: buttons, cards and inputs are plain Tailwind and can be
  swapped 1:1 for shadcn/ui components (`npx shadcn@latest init`) — the
  swap points are marked with comments.
- **Motion**: all reveal effects go through `components/motion/FadeIn.tsx`,
  which honours `prefers-reduced-motion`.
- **3D hero scene**: fully procedural geometry (no .glb assets) in
  `components/three/ConstructionScene.tsx` — recolour it via the `COLORS`
  map at the top of that file. Code-split (`next/dynamic`, `ssr: false`)
  and rendered on ALL screen sizes: drag-to-rotate on fine pointers,
  self-rotating and scroll-safe on touch devices (OrbitControls is never
  mounted there, so the canvas can’t capture swipe gestures). Freezes
  for `prefers-reduced-motion`.
- **Premium interaction layer**: Lenis smooth scrolling
  (`components/providers/SmoothScroll.tsx`), branded preloader curtain
  (`components/shared/Preloader.tsx`), animated film-grain overlay
  (`components/shared/GrainOverlay.tsx`) and magnetic CTAs
  (`components/motion/Magnetic.tsx`). Every one of them degrades to a
  static/native experience under `prefers-reduced-motion`.
