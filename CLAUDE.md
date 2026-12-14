# Garima Prachi's portfolio

Personal portfolio, served at https://garima24112000.github.io/Portfolio/. Work happens on `main`. The live site is the `gh-pages` branch, published with `npm run deploy`. Updating and rollback steps are in `TODO.md`.

## Rules

- Never invent or round metrics or claims; all content comes from `src/data`; never publish `notes/`, and never read from it, except `notes/content-inventory.md`.
- `notes/content-inventory.md` is the source for `src/data`. It is git-ignored, so it exists only on Garima's computer. When content changes, update both. A `source` in `src/data` that names `content-inventory.md` means this file.
- Project hooks and experience impact lines are worded by Garima. Do not rewrite them.
- Leave `verified: false` on a metric until Garima confirms the number. Unverified numbers stay in `metrics` (and under "Not shown until verified" in `notes/content-inventory.md`) and never appear on the site.
- Featured project cards show a `PipelineDiagram`, not an image. `pipeline` in `projects.ts` may only name stages stated in `src/data`. Do not bring back images marked "Dropped" in `notes/content-inventory.md`.
- The "Résumé" buttons link to `profile.resumeUrl`, a public Google Drive file. Set `profile.resumeIsCurrent` to `false` if it goes out of date.

## Stack

Astro, TypeScript (strict), Tailwind CSS 4 (Vite plugin), MDX, sitemap. React is only for small interactive islands; default to `.astro` components.

## Commands

    npm install
    npm run dev       # http://localhost:4321/Portfolio/
    npm run build     # type check, then build to dist/
    npm run preview   # serve dist/
    npm run deploy    # build and publish to gh-pages

## Structure

- `src/data/`: typed content (`profile`, `experience`, `projects`, `skills`, `writing`, `impact`, `case-studies`, `try-it`, shared `types` and `metrics` helpers). `impact` picks existing metrics for the homepage strip and fails the build if one is missing
- `src/assets/`: images that Astro optimizes, imported by the data files
- `src/content/case-studies/`: one MDX file per case study, named after the project id
- `src/pages/`, `src/layouts/`, `src/components/`, `src/styles/`: the site
- `src/dev/`: the style guide, served by `npm run dev` only
- `src/lib/url.ts`: `withBase()`
- `src/lib/og.ts`, `src/pages/og/`: share images (1200x630 PNG), drawn at build time with satori and sharp. Every case study gets one automatically
- `public/`: favicon, app icons, web manifest, `robots.txt`
- Deploying: `npm run deploy` builds and publishes `dist/` to the `gh-pages` branch, which GitHub Pages serves. Run it only when Garima asks. There is no workflow in `.github/`, because GitHub Actions is not available on this account. `public/.nojekyll` must stay, or GitHub Pages drops the `_astro/` folder

## Paths

The site lives under `/Portfolio`. Wrap every internal link and `public/` path in `withBase()`. End page links with `/`. Images imported from `src/assets/` get the base automatically.

## Design system

Tokens are defined in `src/styles/global.css` (`@theme`), each as a CSS variable and a Tailwind utility. Tailwind's default colors are removed, so only the colors below work. See every component at `/styleguide/` in `npm run dev`. `astro.config.ts` adds that route in dev only, so builds never contain it.

### Colors

| Token | Value | Use |
|---|---|---|
| `midnight` | #0E1017 | Page background |
| `surface` | #191D29 | Cards, with a 1px `line` border |
| `ivory` | #F2F0EB | Primary text |
| `muted` | ivory at 62% | Secondary text |
| `line` | white at 8% | Card and tag borders |
| `lavender` | #B5A4FA | Primary accent: links, buttons, focus rings, highlights |
| `mint` | #6DE2C2 | ONLY metrics, results (including the last pipeline stage), and live/active states |
| `coral` | #E08E84 | ONLY duplicates in `IdempotencyDemo` |
| `white` | #FFFFFF | ONLY the background of company logo tiles |

WCAG contrast (AA needs 4.5:1 for normal text):

| Text | On midnight | On surface |
|---|---|---|
| ivory | 16.68 | 14.76 |
| muted | 6.83 | 6.42 |
| lavender | 8.74 | 7.73 |
| mint | 12.04 | 10.65 |
| coral | 7.58 | 6.7 |

Midnight text on a lavender button is 8.74 (7.25 on hover). Recalculate if a color changes.

- One background gradient only: `hero-gradient` (radial, lavender at 6%), behind the hero and nowhere else. The portrait also fades to midnight over its bottom quarter.
- No glassmorphism, no glows, no other gradients. One exception: the nav has a light backdrop blur after scrolling.

### Typography

Fonts are self-hosted with `@fontsource-variable`, Latin subset only, declared in `src/styles/fonts.css`. `Base` preloads Space Grotesk and Inter. Never request Google Fonts. The static `@fontsource` packages are only for the share images.

| Utility | Font | Size | Use |
|---|---|---|---|
| `text-hero` | Space Grotesk | clamp(2.75rem, 6vw, 4rem) | Hero. The 4rem maximum keeps each H1 sentence on one line from 1280px |
| `text-section` | Space Grotesk | clamp(2rem, 4vw, 3rem) | Section h2 |
| `text-card` | Space Grotesk | 1.375rem | Card h3, long metric values |
| `text-metric` | Space Grotesk | clamp(2rem, 4vw, 2.5rem) | Metric values |
| `text-menu` | Space Grotesk | 1.75rem | Mobile menu links |
| body default | Inter | 17px, 18px from 768px, line-height 1.65 | Body text |
| `text-label` | JetBrains Mono | 13px | Section labels and numbers, dates, metric labels, status |
| `text-label-sm` | JetBrains Mono | 12px | Tags |

