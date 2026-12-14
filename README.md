# Garima Prachi's portfolio

The personal portfolio of Garima Prachi, an AI and software engineer: selected projects, an engineering case study with an interactive demo, work experience, and writing.

Live at https://garima24112000.github.io/Portfolio/

## Stack

Astro, TypeScript, Tailwind CSS, and MDX, with one React component for the demo. GitHub Pages serves the built site from the `gh-pages` branch.

## Run it locally

You need Node.js 22.23.4 or later.

    npm install
    npm run dev       # http://localhost:4321/Portfolio/
    npm run build     # type check, then build to dist/
    npm run preview   # serve dist/

## Deploying

    npm run build     # type check first
    npm run deploy    # build, then publish dist/ to the gh-pages branch

`npm run deploy` publishes whatever is in your working folder, so run it from an up-to-date `main` with everything committed. GitHub Pages picks up the new version within a few minutes. Pushing to `main` on its own does not change the live site, and `gh-pages` is generated, so never edit it by hand.

## License

© 2026 Garima Prachi. All rights reserved.
