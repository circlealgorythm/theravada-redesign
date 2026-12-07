import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { toAbsoluteUrl } from '../lib/seo';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const GET: APIRoute = async ({ site }) => {
  const [suttas, articles] = await Promise.all([
    getCollection('suttas'),
    getCollection('articles'),
  ]);

  const staticPaths = ['/', '/canon', '/history', '/start', '/about', '/gallery'];
  const suttaPaths = [...suttas]
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((entry) => `/canon/${entry.id}`);
  const articlePaths = [...articles]
    .filter((entry) => entry.id !== 's-chego-nachat')
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => `/articles/${entry.id}`);

  const allPaths = [...staticPaths, ...suttaPaths, ...articlePaths];

  const urlsXml = allPaths
    .map((path) => {
      const loc = escapeXml(toAbsoluteUrl(path, site));
      const priority = path === '/' ? '1.0' : path === '/canon' || path === '/start' ? '0.9' : '0.8';
      return `  <url>\n    <loc>${loc}</loc>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
