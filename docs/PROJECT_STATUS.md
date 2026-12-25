# Project status — website-psychotherapie

Last reviewed: 2026-12-25 12:07 Europe/Berlin
Repository: https://github.com/vladkovskii3-collab/website-psychotherapie

## Purpose

Design catalogue for the psychotherapeutic practice “Räume für innere Bewegung” in Mainz. Current design track contains M1, M2 and M3. This catalogue is a design preview, not approval to launch the official practice website.

## Branch map

| Branch | Responsibility | Current status |
|---|---|---|
| `main` | Repository default branch and GitHub Pages workflow configuration. Root `index.html` is separate from the design gallery. | Workflow changed in commit `edd1c97a78d31ed94484b7223f08d224ff6f2563`. |
| `design/12-sites-gallery` | Working baseline for design gallery; M1 and M2 source pages. | M1/M2 source files verified. |
| `design/m3-art-space` | M3 Art Space implementation, gallery index and project docs. Created from `design/12-sites-gallery`. | Current deployed source branch; PR #5 targets `design/12-sites-gallery`. |

## Source tree

- `public/index.html` — design catalogue entry point.
- `public/sites/m1/index.html` — M1, Pure Minimalism.
- `public/sites/m2/index.html` — M2, Image Minimalism.
- `public/sites/m3/index.html` — M3, Art Space Minimalism.
- `docs/PROJECT_STATUS.md` — branch map, file locations, deployment status and next actions.
- `README.md` — repository entry point and short project map.
- Root `index.html` on `main` — separate root page; not the gallery entry point.
- `.github/workflows/pages.yml` on `main` — GitHub Pages deployment workflow.

## GitHub Pages — deployment succeeded

Workflow file on `main`: `.github/workflows/pages.yml`.

Deployment configuration:
- Trigger: push to `main` or manual workflow dispatch.
- Checkout source: `design/m3-art-space`.
- Published directory: `./public`.
- Deployment action: `actions/deploy-pages@v4`.

Workflow-only change committed on `main`:
- Commit: `edd1c97a78d31ed94484b7223f08d224ff6f2563`.
- Message: `fix(deploy): publish M3 design gallery branch`.
- It changes the checkout source from `design/12-sites-gallery` to `design/m3-art-space`; no site HTML was merged into main.

Verified GitHub Actions run:
- Run #28 / ID `51775121190`.
- URL: https://github.com/vladkovskii3-collab/website-psychotherapie/actions/runs/51775121190
- Status: completed; conclusion: success.
- Job `deploy`: success; all five main steps succeeded.
- Logs confirm checkout of `design/m3-art-space`, source SHA `e91cc606f40311c5416e2ab595cc33fa20f6faa4`, and artifact includes `index.html`, `sites/m1/index.html`, `sites/m2/index.html`, `sites/m3/index.html`.
- GitHub Pages environment URL reported by the successful deployment: https://vladkovskii3-collab.github.io/website-psychotherapie/

Published paths:
- Catalogue: https://vladkovskii3-collab.github.io/website-psychotherapie/
- M1: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m1/
- M2: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m2/
- M3: https://vladkovskii3-collab.github.io/website-psychotherapie/sites/m3/

Important distinction: GitHub Actions deployment is confirmed successful and artifact contents include all three site paths. Independent live browser inspection and responsive visual QA are still pending.

## M1 / M2 commits

- M1: `public/sites/m1/index.html`, commit `f59c5aed60e08175e68387c9c40d9e9c72098b92`.
- M2: `public/sites/m2/index.html`, commit `00f34a8da9169cb7a254c5b0776cdf698e4bc6e6`.
- M2 v2 geometry checkpoint: `84b090272a8ccd97786c3d7724f0e13753f25cb3`.

## M3 implementation

- Branch: `design/m3-art-space`.
- Main M3 commit: `d0f8eadcf9a08e121e794b9c68e38da2ab447632`.
- Catalogue update commit: `3c22a399c87519a984d2ed3f1409313101be48f5`.
- M3 scene: one patient sofa + one therapist armchair; side window with greenery; wall artwork selector changes artwork only.
- PR #5: https://github.com/vladkovskii3-collab/website-psychotherapie/pull/5
- PR base: `design/12-sites-gallery`; head: `design/m3-art-space`; open + draft, not merged.

## Remaining QA

1. Open the catalogue and M1/M2/M3 links in a real browser, mobile and desktop.
2. Verify reverse navigation from M1 and M2 to M3, and all M1/M2/M3 transitions.
3. Test M3 artwork selector and confirm furniture/window/layout remain unchanged.
4. Check keyboard navigation, visible focus, contrast, reduced motion, image loading and browser console/network errors.
5. Check external Unsplash image availability and usage rights.
6. Review PR #5 diff after the documentation commits; do not merge the diverged design branch wholesale into `main`.

## Release boundaries

- Deployment is a design preview, not the official practice launch.
- Do not claim browser QA or licensing review unless completed.
- Preserve M2 v2 as a checkpoint.
- Keep the Pages workflow source on the explicitly reviewed design branch unless a future release changes that decision.
