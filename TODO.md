# TODO

- [ ] LedgerLine: verify the architecture and load-test facts taken from its repo (in `notes/content-inventory.md`)
- [ ] Spartans (AI Dungeon Master): verify 100% Recall@3 and 13.87 average perplexity. Until then, both stay off the site
- [ ] Spotline: confirm that the chunks come in three sizes, then put it back in the first bullet
- [ ] Article dates: check them against the Medium profile, then set `dateVerified: true` in `src/data/writing.ts`
- [ ] New resume: update `resumeUrl` and set `resumeIsCurrent: true` in `src/data/profile.ts`

## At launch

Until step 3, the live site is built from the root of `main` ("Deploy from a branch"). Merging `redesign` before step 2 would break it, because `index.html` is no longer at the root.

1. Tag the old site as `v1-legacy` and push the tag. Push `redesign` and open a pull request into `main`.
2. On GitHub, go to Settings > Pages > Build and deployment > Source, and change "Deploy from a branch" to "GitHub Actions". The old site stays up until the first deployment replaces it.
3. Merge the pull request with a merge commit (not squash), so it can be undone in one step.
4. In the Actions tab, wait for "Deploy to GitHub Pages" to finish. If it fails, the old site stays up.
5. Open https://garima24112000.github.io/Portfolio/ in a private window. Check pages, images, links, and the resume.

## Rollback

`v1-legacy` is the last commit of the old site. Use either option.

**Option A: revert the merge**

1. On `main`, run `git pull`, then `git revert -m 1 <merge commit>`, and push. This brings back the old `index.html` and removes the deploy workflow.
2. In Settings > Pages, set Source to "Deploy from a branch", with branch `main` and folder `/ (root)`.

To launch the redesign again later, revert the revert. Merging `redesign` again would not bring the changes back.

**Option B: redeploy `v1-legacy`, and leave `main` as it is**

1. Pages can only deploy a branch, so make one from the tag: `git push origin 'v1-legacy^{commit}:refs/heads/v1-legacy-site'`.
2. In Settings > Pages, set Source to "Deploy from a branch", with branch `v1-legacy-site` and folder `/ (root)`.

## After launch

- [ ] Submit `https://garima24112000.github.io/Portfolio/sitemap-index.xml` in Google Search Console. Crawlers only read `robots.txt` at the root of the host, so they do not see ours under `/Portfolio`
- [ ] Refresh the LinkedIn preview with the Post Inspector (https://www.linkedin.com/post-inspector/)
- [ ] TravelObligator: replace the illustration on its card with a real screenshot
- [ ] LedgerLine: add the Grafana screenshot of the 231 req/s run (Garima will provide). Set it as `grafanaScreenshot` in `src/data/projects.ts` and the case study shows it
- [ ] Ops Copilot: rerun the hybrid retrieval benchmark on a cold cache. Until then, 19.7 ms p95 and "about 34x" stay off the site
- [ ] Update TravelObligator README test count (5,938 → current)
