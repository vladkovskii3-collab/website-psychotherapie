import { json } from "./_auth.js";

export async function onRequestGet({ env }) {
  // Temporary diagnostics for the isolated Preview branch only.
  if (env.CF_PAGES_BRANCH !== "feature/admin-cms-cloudflare") {
    return json({ error: "not_found" }, 404);
  }

  const names = Object.getOwnPropertyNames(env);
  const adminNames = names
    .filter((name) => name.toLowerCase().includes("admin"))
    .map((name) => ({
      name: JSON.stringify(name),
      exact: name === "ADMIN_PASSWORD",
      trimmedExact: name.trim() === "ADMIN_PASSWORD",
    }));

  return json({
    branch: env.CF_PAGES_BRANCH ?? null,
    hasDB: Boolean(env.DB),
    hasAdminPassword: typeof env.ADMIN_PASSWORD === "string" && env.ADMIN_PASSWORD.length > 0,
    adminNames,
  });
}
