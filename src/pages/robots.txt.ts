import type { APIRoute } from 'astro';
import { DEMO_MODE, SITE_URL, withBase } from '../config';

/**
 * robots.txt
 * DEMO_MODE = true  -> "Disallow: /" (draft stays out of search engines and crawlers)
 * Production: set DEMO_MODE = false in src/config.ts -> search and AI answer crawlers allowed, sitemap announced.
 */
export const GET: APIRoute = () => {
  const body = DEMO_MODE
    ? [
        '# Draft preview: indexing disabled until launch.',
        '# Production: set DEMO_MODE = false in src/config.ts',
        'User-agent: *',
        'Disallow: /',
        '',
      ].join('\n')
    : [
        'User-agent: *',
        'Allow: /',
        '',
        'User-agent: Googlebot',
        'Allow: /',
        '',
        'User-agent: OAI-SearchBot',
        'Allow: /',
        '',
        'User-agent: ChatGPT-User',
        'Allow: /',
        '',
        'User-agent: PerplexityBot',
        'Allow: /',
        '',
        'User-agent: ClaudeBot',
        'Allow: /',
        '',
        `Sitemap: ${new URL(withBase('/sitemap-index.xml'), SITE_URL).href}`,
        '',
      ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
