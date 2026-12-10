# Md. Tareq Hasan — Portfolio

Personal portfolio site for **Md. Tareq Hasan**, Backend Developer (Java & Spring Boot).

**Live:** deployed on Vercel · **Stack:** React 18 + Vite 6 + Tailwind CSS v4

## Design

A merge of two reference aesthetics:

- **Editorial dark** — bold variable-weight display type, warm off-white on near-black, generous negative space.
- **Terminal** — monospaced labels, ASCII shell prompts, a boot sequence in the hero, a live command ticker, and a `tree` view per project.

Colour is deliberately restrained: `#0a0a0b` base, `#f2f1ee` text, and a single green (`#4ade80`) accent that carries every "live"/"available" signal.

## Sections

`About` · `Skills` · `Projects` · `Experience` · `Contact`

All content lives in [`src/data/portfolio.js`](src/data/portfolio.js) — edit that file, not the components.

## Live

**https://md-tareq-hasan-portfolio.vercel.app**

The same site is linked from the [GitHub profile README](https://github.com/mdtareqhasan) — see `.github/profile/README.md`.

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # production build → dist/
npm run preview  # serve the production build locally
```

## Deploying to Vercel

The repo is set up for zero-config Vercel deployment:

1. Import the repository at [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Vite** (auto-detected).
3. Build command `npm run build`, output directory `dist` — both auto-detected.
4. Deploy.

Every push to `main` triggers a new deployment.

## Assets

- `public/profile.webp` — profile photograph
- `public/resume.pdf` — résumé (linked from the hero, footer and contact sections)
- `public/favicon.svg` — monogram favicon

## Licence

© Md. Tareq Hasan. All rights reserved.
