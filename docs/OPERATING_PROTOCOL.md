# Project operating protocol

Version: 1.1  
Established: 2026-12-25 · Updated: 2026-12-28  
Timezone for activity records: Europe/Berlin  
Applies to: all agents, tools, branches and work sessions in this repository.

## Version history

- **1.0 — 2026-12-25:** initial repository operating protocol.
- **1.1 — 2026-12-28:** corrected the active Pages source branch; removed the obsolete global M4-only work gate; clarified the separate nine-page A-series; defined explicit image authorization; made documentation drift correction and same-task version updates mandatory.

## 1. Purpose

Prevent context loss, undocumented work, branch confusion, unverified claims, stale instructions and repeated mistakes. This protocol is mandatory.

## 2. Sources of truth

| Subject | Primary record | Required mirror |
| --- | --- | --- |
| Goals, audience, psychologist's confirmed facts, client feedback and approvals | Notion main project page | `docs/PROJECT_CONTEXT.md` |
| Technical implementation and code | Current GitHub source branch | Notion working history with commit links |
| Design rationale and accepted/rejected direction | `docs/DECISIONS.md` | Notion working history |
| Chronology of work | `docs/ACTIVITY_LOG.md` | Notion working history |
| Current branch/deployment architecture | `docs/PROJECT_CONTEXT.md` and actual workflow source | Notion working history |
| Current instructions for agents | `AGENTS.md` and this protocol | Notion project working history when changed |

GitHub is the technical source of truth. Notion is the shared project memory and decision history. Neither replaces the other. When a document snapshot conflicts with observable code/workflow, current explicit user instructions or newer dated decisions, resolve and document the conflict rather than repeating stale guidance.

## 3. Session start

Before doing anything that changes project state:

1. Read `AGENTS.md` and this document.
2. Read project context, latest activity entries and relevant decisions.
3. Fetch both Notion project pages and the most recent working-history entries.
4. Load the relevant enabled Notion Skills and read their full instructions.
5. Inspect current GitHub default/target branches, commit heads, file state, PRs and Actions runs.
6. State the task, scope, assumptions and checks that will be used when user-facing communication is appropriate.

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
- user-reported visual feedback and follow-up corrections;
- documentation corrections and version changes.

Tiny reads within one bounded inspection can share one inspection entry. Unrelated changes must have separate entries.

### 4.2 Required entry fields

Each action record must contain:

| Field | Requirement |
| --- | --- |
| ID | Unique action ID, e.g. `PSY-2026-12-28-001` |
| Date/time | ISO 8601 with explicit Europe/Berlin offset |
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

Do not delete or silently rewrite old activity records. Corrections are new entries with a link to the original record. Keep the newest entry at the end of the file. Mirror each meaningful entry into the existing Notion working-history page.

## 5. Change workflow

1. Define the expected result and acceptance criteria.
2. Inspect the exact target files and current branch.
3. Record the planned change if consequential.
4. Make the smallest coherent change on the correct isolated branch.
5. Review the exact diff for scope, accidental edits, secrets, unsupported claims and regressions.
6. Run relevant static checks and tests.
7. Record the result, including skipped or unavailable checks.
8. Commit with a clear message. Link the commit in both logs.
9. If a PR is appropriate, document base/head, changed files, evidence and unresolved risks.
10. Do not merge or deploy unless explicitly authorized.

## 6. Design workflow and acceptance gates

Each design concept needs:

- a distinct design passport or brief before implementation;
- rationale tied to the audience and confirmed content;
- layout/composition, typography, palette, image direction and motion rules;
- mobile-first implementation and desktop adaptation;
- static source review;
- actual browser QA on mobile and desktop where available;
- accessibility review within a declared scope;
- owner review and explicit acceptance.

A concept remains **not accepted** until the owner accepts the actual rendered result. A successful commit, build or Pages workflow is not design acceptance.

Acceptance is tracked per concept. There is no global rule that blocks all other concepts because one historical concept (including M4) remains unaccepted. Follow the owner's current explicit priority and do not start unrelated concepts on your own.

## 7. Testing and evidence labels

Use these labels consistently:

- **Static check:** source-level or syntax check; does not prove browser behavior.
- **Automated test:** a named automated test actually executed.
- **CI:** a named GitHub Actions run and its actual conclusion.
- **Artifact check:** the actual built Pages artifact was downloaded/inspected.
- **Browser QA:** actual rendered page inspected in a browser, with viewport/device recorded.
- **Accessibility QA:** manual/automated checks with scope and tools recorded.
- **User acceptance:** explicit feedback from the project owner.

Never describe one category as another. Deployment success is not proof of responsive rendering, and user screenshots do not prove checks that the agent did not independently perform.

## 8. Branch and deployment rules

Verified current architecture (2026-12-28):

