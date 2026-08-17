# Haven Stays — concept website

A single-page visual concept for a fictional boutique short-term rental brand, built to
demonstrate what a premium direct-booking site could look like.

React + Vite + TypeScript + Tailwind CSS v4. No backend, no database, no payments — the
booking bar is presentational.

## Run locally

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:5173.

## Build

```bash
npm run build
```

The static site is output to `dist/`. Preview the production build with:

```bash
npm run preview
```

## Deploy

`vite.config.ts` sets `base: './'`, so the build works from a domain root or a subpath
without changes.

**Vercel** — import the repo, set the root directory to `haven-stays`. Framework preset
Vite, build command `npm run build`, output directory `dist`.

**GitHub Pages** — build, then publish `dist/` to the `gh-pages` branch:

```bash
npm run build && npx gh-pages -d dist
```

## Structure

```
src/
  App.tsx              page composition
  data/site.ts         properties, benefits, testimonials, photo URLs
  lib/scroll.ts        smooth scroll with header offset
  components/          Header, Hero, SearchBar, FeaturedStays, WhyDirect,
                       Reviews, FinalCta, Footer
  components/ui/       Button, Fields, Reveal
```

Photography is remote-hosted from Unsplash. Design tokens (colour, type, shadows) live in
the `@theme` block at the top of `src/index.css`.
