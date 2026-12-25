# Project status — website-psychotherapie

Last reviewed: 2026-12-25 (Europe/Berlin)
Repository: https://github.com/vladkovskii3-collab/website-psychotherapie

> This document records the verified repository state. It is not a claim that the site is deployed.

## Purpose

Design catalogue for the psychotherapeutic practice “Räume für innere Bewegung” in Mainz. The current design track contains M1, M2 and M3. The production/official practice website is not approved by this design-catalogue work.

## Branch map

| Branch | Responsibility | Current status |
|---|---|---|
| `main` | Repository default branch. Contains a separate/root `index.html` website implementation. | Do not overwrite or merge design work into it without reviewing the divergence and deployment setup. |
| `design/12-sites-gallery` | Working baseline for the design gallery; M1 and M2 source pages. | M1/M2 files verified on this branch. |
| `design/m3-art-space` | M3 Art Space implementation and gallery index update. Created from `design/12-sites-gallery`. | Current M3 feature branch; PR #5 targets `design/12-sites-gallery`. |

Legacy branches may exist. Their purpose is not asserted here until inspected individually.

## Source tree

- `public/index.html` — design catalogue / gallery entry point on the design branch.
- `public/sites/m1/index.html` — M1, Pure Minimalism.
- `public/sites/m2/index.html` — M2, Image Minimalism.
- `public/sites/m3/index.html` — M3, Art Space Minimalism (on `design/m3-art-space`).
- `index.html` at repository root on `main` — separate root page; do not assume it is the design catalogue.
- `.github/workflows/pages.yml` — not found at the checked paths/refs during this review; actual GitHub Pages deployment configuration remains to be identified in repository Settings / Actions.

## Current implementation and commits

### M1 / M2
- M1: `public/sites/m1/index.html`, commit `f59c5aed60e08175e68387c9c40d9e9c72098b92`.
- M2: `public/sites/m2/index.html`, commit `00f34a8da9169cb7a254c5b0776cdf698e4bc6e6`.
- M2 v2 geometry checkpoint: `84b090272a8ccd97786c3d7724f0e13753f25cb3`.
- Shared M1/M2 navigation was implemented in the design pages; verify both directions in a real browser before release.

### M3
- Branch: `design/m3-art-space`.
- Main M3 commit: `d0f8eadcf9a08e121e794b9c68e38da2ab447632`.
- Gallery update commit: `3c22a399c87519a984d2ed3f1409313101be48f5`.
- Files: `public/sites/m3/index.html`, `public/index.html`.
- PR #5: https://github.com/vladkovskii3-collab/website-psychotherapie/pull/5
- PR base: `design/12-sites-gallery`; head: `design/m3-art-space`; draft/open, not merged at last verification.
- M3 scene requirements: one patient sofa + one therapist armchair; side window with greenery; artwork on main wall; artwork selector changes only the artwork. Four poster options are implemented.

## Deployment status — NOT VERIFIED / NOT COMPLETE

Checks performed on 2026-12-25:
- Repository default branch is `main`.
- `design/12-sites-gallery` and `main` are diverged: comparison reported 33 commits ahead and 12 behind.
- M3 commit workflow-run lookups for `push` and `pull_request` returned no runs.
- `.github/workflows/pages.yml` was not found at the checked refs.
- The root `index.html` on `main` is a different page from `public/index.html` on the design branch.
- Therefore the GitHub Pages source/deployment target and the public M3 URL are not confirmed. Do not treat a guessed `github.io/sites/m3/` URL as live.

## Next actions

1. Inspect repository Settings → Pages and Actions to identify the actual publishing source/branch/workflow.
2. Identify the intended deploy root and preserve the current `main` page.
3. Choose a safe publication path: dedicated deployment branch or a reviewed PR that brings only the gallery files and required workflow/configuration. Do not merge the diverged design branch wholesale into `main`.
4. Ensure the deployed catalogue contains M1, M2 and M3 and all links use the correct relative paths.
5. Run CI/build checks and verify the actual deployed URL returns the expected pages.
6. Browser QA desktop and mobile: M1↔M2↔M3 navigation, M3 poster selector, responsive scene, keyboard/focus, reduced motion, image availability and console/network errors.
7. Update this document with exact deployment source, run URL, deployment SHA, verified public URLs, test results and timestamp.

## Release boundaries

- Do not merge PR #5 into `main` without reviewing the divergence and confirming the deployment strategy.
- Do not call a preview URL production or published until it is opened and verified.
- Keep M2 v2 as a preserved checkpoint.
- Do not claim browser QA or licensing review unless actually completed.
