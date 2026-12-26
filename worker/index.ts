import { onRequest as handleContactRequest } from '../functions/api/contact.ts';

interface AssetsBinding {
  fetch: (request: Request) => Promise<Response>;
}

interface WorkerEnv {
  RESEND_API_KEY?: string;
  RESEND_FROM?: string;
  CONTACT_TO_EMAIL?: string;
  ASSETS?: AssetsBinding;
}

const ROBOTS_TXT = `User-agent: *
Allow: /
Sitemap: https://rkinfraventures.in/sitemap.xml
`;

const SITEMAP_XML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://rkinfraventures.in/</loc>
    <lastmod>2026-12-25</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;

function notFoundJson(): Response {
  return new Response(JSON.stringify({ ok: false, error: 'Not found' }), {
    status: 404,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

function textOrXmlResponse(body: string, contentType: string, method: string): Response {
  return new Response(method === 'HEAD' ? null : body, {
    status: 200,
    headers: {
      'Content-Type': contentType,
      'Cache-Control': 'public, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);

    if (
      url.pathname === '/robots.txt' &&
      (request.method === 'GET' || request.method === 'HEAD')
    ) {
      return textOrXmlResponse(ROBOTS_TXT, 'text/plain; charset=utf-8', request.method);
    }

    if (
      url.pathname === '/sitemap.xml' &&
      (request.method === 'GET' || request.method === 'HEAD')
    ) {
      return textOrXmlResponse(SITEMAP_XML, 'application/xml; charset=utf-8', request.method);
    }

    if (url.pathname === '/api/contact' || url.pathname === '/api/contact/') {
      return handleContactRequest({ request, env });
    }

    if (url.pathname.startsWith('/api/')) {
      return notFoundJson();
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not found', { status: 404 });
  },
};
