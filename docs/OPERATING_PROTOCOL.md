# Project operating protocol

Version: 1.0  
Established: 2026-12-25  
Timezone for activity records: Europe/Berlin  
Applies to: all agents, tools, branches and work sessions in this repository.

## 1. Purpose

Prevent context loss, undocumented work, branch confusion, unverified claims and repeated mistakes. The protocol is mandatory, not optional guidance.

## 2. Sources of truth

| Subject | Primary record | Required mirror |
| --- | --- | --- |
| Goals, audience, psychologist's confirmed facts, client feedback and approvals | Notion main project page | `docs/PROJECT_CONTEXT.md` |
| Technical implementation and code | GitHub source branch | Notion working history with commit links |
| Design rationale and accepted/rejected direction | `docs/DECISIONS.md` | Notion working history |
| Chronology of work | `docs/ACTIVITY_LOG.md` | Notion working history |
| Current branch/deployment architecture | `docs/PROJECT_CONTEXT.md` and workflow source | Notion working history |

GitHub is the technical source of truth. Notion is the shared project memory and decision history. Neither replaces the other.

## 3. Session start

Before doing anything that changes project state:
1. Read `AGENTS.md` and this document.
2. Read project context, latest activity entries and relevant decisions.
3. Fetch both Notion project pages and the most recent working-history entries.
4. Load the relevant Skills from Notion and read their full instructions.
5. Inspect current GitHub branch, commit, file state, PRs and Actions runs.
6. State the task, scope, assumptions and checks that will be used.

If sources conflict, do not silently choose the convenient version. Prefer current observable repository state for technical facts, current explicit user instructions for intent, and record the conflict.

## 4. Activity logging

### 4.1 What counts as an action

Log every distinct project operation:
- context recovery and source inspection;
- design or technical analysis;
- decision, approval, rejection or correction;
- file/content changes;
- asset generation or asset changes;
- tests, audits and QA;
- commits, branch/PR operations and merges;
- deployments and rollback;
- user-reported visual feedback and follow-up corrections.

Tiny reads within one bounded inspection can share one entry. Unrelated work must have separate entries.

### 4.2 Required entry fields

Each action record must contain:

| Field | Requirement |
| --- | --- |
| ID | Unique sequential ID, e.g. `PSY-2026-12-25-001` |
| Date/time | ISO 8601 with explicit offset, e.g. `2026-12-25T17:30:00+01:00` |
| Status | `started`, `completed`, `blocked`, `failed`, `reverted` |
| Action | Specific verb and object |
| Purpose | Why the action was necessary |
| Scope | Branches, files, pages, URLs or systems touched |
| Evidence | Commit SHA, PR, workflow run, output, screenshot or user statement |
| Checks | Exact checks performed and outcomes |
| Not checked | Material limitations |
| Next step | The next action or explicit blocker |

Use the real local time. If exact time is unavailable, state that it is approximate; never fabricate seconds.

### 4.3 Two-stage logging for consequential actions

For consequential changes, write a `started` entry before execution. Immediately after execution, append the outcome with the same action ID or append a completion record that references it. Failed attempts must remain visible.

For routine read-only work, one completed inspection entry is sufficient.

### 4.4 Append-only rule

Do not delete or silently rewrite old activity records. Corrections are new entries with a link to the original record. Keep the newest entry at the end of the file. Mirror each meaningful entry into the Notion working-history page.

## 5. Change workflow

1. Define the expected result and acceptance criteria.
2. Inspect the exact target files and current branch.
3. Record the planned change if consequential.
4. Make the smallest coherent change on the correct isolated branch.
5. Review the diff for scope, accidental edits, secrets, unsupported claims and regressions.
6. Run relevant static checks and tests.
7. Record the result, including skipped or unavailable checks.
8. Commit with a clear message. Link the commit in both logs.
9. If a PR is appropriate, document base/head, changed files, evidence and unresolved risks.
10. Do not merge or deploy unless explicitly authorized.

