# Psychotherapie CMS — Cloudflare Pages Functions

The CMS backend lives inside the existing `website-psychotherapie` Pages project and is deployed by its existing GitHub integration. It does not use Cloudflare Zero Trust and does not touch either WortKontext Supabase project.

## Four independent finalist panels

The editor UI is implemented once as a consistent design and copied into each finalist:

- `/sites/f1/admin/`
- `/sites/f2/admin/`
- `/sites/f3/admin/`
- `/sites/f4/admin/`

Each page has the same text-only editor, but edits are stored independently by `site_id` (`f1`, `f2`, `f3`, `f4`). There is no site selector and no shared content record. Each finalist has its own `content-defaults.json` seed file and its own D1 content row after the first save.

## API

- `GET /api/content?site=f1|f2|f3|f4`: public read of that finalist's bilingual content.
- `POST /api/admin/login`: password login; creates an 8-hour opaque server-side session.
- `GET /api/admin/session`: checks the current session.
- `POST /api/admin/logout`: revokes the current session.
- `PUT /api/admin/content?site=f1|f2|f3|f4`: authenticated save with optimistic revision checking.

## Security model

- No Zero Trust subscription or billing authorization is required.
- Set a strong unique password (at least 16 characters) as a Cloudflare Pages **secret** named `ADMIN_PASSWORD`. Never commit the password to Git.
- Sessions use random 256-bit tokens; only SHA-256 token hashes are stored in D1. Cookies are HttpOnly, Secure, SameSite=Strict, Path=/, and expire after 8 hours.
- Mutating requests require an exact same-origin Origin header.
- Failed logins are limited to five per IP hash per rolling 15-minute window.
- Passwords and session tokens are never returned by the API.

## D1

Binding name: `DB`, database: `psychotherapie-cms`.

Apply migrations in order to the existing D1 database:

1. `cloudflare/cms/migrations/0002-admin-auth.sql`
2. `cloudflare/cms/migrations/0003-independent-finalist-content.sql`

Migration 0003 creates independent finalist content and revision tables. The earlier `site_content` tables are retained but are no longer used by the finalist editor.

## Preview-first setup

1. Keep the existing Pages binding `DB`.
2. Apply migrations 0002 and 0003 in D1 Console.
3. Add secret `ADMIN_PASSWORD` for **Preview** only. Use a unique password of at least 16 characters.
4. Wait for the GitHub Preview deployment from `feature/admin-cms-cloudflare`.
5. Test each of the four admin URLs: unauthenticated access, login, independent text edits, reload, logout, and revision conflict handling.
6. Only after Preview QA, configure the Production secret and deploy the selected finalist.

## Scope / limitations

The text-only editor and independent per-finalist content model are implemented in source. The D1 migrations, Pages secret, deployment, browser authentication, save/reload and mobile QA are not yet confirmed. Do not hand over the panel or describe it as production-ready until these checks pass.
