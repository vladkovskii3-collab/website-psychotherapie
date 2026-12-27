export async function onRequest(context) {
  const { request, env } = context;
  const hostname = new URL(request.url).hostname.toLowerCase();

  // Cloudflare Pages preview hostnames are protected by the Pages Access policy.
  // Apply the shared password gate to the production pages.dev hostname itself.
  if (hostname !== "website-psychotherapie.pages.dev") {
    return context.next();
  }

  const username = env.SITE_USER;
  const password = env.SITE_PASSWORD;

  // Fail closed: never serve production files until both secrets are configured.
  if (!username || !password) {
    return new Response("Private site is not configured yet.", {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const authorization = request.headers.get("Authorization");
  const expected = "Basic " + btoa(username + ":" + password);

  if (authorization !== expected) {
    return new Response("Authentication required.", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="Private concept review", charset="UTF-8"',
        "Cache-Control": "no-store",
        "Pragma": "no-cache",
      },
    });
  }

  return context.next();
}
