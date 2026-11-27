export default {
  async fetch(request) {
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': '*'
        }
      });
    }
    const url = new URL(request.url);
    const targetUrl = 'https://supabase.co' + url.pathname.replace(/^\/api/, '') + url.search;
    const cleanHeaders = new Headers();
    for (const h of ['apikey', 'authorization', 'content-type', 'prefer']) {
      if (request.headers.has(h)) cleanHeaders.set(h, request.headers.get(h));
    }
    const resp = await fetch(targetUrl, {
      method: request.method,
      headers: cleanHeaders,
      body: request.method !== 'GET' && request.method !== 'HEAD' ? request.body : null
    });
    const outHeaders = new Headers(resp.headers);
    outHeaders.set('Access-Control-Allow-Origin', '*');
    outHeaders.set('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
    outHeaders.set('Access-Control-Allow-Headers', '*');
    return new Response(resp.body, { status: resp.status, headers: outHeaders });
  }
};