- h1 to h4 get Space Grotesk, weight 600, and -0.02em tracking automatically.
- Use sentence case. Uppercase with letter-spacing is allowed only for mono labels, never for paragraphs or headings.
- Keep natural casing where capitals would change a name or unit: tags (pgvector), metric labels (nDCG, p95), and statuses.

### Layout

- `container-page`: max-width 1200px, side padding 24px, 40px from 768px.
- `section-spacing`: 6rem between sections, 9rem from 768px. Half is above and half below each section.
- Spacing sits on an 8px grid. Use even Tailwind steps (`2` = 8px, `4` = 16px). 4px steps only inside small parts such as tags.
- `rounded-card` (16px) for cards and images, `rounded-pill` (999px) for buttons and tags.

### Accessibility

- Every interactive element shows the global lavender `:focus-visible` ring. Never remove an outline.
- Put all motion behind `motion-safe:`, or `prefers-reduced-motion` in CSS.
- Hero entrance: the `entrance` utility fades up 12px, staggered 80ms by `--step`. Use it in the hero only.
- Tap targets are at least 44px (`min-h-11 min-w-11`).

### Components

In `src/components/`. Use Astro, and React only when interactivity needs it.

- `Base` (layout): `title`, `description`, and optional `socialDescription`, `type`, `publishedTime`, `image`, `imageAlt`, `jsonLd`, `noindex`. It adds the canonical URL and the Open Graph and Twitter tags. Site-wide defaults are in `seo` in `profile.ts`.
- `Section`: `id`, `number`, `label`, `heading`, optional `subheading` and `centered`.
- `Button`: `variant` `primary` or `ghost`. `external` opens a new tab and adds ↗. `icon` goes before the text, `iconEnd` after it. `icon` alone makes an icon button and needs `ariaLabel`. It calls `withBase()` itself, so pass the plain path.
- `Tag`: mono chip, not interactive.
- `StatusBadge`: `tone` `live` (mint dot, optional `pulse`) or `past` (neutral dot, for finished work).
- `Metric`: takes a metric from `src/data`. Shows an "unverified" marker in dev only, never in production. `sourceName` adds the source name under the label, and `note` on a metric adds a small second line.
- `FlagshipCard`, `ProjectCard`, `Work`: the projects section. Each card shows `hook`, `cardTags`, and at most one metric (the one with `highlight: true`). A "Case study" link appears only when a project has `caseStudy`.
- `PipelineDiagram`: `stages` as chips that snake across rows, last one in mint. Fixed height, 140px, 180px from 768px. The whole diagram is one labeled image for screen readers.
- Cards in `Work` and `Capabilities` stretch to equal height in each row. The last row of each card (GitHub link, or Tools) is pinned to the bottom with `mt-auto`, also when a card in the row is open.
- `Experience`: the timeline. `employmentType` shows next to the title. Mint dot for current roles, gray for past. Numbers in `impact` turn mint automatically. Logos are symbol-only crops in 48px white tiles.
- `Capabilities`: four cards that merge the groups in `skills.ts`. "Proven in" shows two projects, then two employers, ranked from `usedIn` (`provenInEmployers` overrides the employers), and links to `#project-<id>` and `#role-<id>`. Never show `limitedUse` or `beingEvaluatedAtSpotline`.
- `About`: content from `aboutSection` in `profile.ts`.
- `Writing`: each article card is a single link. `Contact`: the email button copies the address and falls back to `mailto:`. Its text depends on `openToWork`. `Footer`: text from `footer` in `profile.ts`.
- `Disclosure`: styled native `<details>`, closed by default. `context` completes the label for screen readers.
- `Card`: `as="a"` with `href` makes the whole card a link. `flush` removes the padding for edge-to-edge images. It lifts 4px with a lavender 40% border on hover, 200ms ease.
- `ImagePlaceholder`: fallback for a flagship project with `image: null`. It is decorative, so show the project name next to it.
- `SocialLinks`: the four social icons, all solid, each sized to look equally large. Used in `Hero` and the mobile menu.
- `Icon`: brand logos (`github`, `linkedin`, `medium`) from Simple Icons, `mail` from Heroicons, everything else (`menu`, `close`, `arrow-up-right`, and so on) from Lucide. Decorative, so label the parent.
- `CaseStudy` (layout): the page at `/projects/<id>/`. To add one, set `caseStudy` in `projects.ts`, add an entry in `case-studies.ts` (with `published`, the date it first goes live), and add the MDX file. The text may only state facts from `src/data`; facts from a README go into `architecture` or `caseStudyFacts` in `projects.ts` first, with their `source`. Order in `projects.ts` gives the number and the next link. `ArchitectureDiagram` draws the SVG and its text version, and `Decision` is one decision block.
- `IdempotencyDemo`: React island, used in `TryIt` on the homepage and in the LedgerLine case study. Illustrative only: no network, no randomness. Its On mode follows LedgerLine: requests that arrive while the first is processing show "409 · key in use", and "Retry after completion" replays the original response. Duplicates, and the charge when a customer pays more than once, have an icon as well as coral. All its text is in `try-it.ts`. It uses container queries because the two places have different widths.
- `Nav`: fixed, 72px high. Pass `home={false}` on other pages. Links go to the section ids `work`, `experience`, `about`, `writing`, `contact`. Highlights the current section with `aria-current`. Below 768px the links, the Résumé button, and `SocialLinks` are in a full-screen menu that locks the page and returns focus to the menu button on close.
- `Hero` and `ImpactStrip`: homepage only, all content from `src/data`.
