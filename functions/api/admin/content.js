const encoder = new TextEncoder();
let jwksCache;
let jwksExpiresAt = 0;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

function decodeBase64Url(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - normalized.length % 4) % 4);
  return Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
}

function decodeJwt(token) {
  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("Malformed Access token");
  return {
    header: JSON.parse(new TextDecoder().decode(decodeBase64Url(parts[0]))),
    claims: JSON.parse(new TextDecoder().decode(decodeBase64Url(parts[1]))),
    signingInput: encoder.encode(parts.slice(0, 2).join(".")),
    signature: decodeBase64Url(parts[2]),
  };
}

async function getJwks(teamDomain) {
  if (jwksCache && Date.now() < jwksExpiresAt) return jwksCache;
  const response = await fetch(`https://${teamDomain}/cdn-cgi/access/certs`);
  if (!response.ok) throw new Error("Unable to load Access signing keys");
  jwksCache = await response.json();
  jwksExpiresAt = Date.now() + 5 * 60 * 1000;
  return jwksCache;
}

async function verifyAccess(request, env) {
  const token = request.headers.get("cf-access-jwt-assertion");
  if (!token || !env.ACCESS_TEAM_DOMAIN || !env.ACCESS_AUD || !env.ADMIN_EMAILS) return null;
  const { header, claims, signingInput, signature } = decodeJwt(token);
  if (header.alg !== "RS256" || !header.kid) return null;
  const issuer = `https://${env.ACCESS_TEAM_DOMAIN}`;
  const now = Math.floor(Date.now() / 1000);
  if (claims.iss !== issuer || !claims.exp || claims.exp <= now) return null;
  if (!Array.isArray(claims.aud) || !claims.aud.includes(env.ACCESS_AUD)) return null;
  if (claims.nbf && claims.nbf > now) return null;
  const jwks = await getJwks(env.ACCESS_TEAM_DOMAIN);
  const jwk = jwks.keys?.find((key) => key.kid === header.kid && key.kty === "RSA");
  if (!jwk) return null;
  const key = await crypto.subtle.importKey(
    "jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"],
  );
  if (!await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, signature, signingInput)) return null;
  const email = String(claims.email || "").toLowerCase();
  const allowed = env.ADMIN_EMAILS.split(",").map((v) => v.trim().toLowerCase()).filter(Boolean);
  return email && allowed.includes(email) ? email : null;
}

export async function onRequestPut({ request, env }) {
  try {
    if (!env.DB) return json({ error: "database_not_configured" }, 503);
    const email = await verifyAccess(request, env).catch(() => null);
    if (!email) return json({ error: "unauthorized" }, 401);

    const length = Number(request.headers.get("content-length") || 0);
    if (length > 100_000) return json({ error: "payload_too_large" }, 413);

    let payload;
    try { payload = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
    if (!payload || !payload.content || typeof payload.content !== "object" || Array.isArray(payload.content)) {
      return json({ error: "invalid_content" }, 400);
    }
    if (!Number.isSafeInteger(payload.expectedRevision) || payload.expectedRevision < 0) {
      return json({ error: "invalid_revision" }, 400);
    }

    const serialized = JSON.stringify(payload.content);
    if (serialized.length > 100_000) return json({ error: "content_too_large" }, 413);

    const current = await env.DB.prepare(
      "SELECT revision FROM site_content WHERE id = 'main'",
    ).first();
    const currentRevision = current?.revision || 0;
    if (currentRevision !== payload.expectedRevision) {
      return json({ error: "revision_conflict", currentRevision }, 409);
    }

    const nextRevision = currentRevision + 1;
    const results = await env.DB.batch([
      env.DB.prepare(
        "INSERT INTO site_content (id, content_json, revision, updated_by) VALUES ('main', ?, ?, ?) " +
        "ON CONFLICT(id) DO UPDATE SET content_json=excluded.content_json, revision=excluded.revision, " +
        "updated_by=excluded.updated_by, updated_at=strftime('%Y-%m-%dT%H:%M:%fZ','now') " +
        "WHERE site_content.revision = ?",
      ).bind(serialized, nextRevision, email, currentRevision),
      env.DB.prepare(
        "INSERT INTO content_revisions (revision, content_json, updated_by) " +
        "SELECT revision, content_json, updated_by FROM site_content WHERE id='main' AND revision=? AND changes() > 0",
      ).bind(nextRevision),
    ]);
    if (!results[0]?.meta?.changes) {
      const latest = await env.DB.prepare("SELECT revision FROM site_content WHERE id='main'").first();
      return json({ error: "revision_conflict", currentRevision: latest?.revision || 0 }, 409);
    }
    return json({ ok: true, revision: nextRevision });
  } catch {
    return json({ error: "internal_error" }, 500);
  }
}
