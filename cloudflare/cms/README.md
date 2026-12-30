# Psychotherapie CMS — Cloudflare Pages Functions

The CMS backend lives inside the existing `website-psychotherapie` Pages project and is deployed by its existing GitHub integration. It does not use Cloudflare Zero Trust and does not touch either WortKontext Supabase project.

## API

- `GET /api/content`: public read of the shared bilingual content record.
- `POST /api/admin/login`: password login; creates an 8-hour opaque server-side session.
- `GET /api/admin/session`: checks the current session.
- `POST /api/admin/logout`: revokes the current session.
- `PUT /api/admin/content`: authenticated content save with optimistic revision checking.

## Security model

- No Zero Trust subscription or billing authorization is required.
- The admin password is stored only as a Cloudflare Pages secret named `ADMIN_PASSWORD_HASH`. Never commit the password or hash to Git.
- Password hashes use PBKDF2-HMAC-SHA-256 (310,000 iterations, random salt). Generate one locally with Node.js:
  `ADMIN_PASSWORD='a-long-unique-password' node scripts/create-admin-password-hash.mjs`
  Then add the printed value as a **secret** named `ADMIN_PASSWORD_HASH` in Pages Settings → Variables and Secrets for the Preview environment. Do not paste the raw password into GitHub.
- Sessions use random 256-bit tokens; only SHA-256 token hashes are stored in D1. Cookies are HttpOnly, Secure, SameSite=Strict, Path=/, and expire after 8 hours.
- Mutating requests require an exact same-origin Origin header.
- Failed logins are limited to five per IP hash per rolling 15-minute window.
- Passwords and session tokens are never returned by the API.

## D1

Binding name: `DB`, database: `psychotherapie-cms`.

The original `schema.sql` creates content and revision tables. If those tables already exist, apply only `cloudflare/cms/migrations/0002-admin-auth.sql` in the D1 Console to add session and login-attempt tables.

## Preview-first setup

1. Keep the existing D1 binding `DB`.
2. Apply migration `0002-admin-auth.sql` in D1 Console.
3. In the Pages project settings, add secret `ADMIN_PASSWORD_HASH` for **Preview** only. Generate the hash locally; use a unique password of at least 16 characters.
4. Wait for the GitHub Preview deployment from `feature/admin-cms-cloudflare`.
5. Test `GET /api/content`, unauthenticated admin session (must return 401), invalid login (401), valid login, authenticated save, logout and revision conflict.
6. Only after Preview QA, configure the Production secret and deploy the selected finalist.

## Scope / limitations

The backend endpoints are implemented, but the human-facing admin editor and the mapping of every visible DE/RU text on F1–F4 are not yet complete. Do not hand over the panel or describe it as production-ready until the UI, full text inventory, authentication, save/reload and mobile browser tests pass.