- Default branch: `main`.
- Website source branch: `design/12-sites-gallery`.
- The Pages workflow is triggered from `main`, checks out `design/12-sites-gallery`, and uploads its `public/` directory.
- The active A-series source files are `public/sites/b1-a/index.html` through `public/sites/b1-e/index.html`, plus `public/sites/b1-i/index.html`, `public/sites/b1-j/index.html`, `public/sites/b1-k/index.html` and `public/sites/b1-l/index.html`.
- The A-series overview is `public/sites/a-series/index.html`; its current nine entries are A1–A5 and A8–A11. A6/A7 were removed.
- The root `public/index.html` remains the main multi-direction catalogue. Do not confuse it with the separate A-series overview.

Always re-read `.github/workflows/pages.yml` before relying on this snapshot or triggering a deployment. Never assume that a commit to `main` changes the website or that a design-branch commit has been published.

Before any deployment:

1. inspect the exact workflow checkout ref and artifact path;
2. identify the source commit SHA and target URL;
3. inspect the actual Actions run after it starts;
4. verify completed/success and the public URL;
5. record what remains unverified visually.

Do not merge design branches wholesale into `main`. Do not change the workflow, deployment source or production path as a side effect of unrelated work.

Repository-wide documentation is maintained on `docs/project-operating-system` through Draft PR #6. Documentation-only updates should be added to that existing branch/PR. Do not merge PR #6 or alter `main` without explicit authorization.

## 9. Content, images and privacy

- Use only facts and copy confirmed by the psychologist.
- Keep Russian and German content aligned without inventing equivalent services or promises.
- Do not add credentials, testimonials, fees, dates, locations or clinical claims without source confirmation.
- User-supplied photographs/screenshots are references until the owner explicitly selects/authorizes a particular original for a particular site placement. A direct instruction to use a specified image in a specified site location is explicit authorization for that use.
- Recover exact photo selections from project history; do not substitute a visually similar image for an exact selected image.
- Before image edits, record source, author, license/permission, original dimensions, destination and mapping. Preserve original bytes where appropriate and document derivatives.
- Validate file signatures/decodability, dimensions, references, gallery order and credits. Separate source checks, artifact checks, browser rendering and owner acceptance.
- Treat future contact-form messages as sensitive personal data. Do not store inquiries persistently on the site unless separately approved and legally assessed.
- Never commit secrets, credentials, personal client messages or unnecessary personal data.

## 10. Notion synchronization

After every meaningful project action:

1. append a matching entry to `docs/ACTIVITY_LOG.md`;
2. append the matching record to the existing Notion working-history page;
3. update the main Notion project page when the durable project summary, status or next step changes;
4. include GitHub links and exact evidence;
5. verify both writes before claiming synchronization.

Do not create a new Notion database or schema without asking. Use the existing project pages and structures.

## 11. Documentation consistency and versioning

- Documentation is part of the implementation, not optional cleanup.
- If the current code, workflow, approved user decisions or project scope contradict README, AGENTS, PROJECT_CONTEXT, OPERATING_PROTOCOL, Notion summary or another active guide, the agent must correct the affected canonical document in the same task. Do not ask the owner to repeat this requirement.
- Before editing, identify which document is canonical and whether a separate docs branch/PR already exists. Update that existing location; do not create a parallel regulation.
- Bump the version of a normative document whenever its rules or durable architecture description changes. Update the date and add a concise version-history entry. Do not bump versions for ordinary activity-log entries.
- Preserve old activity and decision records. Mark superseded instructions as historical and add a dated correction; do not silently erase why an earlier decision was made.
- After editing, search for obsolete claims and re-read the saved documents. Verify branch names, paths, URLs, versions and cross-links.
- Keep GitHub technical documentation and Notion project history synchronized. Report partial failure honestly.

## 12. Session close

The closing record must include:

- current state and active branch;
- files changed;
- commits and PRs;
- checks and CI;
- deploy state;
- mobile/desktop browser QA state;
- acceptance state;
- Notion synchronization;
- unresolved issues and the next action.

## 13. Image and reference recovery gate

Image tasks have an additional mandatory preflight; this does not replace the general change workflow.

- Recover the exact selection and numbering from the current conversation, Notion working history and GitHub Activity Log. Do not ask the owner to repeat information already present.
- Before any code edit, create an asset manifest with exact selection number, role/order, original source, author, license/permission, dimensions, destination path and verification state.
- Never replace an exact selected photograph with a similar image. Never treat a screenshot as an approved site asset without explicit permission.
- Prefer original source files and local, self-hosted assets when permitted. Record transformations and preserve source attribution.
- Validate each file's actual bytes/signature, decodability and dimensions after transfer. Validate all gallery mappings and order in source.
- Inspect the final Pages artifact for expected assets and verify the actual workflow run. Then perform browser image-load/network and visual checks on mobile and desktop where available.
- Report separate evidence for source, binary asset, artifact, browser rendering and user acceptance. A successful upload or deployment is not proof that the photographs display correctly.
- If an approach fails, stop repeating it. Record the failure, identify the technical boundary and switch to a verified supported path.
- Never claim completion or send speculative status messages before evidence exists. If the owner explicitly asks for silence until completion, work silently and report only verified results.
