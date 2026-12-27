export async function onRequest(context) {
  const { request, env } = context;
  const username = env.SITE_USER;
  const password = env.SITE_PASSWORD;

  // Fail closed on every hostname, including deployment-specific URLs.
  // Preview deployments also require SITE_PASSWORD; without it they return 503.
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
