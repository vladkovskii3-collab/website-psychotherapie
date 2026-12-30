function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), { status, headers: {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "public, max-age=30, stale-while-revalidate=120", ...headers,
  }});
}
export async function onRequestGet({ env }) {
  try {
    if (!env.DB) return json({ error: "database_not_configured" }, 503);
    const row = await env.DB.prepare("SELECT content_json, revision, updated_at FROM site_content WHERE id='main'").first();
    return json(row ? { content: JSON.parse(row.content_json), revision: row.revision, updatedAt: row.updated_at }
      : { content: {}, revision: 0, updatedAt: null });
  } catch { return json({ error: "internal_error" }, 500); }
}
