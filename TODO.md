# TODO

- [ ] LedgerLine: real screenshot of the 231 req/s run (Garima will provide). Set it as `grafanaScreenshot` in `src/data/projects.ts` and the case study shows it
- [ ] LedgerLine: verify the architecture and load-test facts taken from its repo (in `content-inventory.md`)
- [ ] Update TravelObligator README test count (5,938 → current)
- [ ] Ops Copilot: rerun the hybrid retrieval benchmark on a cold cache. Until then, 19.7 ms p95 and "about 34x" stay off the site
- [ ] Spartans (AI Dungeon Master): verify 100% Recall@3 and 13.87 average perplexity. Until then, both stay off the site
- [ ] Spotline: confirm that the chunks come in three sizes, then put it back in the first bullet
- [ ] Article dates: check them against the Medium profile, then set `dateVerified: true` in `src/data/writing.ts`
- [ ] TravelObligator: real screenshot, to replace the illustration on its card
- [ ] New resume: update `resumeUrl` and set `resumeIsCurrent: true` in `src/data/profile.ts`

## At launch

Until these steps are done, the live site is built from the root of `main` ("Deploy from a branch"). Merging `redesign` before step 2 would break it, because `index.html` is no longer at the root. Pushing `redesign` itself is safe: it deploys nothing.

Do the steps in this order:

1. On `redesign`, run `npm run build`, then `npm run preview`, and check the site at the `/Portfolio` path.
2. On GitHub, go to Settings > Pages > Build and deployment > Source, and change "Deploy from a branch" to "GitHub Actions". The old site should stay up, because the last deployment is kept until a new one replaces it. Open the live URL to confirm, and go straight on to step 3.
3. Merge into `main` with a merge commit, so it can be undone in one step:

       git checkout main
       git pull
       git merge --no-ff redesign
       git push origin main

4. In the Actions tab, wait for "Deploy to GitHub Pages" to finish. If it fails, the old site stays up. Fix the problem and push again, or re-run it with "Run workflow".
5. Open https://garima24112000.github.io/Portfolio/ in a private window. Check pages, images, links, and the resume.

To roll back:

1. Run `git revert -m 1 <merge commit>` on `main` and push. This puts `index.html` back at the root and removes the workflow.
2. In Settings > Pages, set Source back to "Deploy from a branch", with branch `main` and folder `/ (root)`.

After the new site has been live for a while:

- [ ] Submit `https://garima24112000.github.io/Portfolio/sitemap-index.xml` in Google Search Console. Crawlers only read `robots.txt` at the root of the host, so they do not see ours under `/Portfolio`
- [ ] Delete `legacy/` and the original `images/`
- [ ] Update `README.txt`, which still says the site has no build step
