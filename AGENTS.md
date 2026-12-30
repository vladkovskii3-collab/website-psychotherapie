# Repository operating rules for AI agents

These rules apply to every agent and every session working in this repository.

Document revision: 1.1 · Updated: 2026-12-28.

## 1. Mandatory context recovery

Before project work:
1. Read this file.
2. Read [docs/README.md](docs/README.md), [docs/OPERATING_PROTOCOL.md](docs/OPERATING_PROTOCOL.md), [docs/PROJECT_CONTEXT.md](docs/PROJECT_CONTEXT.md), and the latest entries in [docs/ACTIVITY_LOG.md](docs/ACTIVITY_LOG.md) and [docs/DECISIONS.md](docs/DECISIONS.md).
3. Read the current project overview and working history in Notion:
   - [Основная страница проекта](https://app.notion.com/p/43f89dc36bd1816092faf84d0faf5f8f)
   - [Рабочая страница с историей разработки](https://app.notion.com/p/44189dc36bd1818e9001dc59b28375a8)
4. Check the actual repository state: default branch, current target branch, latest commit, changed files, relevant source files, open PRs and workflow runs.
5. Load the relevant enabled Notion Skills. Do not claim a Skill was applied unless its full instruction was read. UI/UX Pro Max is explicitly excluded and must not be used.

A handoff message is a starting point, not a substitute for checking current sources.

## 2. Mandatory activity logging — no undocumented project actions

Every distinct project action must be recorded in BOTH:
- GitHub: append an entry to `docs/ACTIVITY_LOG.md`.
- Notion: append the matching entry to the existing working-history page.

This includes research, repository inspection, context recovery, design analysis, decisions, code or content edits, failed attempts, tests, accessibility/SEO checks, commits, PR operations, deployments, browser checks, user feedback and corrections.

For each entry record:
- unique action ID;
- exact date and time in ISO 8601 with `Europe/Berlin` offset;
- action/status (started, completed, blocked, failed, reverted);
- what was done and why;
- affected branches, files, pages or URLs;
- evidence (commit SHA, PR, workflow run, test output, screenshot or user report);
- checks actually performed and their result;
- what was not checked;
- next step / owner.

Do not turn assumptions into results. Record failed and abandoned attempts. Correct an earlier entry with a new dated entry; do not silently rewrite history.

A bounded group of tiny read operations may be recorded as one inspection action, but never combine unrelated changes or omit a meaningful operation. For consequential changes, record the planned action before execution and update its result immediately after completion.

## 3. Two synchronized records

- GitHub is the technical record: source files, branch/commit history, design passports, QA evidence, deployment evidence and technical decisions.
- Notion is the project-history record: goals, client feedback, reasoning, decisions, approvals, progress and links to GitHub evidence.
- Keep both records aligned. Every meaningful GitHub change gets a Notion entry; every project decision or user acceptance/rejection gets a GitHub decision/log entry.
- Never claim documentation is synchronized until both writes have succeeded.

## 4. Branch and deployment safety

The repository's default branch is `main`. The Pages workflow is triggered from `main`, but its current source checkout is `design/12-sites-gallery`; it uploads that branch's `public/` directory. Always re-read `.github/workflows/pages.yml` before relying on this snapshot.

Therefore:
- Never assume that a commit to `main` changes the published website.
- Never assume that a commit to a design branch is published.
- Do not merge design branches wholesale into `main`.
- Do not change the Pages workflow, deployment source, branch protection, or production site without an explicit task and a documented plan.
- Keep each design concept isolated in its own branch.
- Use a separate documentation branch and reviewable PR for repository-wide documentation changes unless the owner explicitly approves a direct change to `main`.
- Before any deploy, inspect the exact workflow checkout ref, artifact source, commit SHA and target URL. Afterward verify the actual Actions run and URL.
- A successful workflow proves deployment completion, not visual quality or user acceptance.

## 5. Design and content requirements

- Work on one concept at a time. M1–M4 and B1–B4 / L1–L4 must be meaningfully different in composition and visual language, not merely recolored.
- The separate A-series currently has nine active pages: A1–A5 and A8–A11; A6/A7 were removed. The current owner-designated A-series focus is A9. Acceptance is per concept; a historical M4 gate does not block explicitly requested work on another concept.
- Prioritize the real mobile result; inspect desktop as a second viewport.
- Separate static code checks, browser rendering checks, accessibility checks and user acceptance. Never conflate them.
- Use only facts and copy confirmed by the psychologist. Do not invent qualifications, services, prices, testimonials, therapy outcomes, launch dates or participation conditions.
- User-supplied photographs and images sent as references are reference-only until the owner explicitly selects/authorizes a particular original for a particular site placement. A direct instruction to use a specified image in a specified site location is explicit authorization for that use; preserve the exact original and record its source/credit.
- Follow the latest owner-approved design brief for each concept. Do not reuse historical M4-specific constraints as global rules for other concepts.

## 6. Quality and privacy

- Use semantic HTML, keyboard access, visible focus, meaningful alt text, responsive layouts and reduced-motion support.
- Treat WCAG 2.2 AA as the baseline audit target; do not claim conformance without sufficient manual and automated evidence.
- Treat future contact-form messages as sensitive personal data. Do not store inquiries persistently on the site unless separately approved and legally assessed.
- Never commit secrets, credentials, personal client messages or unnecessary personal data.
- Before a commit inspect the exact diff and run relevant checks.
- Report precisely what passed, failed, was skipped or could not be tested.

## 7. Completion report

Every work session ends with:
- what changed and why;
- branch and file paths;
- commit SHA / PR URL where applicable;
- test and CI results;
- deployment result (if any);
- browser/device QA status;
- Notion synchronization status;
- unresolved issues and the next concrete action.


## 8. Asset recovery and image continuity gate

For any task involving user-selected photographs, screenshots, archives or image references:

1. Recover the exact prior selection from the current conversation, Notion project history and GitHub activity log before asking the owner to repeat anything. Preserve the original numbering and selection order.
2. Build an explicit asset manifest before editing: selection number, intended role/order, exact source file/page, author, license/permission, original dimensions, destination path and current status. Never substitute a visually similar image for an exact selected image without approval.
3. Treat screenshots as identification evidence, not production assets, unless the owner explicitly authorizes reuse. Prefer verified original files; preserve original bytes when appropriate and optimize only as a documented derivative.
4. Verify each asset independently before wiring it into the page: file signature/decodability, dimensions, nonzero size, exact mapping, license/credit and destination path. A filename or successful upload is not proof that the image is valid.
5. After wiring, check every image reference and the complete gallery order. Inspect the built Pages artifact and confirm it contains the exact expected assets. Then run browser/network and mobile/desktop visual QA where available.
6. Do not claim “fixed” based only on commit, upload or deployment success. Separate source validation, artifact validation, browser rendering and owner acceptance.
7. Do not ask the owner to re-send numbers, images or constraints already recoverable from project sources. If a source cannot be accessed, identify the exact missing source and ask one narrow question only.
8. Keep the owner informed only when a decision or input is needed; do not send speculative progress claims. When asked to stay silent until completion, work silently and report only verified results.


## 9. Documentation consistency and version control

- Treat code, current user decisions and live workflow configuration as evidence. If README, project context, operating rules, Notion summary or activity records contradict current verified work, do not repeat the stale instruction. Record the conflict and update the affected canonical document in the same task.
- Bump the document's own revision when normative instructions change; update its revision date and a short version-history note. Do not confuse repository protocol versions with Notion MCP `instructions_version=0.0.7`.
- Preserve historical activity and decisions as append-only records. Mark superseded guidance as historical; do not silently erase the evidence.
- After a documentation correction, search the edited files for the obsolete claims, re-fetch the saved files, and verify that links, branch names, paths and versions agree.
- Keep the existing two-way GitHub/Notion logging. Do not ask the owner to repeat the rules or create another regulation.
