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
- Status: active, pending owner review
- Decision: create repository-wide operating documentation on `docs/project-operating-system`, based on `main`, and do not merge it automatically.
- Rationale: `main` triggers Pages deployment but the workflow deploys content from `design/m3-art-space`. A documentation-only merge would trigger an unnecessary deployment and would modify the default branch without review.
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
