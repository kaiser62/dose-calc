/**
 * A minimal Cloudflare Worker that returns a JSON health response.
 */
export default {
  async fetch(request, env, ctx) {
    const data = {
      status: 'ok',
      message: 'Health check for worker backend.',
      timestamp: new Date().toISOString(),
    };

    return new Response(JSON.stringify(data, null, 2), {
      headers: {
        'Content-Type': 'application/json;charset=UTF-8',
      },
    });
  },
};
