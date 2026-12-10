import type { APIRoute } from 'astro';
import { DEMO_MODE, SITE_URL } from '../config';

/**
 * robots.txt
 * DEMO_MODE = true  -> "Disallow: /" (demo stays out of search engines)
 * Production: set DEMO_MODE = false in src/config.ts -> everything allowed, sitemap announced.
 */
export const GET: APIRoute = () => {
  const body = DEMO_MODE
    ? ['# Demo version – not for indexing.', '# Production: set DEMO_MODE = false in src/config.ts', 'User-agent: *', 'Disallow: /', ''].join('\n')
    : ['User-agent: *', 'Allow: /', '', `Sitemap: ${new URL('/sitemap-index.xml', SITE_URL).href}`, ''].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
