# Psychotherapie CMS — Cloudflare Pages Functions

The CMS backend is part of the existing `website-psychotherapie` Pages project. It is deployed by the existing GitHub → Cloudflare Pages integration. It does not create a second Pages project and does not use either WortKontext Supabase project.

## Layout

- `functions/api/content.js`: public read endpoint, `GET /api/content`.
- `functions/api/admin/content.js`: authenticated write endpoint, `PUT /api/admin/content`.
- D1 binding name: `DB`.
- Cloudflare Access protects only `/api/admin/*`; the public site can read content without login.
- All four finalists consume one shared bilingual content record. There is no site selector in the admin panel.

## Cloudflare setup (one-time)

1. In the existing Pages project `website-psychotherapie`, open **Settings → Functions → D1 database bindings** and add binding `DB` pointing to a new D1 database named `psychotherapie-cms`.
2. Create that D1 database in **Storage & databases → D1** and apply `cloudflare/cms/schema.sql` using the D1 console or Wrangler.
3. Add these Pages Function environment variables for Preview and Production:
   - `ACCESS_TEAM_DOMAIN`: the team domain, e.g. `your-team.cloudflareaccess.com` (no scheme).
   - `ACCESS_AUD`: the Application Audience (AUD) tag of the Access application protecting the admin API.
   - `ADMIN_EMAILS`: exact comma-separated email allowlist; initially only the psychologist's approved email.
4. Create a Cloudflare Access Self-hosted application protecting the exact Pages hostname and path `/api/admin/*`. Use an Allow policy for the psychologist's approved email only. Do not protect `/api/content`.
5. Configure the binding and variables for Preview first. Add Production after preview tests pass.
6. Commit the Pages Functions. The existing GitHub integration should create a Preview deployment for this branch. Test public GET and authenticated PUT before merging.

## API

- `GET /api/content`: returns current content and revision; public read.
- `PUT /api/admin/content`: Cloudflare Access JWT required. Body: `{ "expectedRevision": number, "content": object }`. Stale writes return HTTP 409. Accepted saves create a revision snapshot.

## Security and release gates

- No passwords, API tokens, private keys or D1 IDs belong in Git.
- Writes are denied unless a valid RS256 Cloudflare Access JWT matches issuer, audience, expiry, and explicit email allowlist.
- Keep the Access app restricted to `/api/admin/*`, not the public read endpoint.
- Do not merge or treat the CMS as production-ready until D1, Access, bindings, authenticated save, revision conflict, and browser tests pass.
