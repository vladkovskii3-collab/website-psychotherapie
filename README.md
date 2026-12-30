# website-psychotherapie

Bilingual German/Russian concept website for the psychotherapeutic practice **Räume für innere Bewegung** in Mainz.

The repository contains several independent design explorations. It is not a single accepted final website yet; publication, visual review and owner acceptance are tracked separately for each concept.

## Start here

1. [Repository operating rules](AGENTS.md) — mandatory context recovery, scope and safety rules.
2. [Project documentation index](docs/README.md).
3. [Operating protocol v1.1](docs/OPERATING_PROTOCOL.md) — logging, branches, documentation versioning, QA and Notion synchronization.
4. [Current project context](docs/PROJECT_CONTEXT.md) — current concepts, source branch, deployment and confirmed content boundaries.
5. [Activity log](docs/ACTIVITY_LOG.md) — append-only history of work and evidence.
6. [Decision log](docs/DECISIONS.md) — durable decisions and reversals.

## Current development state — 2026-12-28

- Active website source branch: `design/12-sites-gallery`.
- Current A-series overview: [A-series — nine concepts](https://vladkovskii3-collab.github.io/website-psychotherapie/sites/a-series/).
- Active A-series pages: A1–A5 and A8–A11. A6 and A7 were removed; public IDs were not renumbered.
- Current owner-designated focus: **A9 — Dark Passage**, identified by the owner as likely the last A-series site still to finish. Do not infer acceptance of any concept from publication alone.
- The original 12-concept programme (M1–M4, B1–B4, L1–L4) remains a separate design programme; do not confuse it with the nine-entry A-series.
- Recent A9 work includes the final mapping of four original photographs (hero background, hero card, translucent group-section background and contact thumbnail), plus group-note alignment with A10. The A-series overview count was corrected to nine.

## Deployment architecture

- `main` is the default branch and triggers GitHub Pages.
- The current workflow checks out `design/12-sites-gallery` and publishes that branch's `public/` directory.
- A commit on the source branch is not proof of publication. A successful Pages run proves deployment, not visual QA or owner acceptance.
- Re-read [the Pages workflow](.github/workflows/pages.yml) before any deployment.

## Project sources

- [Main project page in Notion](https://app.notion.com/p/43f89dc36bd1816092faf84d0faf5f8f)
- [Working history and design decisions in Notion](https://app.notion.com/p/44189dc36bd1818e9001dc59b28375a8)
- [GitHub repository](https://github.com/vladkovskii3-collab/website-psychotherapie)
- [Current documentation PR #6](https://github.com/vladkovskii3-collab/website-psychotherapie/pull/6) — documentation branch only, still Draft/open; not merged.

## Non-negotiable content and safety rules

- Use only psychologist-confirmed facts and approved original copy.
- Do not invent qualifications, services, prices, testimonials, outcomes, dates, availability or insurance guarantees.
- Keep German original copy separate from editorial Russian translation.
- Use exact owner-selected photographs only in their explicitly authorized placements; record source, rights/credit and mapping.
- Preserve unrelated concepts, images, content and navigation. Make only the requested scoped change.
- Distinguish source checks, automated tests, Pages deployment, browser QA and owner acceptance.
