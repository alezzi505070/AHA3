// Runs after the build: writes one HTML file per page, with the page's own
// title, description and full text, so search engines and link previews can read
// it without running the site. Also writes sitemap.xml, robots.txt and 404.html.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const ssr = path.resolve('dist-ssr');
const { ROUTES, NOT_FOUND, SITE_NAME, SITE_URL, render, schemaFor } = await import(
  pathToFileURL(path.join(ssr, 'entry-server.js')).href
);

const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const SEO = /<!--seo-->[\s\S]*<!--\/seo-->/;
const ROOT = '<div id="root"></div>';
if (!SEO.test(template) || !template.includes(ROOT)) throw new Error('index.html lost its markers');

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const head = (route) => {
  const url = SITE_URL + route.path;
  const title = escape(route.title);
  const description = escape(route.description);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="ar_YE">`,
    `<meta property="og:site_name" content="${escape(SITE_NAME)}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${SITE_URL}/og.png">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<script type="application/ld+json">${JSON.stringify(schemaFor(route)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
};

const page = (route, seo) =>
  template
    .replace(SEO, () => seo)
    .replace(ROOT, () => `<div id="root" data-path="${route.path}">${render(route.path)}</div>`);

for (const route of ROUTES) {
  const folder = path.join(dist, route.path);
  await mkdir(folder, { recursive: true });
  await writeFile(path.join(folder, 'index.html'), page(route, head(route)));
}

await writeFile(
  path.join(dist, '404.html'),
  page(NOT_FOUND, `<title>${escape(NOT_FOUND.title)}</title>\n    <meta name="robots" content="noindex">`),
);

const urls = ROUTES.map((route) => `  <url><loc>${SITE_URL}${route.path}</loc></url>`).join('\n');
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

await rm(ssr, { recursive: true });
console.log(`prerendered ${ROUTES.length} pages`);
