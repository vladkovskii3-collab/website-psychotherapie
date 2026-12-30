# Project decision log

Append new decisions; do not silently rewrite earlier decisions. If a decision is reversed, add a dated reversal with rationale.

## DEC-001 — GitHub and Notion have complementary responsibilities

- Date: 2026-12-25
- Status: active
- Decision: GitHub is the technical source of truth for code, branches, commits, tests, QA evidence and deployment records. Notion is the shared project memory for goals, reasoning, user feedback, approvals and chronology.
- Rationale: technical evidence belongs beside the code, while Notion provides continuity across sessions and agents.
- Consequence: every meaningful project action must be mirrored in both the GitHub activity log and the existing Notion working-history page.

## DEC-002 — Mandatory append-only activity log

- Date: 2026-12-25
- Status: active
- Decision: Every distinct project action is documented with an ID, Europe/Berlin timestamp, status, purpose, scope, evidence, checks, limitations and next step.
- Rationale: prevent undocumented work, false claims and loss of project history.
- Consequence: failed attempts and corrections remain visible; corrections are new records, not silent edits.

## DEC-003 — Keep documentation changes isolated from the website deployment source

- Date: 2026-12-25
- Status: superseded 2026-12-28 by DEC-010; historical rationale retained.
- Decision: create repository-wide operating documentation on `docs/project-operating-system`, based on `main`, and do not merge it automatically.
- Historical rationale: at the time, the Pages workflow deployed content from `design/m3-art-space`. The deployment source was later changed to `design/12-sites-gallery`; see DEC-010.
- Consequence: the documentation branch remains reviewable; no production files or workflow are changed by this documentation setup.

## DEC-004 — M4 remains active and unaccepted

- Date: 2026-12-25
- Status: active
- Decision: M4 must be diagnosed and redesigned until the owner accepts the actual mobile/desktop result. Do not begin M5.
- Rationale: deployment success does not equal design quality or acceptance.
- Consequence: the next design task is visual diagnosis of the published M4 implementation against the agreed brief and user feedback.

## DEC-005 — User-supplied architectural images remain references only

- Date: 2026-12-25
- Status: active
- Decision: images supplied as visual references are not site assets unless the owner explicitly authorizes reuse.
- Rationale: avoid accidental use of reference material as production imagery.
- Consequence: design may be informed by the references, but the files must not be embedded, modified or copied into the website without permission.


## DEC-006 — L2 Lost Places concept accepted and closed

- Date: 2026-12-27
- Status: active
- Decision: the owner explicitly approved closing L2. Treat L2 as a completed/accepted concept; do not continue redesigning it without a concrete defect or a new explicit request.
- Rationale: the owner confirmed that the L2 result is ready to close while requesting only cross-concept navigation and M3 palette fixes.
- Consequence: L2 remains directly reachable from all other existing concepts; L2 itself links to the full concept set and catalogue. L3 is the next Lost Places concept, after recovering its approved brief.


## DEC-007 — клиентская подборка ограничивается тремя направлениями; A10 становится базовым вариантом

- Date: 2026-12-28
- Status: active; A11 Green is a recommendation pending owner confirmation.
- Decision: do not fully polish all four A8–A11 as photo-heavy sites. A10 Brick is considered ready for client presentation and should not receive more speculative polish until Katya responds. The owner has sent Katya the references and finished A10 site; client feedback is pending.
- Rationale: Katya found the L2 curtain interaction interesting but considered a new abandoned-place photograph on every reveal too much. A smaller set of clear directions is more useful than four elaborate photo experiences.
- Next presentation scope: target three directions total. Complete only one more simplified alternative; A11 Green is the assistant's recommended candidate because it gives a calmer, distinct mood. A8 Light remains a reserve; do not polish both in parallel without a new decision.
- Image rule for the additional option: use fewer, mostly static images/partial overlays; no rotating photo curtain or constant image changes unless specifically requested.
- A10 optional enhancement: plan a warm Terracotta / Brick / Ochre / Brown palette so the owner can preview a fully warm brick treatment. Not implemented yet; exact token values remain open.
- Reusable photo workflow: owner supplies/selects the original and identifies placement; agent recovers the exact original from GitHub/source, validates identity, dimensions, quality and rights/credit, maps it to the correct slot, tunes crop and palette-aware fade/white overlay, preserves copy/grid/navigation, checks mobile/desktop rules and asset URLs, verifies CI deployment, and reports any missing browser QA. Phone screenshots are layout references, not production assets unless explicitly approved.
- Client acceptance is not implied by sending the preview. Wait for Katya's actual feedback before adapting the concept.
- No code or deployment changed in this decision entry.


## DEC-008 — A11 Green uses A10's established photo treatment without re-specification

- Date: 2026-12-28
- Status: active
- Decision: A10 Brick is the source template for photo treatment on A11 Green. Copy its established dimensions, placement, crop behavior, gradients, transparency/overlay treatment and responsive behavior for corresponding roles. Do not invent or ask the owner to re-explain these settings.
- A11 image plan: exactly two translucent/gradient-treated photos and two ordinary photos; all text remains plain. Avoid unnecessary extra imagery and rotating photo sequences.
- Owner's input is limited to selecting/providing the image and naming its destination block. The assistant handles original-source recovery, validation, placement, implementation and checks.
- Ask a clarification only if a target slot is genuinely ambiguous or the A10 template has no matching treatment. Never silently remove existing page elements or photos to force a four-image count.
- A11 Green is the next active concept. At the time of this decision, no A11 source code or images were changed; its current five image placements must be mapped to the owner's four selected image roles before editing.
- Reference screenshot supplied in this conversation is a separate visual reference for a possible future concept; do not silently redesign A11 to match it.


## DEC-009 — A9 is the current A-series completion focus; acceptance is per concept

- Date: 2026-12-28
- Status: active
- Decision: for the current work sequence, A9 — Dark Passage is the owner's designated A-series focus and was described by the owner as likely the last A-series site still to finish. Follow this latest instruction rather than the older DEC-007/DEC-008 recommendation that A11 should be the next active A-series concept.
- Scope: this changes the immediate work priority only. It does not silently reverse the earlier client-presentation strategy, claim that every A-series page is accepted, or authorize redesign of A8/A10/A11.
- Acceptance: track approval independently for each concept. A historical M4 acceptance gate does not block A9 or another concept the owner explicitly requests.
- Evidence: owner's explicit statement in the 2026-12-28 project conversation; current source branch `design/12-sites-gallery`; A-series overview contains A1–A5 and A8–A11 (nine entries).
- Consequence: finish/review A9 first; ask before changing the scope or moving to a different concept.


## DEC-010 — GitHub Pages source is design/12-sites-gallery; documentation PR stays isolated

- Date: 2026-12-28
- Status: active
- Decision: the Pages workflow is triggered from `main`, checks out `design/12-sites-gallery`, and publishes that branch's `public/` directory. Repository-wide documentation remains on `docs/project-operating-system` in Draft PR #6.
- Rationale: the deployed site is maintained on the design branch; merging design branches wholesale into `main` is unsafe because the branches have materially diverged. Documentation changes should not modify production content or trigger a Pages deployment.
- Consequence: keep PR #6 open/Draft until the owner reviews it. Do not merge design branches into `main`; inspect the Pages workflow before any deployment change.
- Evidence: `.github/workflows/pages.yml` on `main`; PR #6 metadata; current repository compare shows `design/12-sites-gallery` is 684 commits ahead and 237 behind `main`.
