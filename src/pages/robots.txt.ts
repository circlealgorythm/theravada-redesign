import type { APIRoute } from 'astro';
import { toAbsoluteUrl } from '../lib/seo';

export const GET: APIRoute = ({ site }) => {
  const sitemapUrl = toAbsoluteUrl('/sitemap.xml', site);

  const lines = [
    'User-agent: *',
    'Allow: /',
    '',
    '# Russian & international search engines + explicit AI citation crawlers',
    'User-agent: Yandex',
    'Allow: /',
    '',
    'User-agent: Google-Extended',
    'Allow: /',
    '',
    'User-agent: GPTBot',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    'User-agent: Applebot-Extended',
    'Allow: /',
    '',
    `Sitemap: ${sitemapUrl}`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
