# Psychotherapie CMS API (Cloudflare)

This is the isolated backend for the psychologist website. It does not use either WortKontext Supabase project.

## Architecture

- Cloudflare Worker: public read API and authenticated write API.
- Cloudflare D1: current bilingual content plus append-only revision history.
- Cloudflare Access: authenticates the administrator before the Worker accepts writes. The Worker independently verifies the signed Access JWT, issuer, audience, expiry and allowlisted email.
- The same content record is consumed by F1, F2, F3 and F4. No site selector exists in the admin workflow.

## Required Cloudflare resources

1. Create a D1 database named `psychotherapie-cms`.
2. Apply `schema.sql` to that database.
3. Create a Worker using this directory and bind the D1 database as `DB`.
4. Create a Cloudflare Access application for the Worker hostname. Restrict it to the psychologist's explicitly approved email identity. Configure Access so protected API requests receive `cf-access-jwt-assertion`.
5. Set `ACCESS_TEAM_DOMAIN`, `ACCESS_AUD`, and `ADMIN_EMAILS` to the real values in the Cloudflare dashboard. Never commit credentials or tokens.
6. Set `ALLOWED_ORIGINS` to the exact production origins only. Add preview origins only when required for testing.

## API

- `GET /health`: service health.
- `GET /api/content`: current published content and revision.
- `PUT /api/content`: authenticated update. Requires `{ "expectedRevision": number, "content": object }`; stale edits receive HTTP 409. A revision snapshot is recorded for every accepted save.

## Important deployment gate

This backend is not ready for production until a real Cloudflare account has been connected, Access is configured, D1 is created, secrets/settings are supplied through Cloudflare, and security/CORS tests pass. Do not put passwords, API tokens, or private keys in this repository. Do not embed an admin password in website JavaScript.

The website UI integration is intentionally a separate step after the Cloudflare hostname and Access flow are confirmed. This avoids shipping a panel that appears to work but cannot securely authenticate or save.
