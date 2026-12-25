# Project status — website-psychotherapie

Last reviewed: 2026-12-25 (Europe/Berlin)
Repository: https://github.com/vladkovskii3-collab/website-psychotherapie

> This document records verified repository state. A workflow configuration change has been committed, but successful deployment must be verified separately.

## Purpose

Design catalogue for the psychotherapeutic practice “Räume für innere Bewegung” in Mainz. Current design track contains M1, M2 and M3. This catalogue is a design preview, not approval to launch the official practice website.

## Branch map

| Branch | Responsibility | Current status |
|---|---|---|
| `main` | Repository default branch and GitHub Pages workflow configuration. Root `index.html` is separate from the design gallery. | Deployment workflow updated in commit `edd1c97a78d31ed94484b7223f08d224ff6f2563`. |
| `design/12-sites-gallery` | Working baseline for design gallery; M1 and M2 source pages. | M1/M2 source files verified. |
| `design/m3-art-space` | M3 Art Space implementation and gallery index update. Created from `design/12-sites-gallery`. | M3 feature branch; PR #5 targets `design/12-sites-gallery`. |

Legacy branches have not been fully inventoried; do not infer their purpose.

## Source tree

- `public/index.html` — design catalogue entry point on the design branch.
- `public/sites/m1/index.html` — M1, Pure Minimalism.
- `public/sites/m2/index.html` — M2, Image Minimalism.
- `public/sites/m3/index.html` — M3, Art Space Minimalism (on `design/m3-art-space`).
- Root `index.html` on `main` — separate root page; not the gallery entry point.
- `.github/workflows/pages.yml` on `main` — GitHub Pages deployment workflow.

## Deployment configuration

The workflow was read from the repository's `main` branch. It:
- triggers on pushes to `main` and supports manual dispatch;
- checks out a separate design branch;
- uploads the `./public` directory as the Pages artifact;
- deploys via the GitHub Pages environment.

The workflow previously checked out `design/12-sites-gallery`, which excluded M3. On 2026-12-25 a narrow workflow-only change was committed to `main` to check out `design/m3-art-space` instead.

- Workflow commit: `edd1c97a78d31ed94484b7223f08d224ff6f2563`.
- Workflow file: `.github/workflows/pages.yml`.
- No site HTML or catalogue content was merged into `main` by this workflow change.
- The commit exists and its diff was verified.
- A workflow run was not yet returned by the Actions lookup at the time of this update. Successful deployment and final URL therefore remain unverified.

## M1 / M2 commits

- M1: `public/sites/m1/index.html`, commit `f59c5aed60e08175e68387c9c40d9e9c72098b92`.
- M2: `public/sites/m2/index.html`, commit `00f34a8da9169cb7a254c5b0776cdf698e4bc6e6`.
- M2 v2 geometry checkpoint: `84b090272a8ccd97786c3d7724f0e13753f25cb3`.

## M3 implementation

- Branch: `design/m3-art-space`.
- Main M3 commit: `d0f8eadcf9a08e121e794b9c68e38da2ab447632`.
- Catalogue update commit: `3c22a399c87519a984d2ed3f1409313101be48f5`.
- Files: `public/sites/m3/index.html`, `public/index.html`.
- PR #5: https://github.com/vladkovskii3-collab/website-psychotherapie/pull/5
- PR base: `design/12-sites-gallery`; head: `design/m3-art-space`; draft/open, not merged.
- GitHub compare currently reports 4 commits ahead, 0 behind, 4 changed files.
- M3 scene: one patient sofa + one therapist armchair; side window with greenery; wall artwork selector changes artwork only.

## Known checks and remaining QA

- Workflow configuration diff was inspected in commit `edd1c97...`.
- GitHub Actions lookup for that commit returned no run at the first check; recheck Actions after a short delay.
- Browser QA desktop/mobile is pending.
- M1↔M2↔M3 navigation is not yet confirmed in a real browser. M3 header contains M1/M2/M3 links; verify reverse links from M1/M2.
- Check M3 artwork selector, responsive scene, keyboard/focus, reduced motion, image availability and console/network errors.
- External Unsplash image availability and licensing remain to be checked.
- Do not claim production readiness based only on the workflow commit.

## Next actions

1. Recheck Actions for commit `edd1c97...`; inspect job logs if failed.
2. If the run succeeds, capture the environment deployment URL and verify it loads the catalogue and all three pages.
3. If no run starts, inspect workflow enablement, repository Actions permissions and Pages environment.
4. Perform browser QA desktop/mobile and fix findings in feature branch.
5. Update README, this document and Notion with actual run URL, deployment SHA, URLs and QA results.

## Release boundaries

- Do not merge the diverged design branch wholesale into `main`.
- Do not call a preview URL production or published until it is opened and verified.
- Preserve M2 v2 as a checkpoint.
- Do not claim browser QA or licensing review unless completed.
