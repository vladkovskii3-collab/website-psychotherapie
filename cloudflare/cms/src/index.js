const encoder = new TextEncoder();

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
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

let jwksCache;
let jwksExpiresAt = 0;

async function getJwks(teamDomain) {
  if (jwksCache && Date.now() < jwksExpiresAt) return jwksCache;
  const response = await fetch(`https://${teamDomain}/cdn-cgi/access/certs`, {
    headers: { accept: "application/json" },
    cf: { cacheTtl: 300, cacheEverything: true },
  });
  if (!response.ok) throw new Error("Unable to load Access signing keys");
  jwksCache = await response.json();
  jwksExpiresAt = Date.now() + 5 * 60 * 1000;
  return jwksCache;
}

async function verifyAccess(request, env) {
  const token = request.headers.get("cf-access-jwt-assertion");
  if (!token) return null;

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

  const publicKey = await crypto.subtle.importKey(
    "jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"],
  );
  const valid = await crypto.subtle.verify(
    "RSASSA-PKCS1-v1_5", publicKey, signature, signingInput,
  );
  if (!valid) return null;

  const email = String(claims.email || "").toLowerCase();
  const allowed = (env.ADMIN_EMAILS || "").split(",").map((v) => v.trim().toLowerCase()).filter(Boolean);
  if (!email || !allowed.includes(email)) return null;
  return email;
}

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin");
  const allowed = (env.ALLOWED_ORIGINS || "").split(",").map((v) => v.trim()).filter(Boolean);
  if (!origin || !allowed.includes(origin)) return {};
  return {
    "access-control-allow-origin": origin,
    "access-control-allow-credentials": "true",
    "access-control-allow-methods": "GET, PUT, OPTIONS",
    "access-control-allow-headers": "Content-Type",
    "vary": "Origin",
  };
}

async function handle(request, env) {
  const url = new URL(request.url);
  const cors = corsHeaders(request, env);
  if (request.method === "OPTIONS") {
    if (!cors["access-control-allow-origin"]) return new Response(null, { status: 403 });
    return new Response(null, { status: 204, headers: cors });
  }

  if (url.pathname === "/health" && request.method === "GET") {
    return json({ ok: true, service: "psychotherapie-cms-api" }, 200, cors);
  }

  if (url.pathname === "/api/content" && request.method === "GET") {
    const row = await env.DB.prepare(
      "SELECT content_json, revision, updated_at FROM site_content WHERE id = 'main'",
    ).first();
    if (!row) return json({ content: {}, revision: 0, updatedAt: null }, 200, cors);
    return json({
      content: JSON.parse(row.content_json),
      revision: row.revision,
      updatedAt: row.updated_at,
    }, 200, { ...cors, "cache-control": "public, max-age=60, stale-while-revalidate=300" });
  }

  if (url.pathname === "/api/content" && request.method === "PUT") {
    const email = await verifyAccess(request, env).catch(() => null);
    if (!email) return json({ error: "unauthorized" }, 401, cors);
    if (!cors["access-control-allow-origin"]) return json({ error: "origin_not_allowed" }, 403);

    const declaredLength = Number(request.headers.get("content-length") || 0);
    if (declaredLength > 100_000) return json({ error: "payload_too_large" }, 413, cors);

    let payload;
    try {
      payload = await request.json();
    } catch {
      return json({ error: "invalid_json" }, 400, cors);
    }
    if (!payload || typeof payload.content !== "object" || Array.isArray(payload.content)) {
      return json({ error: "invalid_content" }, 400, cors);
    }
    const serialized = JSON.stringify(payload.content);
    if (serialized.length > 100_000) return json({ error: "content_too_large" }, 413, cors);

    const current = await env.DB.prepare(
      "SELECT revision FROM site_content WHERE id = 'main'",
    ).first();
    const currentRevision = current?.revision || 0;
    if (payload.expectedRevision !== currentRevision) {
      return json({ error: "revision_conflict", currentRevision }, 409, cors);
    }

    const nextRevision = currentRevision + 1;
    const statements = [
      env.DB.prepare(
        "INSERT INTO content_revisions (content_json, updated_by) VALUES (?, ?) ",
      ).bind(serialized, email),
      env.DB.prepare(
        "INSERT INTO site_content (id, content_json, revision, updated_by) VALUES ('main', ?, ?, ?) " +
        "ON CONFLICT(id) DO UPDATE SET content_json=excluded.content_json, revision=excluded.revision, " +
        "updated_by=excluded.updated_by, updated_at=strftime('%Y-%m-%dT%H:%M:%fZ','now')",
      ).bind(serialized, nextRevision, email),
    ];
    await env.DB.batch(statements);
    return json({ ok: true, revision: nextRevision }, 200, cors);
  }

  return json({ error: "not_found" }, 404, cors);
}

export default {
  async fetch(request, env) {
    try {
      return await handle(request, env);
    } catch {
      return json({ error: "internal_error" }, 500);
    }
  },
};
