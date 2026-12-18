import type { APIRoute } from 'astro';

const ROUTES = ['/', '/app/', '/how-it-works/', '/feedback/', '/terms/'];

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = ({ site, url }) => {
  const base = site ?? new URL(url.origin);
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = ROUTES.map((path) => {
    const loc = new URL(path, base).toString();
    const priority = path === '/' ? '1.0' : path === '/app/' ? '0.9' : '0.7';
    const changefreq = path === '/terms/' ? 'monthly' : 'weekly';
    return `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  }).join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
