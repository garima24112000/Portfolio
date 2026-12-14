# TODO

- [ ] LedgerLine: verify the architecture and load-test facts taken from its repo (in `notes/content-inventory.md`)
- [ ] Spartans (AI Dungeon Master): verify 100% Recall@3 and 13.87 average perplexity. Until then, both stay off the site

## Updating the site

The live site is the `gh-pages` branch. Pushing to `main` does not change it.

1. Edit on `main`, and commit and push.
2. Run `npm run build`, then `npm run preview`, and check the site.
3. Run `npm run deploy`. The live site updates within a few minutes.

## Rollback

`v1-legacy` is the last commit of the old site. Use either option. Both leave `main` as it is.

**Option A: publish the old site's files to `gh-pages`**

    rm -rf dist && mkdir dist
    git archive v1-legacy | tar -x -C dist
    npx gh-pages -d dist --dotfiles -m "Roll back to v1-legacy"

To return to the new site, run `npm run deploy`.

**Option B: point Pages at the old site**

Pages can only serve a branch, and `main` now holds the source files, so do not select `main`. Make a branch from the tag instead:

1. `git push origin 'v1-legacy^{commit}:refs/heads/v1-legacy-site'`
2. In Settings > Pages, set the branch to `v1-legacy-site` and the folder to `/ (root)`.

To return to the new site, set the branch back to `gh-pages`.

## After launch

- [ ] Submit `https://garima24112000.github.io/Portfolio/sitemap-index.xml` in Google Search Console. Crawlers only read `robots.txt` at the root of the host, so they do not see ours under `/Portfolio`
- [ ] Refresh the LinkedIn preview with the Post Inspector (https://www.linkedin.com/post-inspector/)
- [ ] TravelObligator: replace the illustration on its card with a real screenshot
- [ ] LedgerLine: add the Grafana screenshot of the 231 req/s run (Garima will provide). Set it as `grafanaScreenshot` in `src/data/projects.ts` and the case study shows it
- [ ] Ops Copilot: rerun the hybrid retrieval benchmark on a cold cache. Until then, 19.7 ms p95 and "about 34x" stay off the site
- [ ] Update TravelObligator README test count (5,938 → current)
