# Garima Prachi's portfolio

Personal portfolio, served at https://garima24112000.github.io/Portfolio/. Work happens on the `redesign` branch. Do not touch `main` until Garima says so: it is the live site.

## Rules

- Never invent or round metrics or claims; all content comes from `src/data`; never read from or publish `notes/`.
- `content-inventory.md` is the source for `src/data`. When content changes, update both.
- Leave `verified: false` on a metric until Garima confirms the number.
- Projects with `image: null` get a clean placeholder. Do not bring back images marked "Dropped" in `content-inventory.md`.
- Do not show the resume link as current while `profile.resumeIsCurrent` is `false`.

## Stack

Astro, TypeScript (strict), Tailwind CSS 4 (Vite plugin), MDX, sitemap. React is only for small interactive islands; default to `.astro` components.

## Commands

    npm install
    npm run dev       # http://localhost:4321/Portfolio/
    npm run build     # type check, then build to dist/
    npm run preview   # serve dist/

## Structure

- `src/data/`: typed content (`profile`, `experience`, `projects`, `skills`, `writing`, shared `types`)
- `src/assets/`: images that Astro optimizes, imported by the data files
- `src/pages/`, `src/layouts/`, `src/components/`, `src/styles/`: the site
- `src/lib/url.ts`: `withBase()`
- `.github/workflows/deploy.yml`: deploys on push to `main`. Read "At launch" in `TODO.md` first.
- `legacy/`: the old HTML5 UP site, not part of the build. Its image paths point to `images/`, so it does not display fully from there.
- `images/`: original images, kept until after launch

## Paths

The site lives under `/Portfolio`. Wrap every internal link and `public/` path in `withBase()`. End page links with `/`. Images imported from `src/assets/` get the base automatically.
