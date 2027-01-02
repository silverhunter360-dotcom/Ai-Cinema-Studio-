export default {
  async fetch(request, env) {
    const password = env.SITE_PASSWORD;

    if (!password) {
      return new Response("Security configuration missing", {
        status: 500
      });
    }

    const authorization = request.headers.get("Authorization");
    const expected = "Basic " + btoa("studio:" + password);

    if (authorization !== expected) {
      return new Response("Password required", {
        status: 401,
        headers: {
          "WWW-Authenticate": 'Basic realm="AI Cinema Studio"',
          "Cache-Control": "no-store"
        }
      });
    }

    return env.ASSETS.fetch(request);
  }
};
