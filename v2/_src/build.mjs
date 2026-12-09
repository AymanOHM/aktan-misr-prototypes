// Build the v2 demo site: node v2/_src/build.mjs
// Output: v2/<path>/index.html, sitemap.xml, robots.txt, _redirects (old sehely.com URLs).
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { render, SITE, STAGING, BASE } from './lib.mjs';
import { customerLabel as CL } from '../../data/index.mjs';
import { pages as en } from './pages-en.mjs';
import { pages as ar } from './pages-ar.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const all = [...en(), ...ar()];

for (const p of all) {
  const file = p.path.endsWith('.html') ? join(root, p.path) : join(root, p.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, render(p));
}

// Moved pages: a stub at the old path forwards to the new one. GitHub Pages ignores _redirects, so the stub
// (meta refresh + script, query string kept) is what works there; _redirects gives a real 301 on hosts that read it.
const MOVED = [[CL.oldPath.en, CL.path.en, 'en', 'Customer label'], [CL.oldPath.ar, CL.path.ar, 'ar', 'علامة العميل']];
for (const [from, to, lang, label] of MOVED) {
  const file = join(root, from, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  const href = BASE + to;
  writeFileSync(file, `<!doctype html>
<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<title>${label}</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${SITE}${to}">
<meta http-equiv="refresh" content="0; url=${href}">
<script>location.replace(${JSON.stringify(href)} + location.search + location.hash);</script>
</head>
<body><p><a href="${href}">${label}</a></p></body>
</html>
`);
}

const urls = all.filter((p) => !p.path.endsWith('.html') && p.path !== '/privacy/');
writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map((p) => `  <url><loc>${SITE}${p.path}</loc>${Object.keys(p.alternates || {}).length ? `\n    <xhtml:link rel="alternate" hreflang="${p.lang}" href="${SITE}${p.path}"/>${Object.entries(p.alternates).map(([l, h]) => `\n    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${h}"/>`).join('')}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${p.lang === 'en' ? p.path : p.alternates.en}"/>\n  ` : ''}</url>`).join('\n')}
</urlset>
`);

writeFileSync(join(root, 'robots.txt'), STAGING ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);

// 301 map from the old WordPress URLs (Netlify/Cloudflare Pages _redirects format; query-string rules need host support).
writeFileSync(join(root, '_redirects'), `# Old sehely.com WordPress URLs -> new pages (301)
/ page_id=12 /about/ 301
/ page_id=14 /about/ 301
/ page_id=16 /about/ 301
/ page_id=24 /about/ 301
/ page_id=22 /contact/ 301
/ post_type=job /contact/ 301
/ cat=3 /about/ 301
/ post_type=product /products/ 301
/ product=hotel-towels /hotels/ 301
/ product=bath-towel1 /products/bath-towels/ 301
/ product=bath-robe1 /products/bathrobes/ 301
/ product=beach-towels1 /products/beach-towels/ 301
/ product=kitchen-towels1 /products/kitchen-towels/ 301
/ product=pareo /products/pareo/ 301

# Moved pages (Phase 2)
${MOVED.map(([from, to]) => `${from} ${to} 301`).join('\n')}
`);

console.log(`built ${all.length} pages (staging: ${STAGING})`);