## 6. Design workflow and acceptance gates

Each design concept needs:
- a distinct design passport before implementation;
- rationale tied to the audience and content;
- layout/composition, typography, palette, image direction and motion rules;
- mobile-first implementation and desktop adaptation;
- static code review;
- actual browser QA on mobile and desktop;
- accessibility review within a declared scope;
- user review and explicit acceptance.

A concept remains **not accepted** until the user accepts the actual rendered result. A successful commit, build or Pages workflow is not design acceptance.

Only one concept may be active at a time. M4 must be accepted before M5 begins.

## 7. Testing and evidence labels

Use these labels consistently:
- **Static check:** source-level or syntax check; does not prove browser behavior.
- **Automated test:** a named automated test actually executed.
- **CI:** a named GitHub Actions run and its actual conclusion.
- **Browser QA:** actual rendered page inspected in a browser, with viewport/device recorded.
- **Accessibility QA:** manual/automated checks with scope and tools recorded.
- **User acceptance:** explicit feedback from the project owner.

Never describe one category as another. For example, deployment success is not proof of responsive rendering.

## 8. Branch and deployment rules

The default branch is `main`. The current GitHub Pages workflow is triggered from `main` but checks out `design/m3-art-space` as its website source. Therefore the deployed site is not built from the default branch's site files.

Before any deployment:
- inspect `.github/workflows/pages.yml`;
- identify the exact source ref and artifact path;
- identify the exact commit SHA;
- inspect the run after it starts;
- verify completed/success and the public URL;
- record what remains unverified visually.

Do not merge the design branches into `main` wholesale. Do not change the workflow or production deployment path as a side effect of documentation work.

## 9. Content, images and privacy

- Use only psychologist-confirmed facts.
- Keep Russian and German content aligned without inventing equivalent services or promises.
- Do not add credentials, testimonials, fees, dates, locations or clinical claims without source confirmation.
- Treat reference images as visual references only. Reuse as site assets only after explicit permission.
- Plan future contact handling to send messages to email without persistent site-side storage; review privacy, consent and security before implementation.

## 10. Notion synchronization

After every meaningful project action:
1. append a matching entry to `docs/ACTIVITY_LOG.md`;
2. append the matching record to the existing Notion working-history page;
3. update the main Notion project page only when the durable project summary, status or next step changes;
4. include GitHub links and exact evidence;
5. verify both writes before claiming synchronization.

Do not create a new Notion database or schema without asking.

## 11. Session close

The closing record must include:
- current state and active branch;
- files changed;
- commits and PRs;
- checks and CI;
- deploy state;
- mobile/desktop browser QA state;
- acceptance state;
- Notion synchronization;
- next action and blockers.


## 12. Image and reference recovery gate

Image tasks have an additional mandatory preflight; this is not optional and does not replace the general change workflow.

- Recover the exact selection and numbering from the current conversation, Notion working history and GitHub Activity Log. Do not ask the owner to repeat information already present in those sources.
- Before any code edit, create an asset manifest with exact selection number, role/order, original source, author, license/permission, dimensions, destination path and verification state.
- Never replace an exact selected photograph with a similar image. Never treat a screenshot as an approved site asset without explicit permission.
- Prefer original source files and local, self-hosted assets when permitted. Record any transformation from original to optimized derivative and retain source attribution.
- Validate each file's actual bytes/signature, decodability and dimensions after transfer. Validate all gallery mappings and order in source.
- Inspect the final Pages artifact for the expected assets and verify the actual workflow run. Then perform browser image-load/network and visual checks on mobile and desktop where available.
- Report separate evidence for source, binary asset, artifact, browser rendering and user acceptance. A successful upload or deployment is not proof that the photographs display correctly.
- If an approach fails, stop repeating it. Record the failure, identify the technical boundary, and switch to a verified supported path.
- Never claim completion or send “working” status messages before evidence exists. If the owner explicitly asks for silence until completion, do not send progress narration.
