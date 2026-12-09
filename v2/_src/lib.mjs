import { readFileSync, existsSync } from 'node:fs';
import { company, certificates, customerLabel, email, directory } from '../../data/index.mjs';
// Shared layout and helpers for the Aktan Misr static site.
// Pages are plain functions returning { path, lang, title, description, body, ... }.
// Run: node v2/_src/build.mjs  (writes HTML into v2/). v2 is the looks-first demo; www/ stays as it was for comparison.

export const SITE = 'https://www.sehely.com';
export const STAGING = process.env.STAGING !== '0'; // noindex until the relaunch is approved
// Path prefix: v2 is served from GitHub Pages at /aktan-misr-prototypes/v2.
export const BASE = (process.env.BASE ?? '/aktan-misr-prototypes/v2').replace(/\/$/, '');
// v2 reuses the photographs already published with www/ (paths written as ~www/...); its own crops live in v2/img/.
export const WWW = (process.env.WWW_BASE ?? BASE.replace(/\/v2$/, '/www')).replace(/\/$/, '');
const withBase = (html) => html.replace(/\b(href|src|srcset|imagesrcset)="([^"]*)"/g, (m, a, v) => `${a}="${v.replace(/(^|,\s*)\/(?!\/)/g, `$1${BASE}/`).replace(/~www\//g, `${WWW}/`)}"`);

// Stand-in photographs (Unsplash licence, self-hosted). Replace with the mill's own shoot.
export const PHOTOS = {
  'towels-shelf': { w: 1600, h: 2406, by: 'Florencia Simonini', u: 'florenciasimonini' },
  monogram: { w: 1600, h: 1067, by: 'Antonio Araújo', u: 'antonioaaaraujo' },
  'white-stack': { w: 1600, h: 1067, by: 'Mads Leif Hansen', u: 'mads_leif_hansen' },
  bathrobes: { w: 1600, h: 2400, by: 'Grace Anne Fully', u: 'graceannefully' },
  kitchen: { w: 1600, h: 1280, by: 'Hudson Crafted', u: 'hudsoncrafted' },
  'striped-sea': { w: 1600, h: 2400, by: 'Philipp Hubert', u: 'philipphubert' },
  'striped-stack': { w: 1600, h: 2322, by: 'Setyaki', u: 'setyaki' },
  colours: { w: 1600, h: 1021, by: 'Candelarms', u: 'candelarms' },
  'dyed-rolls': { w: 1600, h: 1067, by: 'Lensyfoxography', u: 'lensyfoxography' },
  'loom-threads': { w: 1600, h: 1061, by: 'Bergstrand', u: 'bergstrand' },
  yarn: { w: 1600, h: 2400, by: 'Atmos', u: '___atmos' },
  finishing: { w: 1600, h: 755, by: 'Lalit Kumar', u: 'klalit' },
};

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// A picture in a slot. `brief` names the real shot that replaces the stand-in.
export function pic(page, name, alt, brief, { cls = 'ph', eager = false, pos = '' } = {}) {
  const p = PHOTOS[name];
  if (!p) throw new Error('unknown photo ' + name);
  page.photos.add(name);
  const sizes = cls.includes('bleed') ? '100vw' : '(min-width: 90rem) 660px, (min-width: 60rem) 45vw, 100vw';
  return `<div class="${cls}" data-slot="${esc(name)}" data-alt="${esc(brief)}"><img src="~www/img/${name}-1600.webp" srcset="~www/img/${name}-800.webp 800w, ~www/img/${name}-1600.webp 1600w" sizes="${sizes}" width="${p.w}" height="${p.h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}${pos ? ` style="object-position:${pos}"` : ''}></div>`;
}

// The mill's own photographs (old sehely.com shoot), sized by the photo script into www/img/s/ and reused here.
// v2/img/colors.json holds each photo's size, the widths made and its sampled hue and chroma for the photo-led tint.
const COLORS = JSON.parse(readFileSync(new URL('../img/colors.json', import.meta.url)));
// Where a photo's files are: www's sized photos, or v2's own crops (entries marked v2: true, made by crops.mjs).
const dir = (name) => (COLORS[name].v2 ? '/img/' : '~www/img/s/');
const file = (name) => (COLORS[name].v2 ? new URL(`../img/`, import.meta.url) : new URL(`../../www/img/s/`, import.meta.url));
const srcset = (name, ext) => COLORS[name].widths.map((w, i) => `${dir(name)}${name}-${i ? 1600 : 800}.${ext} ${w}w`).join(', ');
// The swatch behind a photo: a manual `tint` if set, else the sampled dominant cloth colour. "hue chroma lightness".
export function swatch(t) {
  const c = typeof t === 'string' ? (COLORS[t].tint || COLORS[t].cloth) : t;
  return `${c.hue} ${c.chroma} ${c.light}`;
}
export function real(name, alt, { cls = 'ph', eager = false, pos = '', sizes = '(min-width: 90rem) 660px, (min-width: 60rem) 45vw, 100vw', tint = false } = {}) {
  const c = COLORS[name];
  if (!c) throw new Error('unknown photo ' + name);
  for (const w of [800, 1600]) for (const ext of ['avif', 'webp'])
    if (!existsSync(new URL(`${name}-${w}.${ext}`, file(name)))) throw new Error(`missing image file for ${name}-${w}.${ext}`);
  const tintAttr = tint ? ` data-tint="${swatch(typeof tint === 'object' ? tint : name)}"` : '';
  return `<div class="${cls}" data-photo="${esc(name)}"${tintAttr}><picture><source type="image/avif" srcset="${srcset(name, 'avif')}" sizes="${sizes}"><img src="${dir(name)}${name}-1600.webp" srcset="${srcset(name, 'webp')}" sizes="${sizes}" width="${c.w}" height="${c.h}" alt="${esc(alt)}"${eager ? (eager === 'lcp' ? ' fetchpriority="high"' : '') : ' loading="lazy" decoding="async"'}${pos ? ` style="object-position:${pos}"` : ''}></picture></div>`;
}

// Preload the LCP photo (a real photo: [name, sizes]; a stand-in: its name).
function preloadTag(pre) {
  if (Array.isArray(pre)) {
    const [name, sizes] = pre;
    return `<link rel="preload" as="image" type="image/avif" imagesrcset="${srcset(name, 'avif')}" imagesizes="${sizes}" fetchpriority="high">\n`;
  }
  return `<link rel="preload" as="image" type="image/webp" imagesrcset="~www/img/${pre}-800.webp 800w, ~www/img/${pre}-1600.webp 1600w" imagesizes="(min-width: 90rem) 660px, (min-width: 60rem) 45vw, 100vw">\n`;
}

export const fill = (t) => `<span class="fill">${esc(t)}</span>`;

// ---- Facts from site/data (Phase 2). Missing facts (null) keep their dashed placeholder. ----
export const tx = (o, lang) => (o == null ? o : typeof o === 'string' ? o : o[lang]);
export const orFill = (v, label) => (v == null ? fill(label) : v);
export const num = (n) => Number(n).toLocaleString('en-US');
// "a, b and c" / "أ، ب وج"
export function listText(items, lang) {
  if (items.length < 2) return items.join('');
  const head = items.slice(0, -1).join(lang === 'ar' ? '، ' : ', ');
  return lang === 'ar' ? `${head} و${items.at(-1)}` : `${head} and ${items.at(-1)}`;
}
export const sentence = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export const cm = ([w, h], lang) => `${w}×${h} ${lang === 'ar' ? 'سم' : 'cm'}`;
export const sizeList = (sizes, lang) => `${sizes.map(([w, h]) => `${w}×${h}`).join(lang === 'ar' ? '، ' : ', ')} ${lang === 'ar' ? 'سم' : 'cm'}`;
// One reference line from the deck: "50×100 cm, 500 g/m², 250 g a piece".
export const refLine = (r, lang) => (lang === 'ar'
  ? `${cm(r.size, lang)}، ${r.gsm} جم/م²، ${r.grams} جم للقطعة`
  : `${cm(r.size, lang)}, ${r.gsm} g/m², ${r.grams} g a piece`);
export const published = certificates.filter((c) => c.publish);
export const certText = (lang) => listText(published.map((c) => c.name[lang]), lang);
// schema.org credentials for the Organization (hasCredential), one per published certificate.
export const credentialsLd = () => published.map((c) => ({ '@type': 'EducationalOccupationalCredential', name: c.name.en, credentialCategory: 'certificate' }));
export const mailto = (e) => `<a href="mailto:${e}" dir="ltr">${e}</a>`;
export const CL = customerLabel;

const NAV = {
  en: [
    ['/customer-label/', 'Customer label'], ['/products/', 'Products'], ['/hotels/', 'Hotels'],
    ['/manufacturing/', 'Manufacturing'], ['/quality/', 'Quality'], ['/about/', 'About'],
  ],
  ar: [
    ['/ar/customer-label/', 'علامة العميل'], ['/ar/#products', 'المنتجات'], ['/ar/#mill', 'المصنع'],
  ],
};

const T = {
  en: { skip: 'Skip to content', menu: 'Menu', quote: 'Request a quote', quoteShort: 'Quote', home: 'Aktan Misr Textile and Dyeing, home', sub: 'Textile &amp; Dyeing, previously Sehely',
    statement: 'Write to export sales about <a href="/quote/">your next order</a>.',
    photos: 'Stand-in photographs', photoNote: 'to be replaced by photographs of the mill', unsplash: 'on Unsplash' },
  ar: { skip: 'انتقل إلى المحتوى', menu: 'القائمة', quote: 'اطلب عرض سعر', quoteShort: 'عرض سعر', home: `${company.name.short.ar} للنسيج والصباغة، الصفحة الرئيسية`, sub: 'للنسيج والصباغة ش.م.م | سهيلي للنسيج سابقاً',
    statement: 'راسل قسم التصدير بشأن <a href="/ar/quote/">طلبيتك القادمة</a>.',
    photos: 'صور مؤقتة', photoNote: 'تُستبدل بصور المصنع', unsplash: 'على Unsplash' },
};

function header(page) {
  const t = T[page.lang];
  const navItems = NAV[page.lang].map(([href, label]) => `<a href="${href}"${page.nav === href ? ' aria-current="page"' : ''}>${label}</a>`).join('\n      ');
  const alt = page.alternates || {};
  const langs = page.lang === 'en'
    ? `<span class="langs"><a aria-current="true" href="${page.path}">EN</a><a lang="ar" hreflang="ar" href="${alt.ar || '/ar/'}">عربي</a></span>`
    : `<span class="langs"><a lang="en" hreflang="en" href="${alt.en || '/'}">EN</a><a aria-current="true" href="${page.path}">عربي</a></span>`;
  const homeHref = page.lang === 'ar' ? '/ar/' : '/';
  const quoteHref = page.lang === 'ar' ? '/ar/quote/' : '/quote/';
  return `<a class="skip" href="#main">${t.skip}</a>
<header class="bar">
  <div class="container">
    <a class="wordmark" href="${homeHref}" aria-label="${t.home}">
      <img src="/assets/mark.png" width="140" height="128" alt="">
      <span class="wordmark-name"><b class="wordmark-text">${company.name.wordmark[page.lang]}</b><span>${t.sub}</span></span>
    </a>
    ${page.path === homeHref ? `<a class="btn btn--solid bar__quote" href="${quoteHref}" aria-label="${t.quote}">${t.quoteShort}</a>\n    ` : ''}<button class="menu-toggle" type="button" data-menu-toggle aria-controls="site-nav" aria-expanded="false">${t.menu}</button>
    <nav id="site-nav" aria-label="${page.lang === 'ar' ? 'الرئيسية' : 'Main'}">
      ${navItems}
      ${langs}
      <a class="btn btn--solid" href="${quoteHref}"${page.nav === quoteHref ? ' aria-current="page"' : ''}>${t.quote}</a>
    </nav>
  </div>
</header>`;
}

// A footer fold: on phones a button opens two link groups; on wider screens, or without script, the wrappers
// disappear (display: contents) and the groups sit in the footer grid as before. Pairs keep the column order.
const foldOpen = (id, label) => `<div class="foot__fold"><button class="foot__toggle" type="button" data-fold aria-expanded="false" aria-controls="foot-${id}">${label}</button><div class="foot__panel" id="foot-${id}">`;

function footer(page) {
  const t = T[page.lang];
  const credits = [...page.photos].map((n) => { const p = PHOTOS[n]; return `<a href="https://unsplash.com/@${p.u}">${esc(p.by)}</a>`; }).join(', ');
  const en = page.lang === 'en';
  return `<footer class="foot">
  <div class="container">
    <p class="foot__statement">${t.statement}</p>
    <div class="foot__grid">
      <div>
        <p><b>${esc(company.name.legal[page.lang])}</b><br>${esc(company.formerLine[page.lang])}</p>
        <address>${esc(company.address[page.lang])}<br>${mailto(email)}<br>${orFill(directory[0].whatsapp, en ? 'WhatsApp number' : 'رقم واتساب')}</address>
      </div>
      ${en ? `${foldOpen('buyers', 'Buyers and the mill')}<div><h2>Buyers</h2><ul><li><a href="/customer-label/">Customer label</a></li><li><a href="/hotels/">Hotels</a></li><li><a href="/distributors/">Distributors</a></li></ul></div>
      <div><h2>The mill</h2><ul><li><a href="/manufacturing/">Manufacturing</a></li><li><a href="/quality/">Quality</a></li><li><a href="/about/">About</a></li></ul></div></div></div>
      ${foldOpen('range', 'Range and company')}<div><h2>Range</h2><ul><li><a href="/products/">Products</a></li><li><a href="/products/ponchos/">Ponchos</a></li><li><a href="/products/ihram/">Ihram</a></li><li><a href="/catalogue/">Catalogue</a></li><li><a href="/quote/">Request a quote</a></li></ul></div>
      <div><h2>Company</h2><ul><li><a href="/contact/">Contact</a></li><li><a href="/privacy/">Privacy</a></li><li><a href="https://www.linkedin.com/company/aktan-misr-textile-dyeing-s-a-e-sehely-textile-dyeing/">LinkedIn</a></li></ul></div></div></div>`
      : `<div><h2>الصفحات</h2><ul><li><a href="/ar/customer-label/">علامة العميل</a></li><li><a href="/ar/products/ihram/">ملابس الإحرام</a></li><li><a href="/ar/quote/">اطلب عرض سعر</a></li><li><a href="/" lang="en">English site</a></li></ul></div>`}
    </div>
    ${credits ? `<p class="credits">${t.photos} (${t.photoNote}): ${credits} ${t.unsplash}.</p>` : ''}
  </div>
</footer>`;
}

export function render(page) { return withBase(renderRaw(page)); }
function renderRaw(page) {
  const url = SITE + page.path, is404 = page.path === '/404.html';
  const alt = page.alternates || {};
  const hreflang = Object.keys(alt).length
    ? [`<link rel="alternate" hreflang="${page.lang}" href="${url}">`, ...Object.entries(alt).map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${SITE + p}">`), `<link rel="alternate" hreflang="x-default" href="${SITE + (page.lang === 'en' ? page.path : alt.en)}">`].join('\n')
    : '';
  // Hanken Grotesk and the Arabic families are self-hosted (assets/fonts.css). Sentient loads from the Fontshare API
  // on purpose: its licence (ITF FFL 2.0) bars putting the files in a public repository and handing them to a client.
  // At launch the mill downloads Sentient itself and self-hosts it on its own server, not through this repo.
  const fonts = page.lang === 'ar'
    ? '<link rel="stylesheet" href="/assets/fonts.css">'
    : '<link rel="preconnect" href="https://cdn.fontshare.com" crossorigin>\n<link href="https://api.fontshare.com/v2/css?f[]=sentient@300,400&display=swap" rel="stylesheet">\n<link rel="stylesheet" href="/assets/fonts.css">';
  const crumbsLd = page.crumbs ? { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: page.crumbs.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })) } : null;
  const ld = [page.ld, crumbsLd].filter(Boolean).map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  const body = page.body; // body is built before header/footer so photo credits are known
  return `<!doctype html>
<html lang="${page.lang}" dir="${page.lang === 'ar' ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${STAGING || is404 ? '<meta name="robots" content="noindex, nofollow">\n' : ''}<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${is404 ? '' : `<link rel="canonical" href="${url}">\n`}${hreflang}
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:type" content="website">
${is404 ? '' : `<meta property="og:url" content="${url}">\n`}<meta property="og:image" content="${SITE}/img/og-aktan-misr.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${page.lang === 'ar' ? 'فوط مطبخ جاكار ووافل بنقشة الصبار' : 'Aloe-print jacquard and waffle kitchen towels from the Aktan Misr mill'}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/mark.png">
${fonts}
${page.preload ? preloadTag(page.preload) : ''}<link rel="stylesheet" href="/assets/styles.css">
<link rel="stylesheet" href="/assets/phone.css">${(page.css || []).map((h) => `\n<link rel="stylesheet" href="${h}">`).join('')}
<script>document.documentElement.classList.add('js');</script>
${ld}
</head>
<body>
${header(page)}
<main id="main">
${body}
</main>
${footer(page)}
<script src="/assets/site.js" defer></script>${(page.scripts || []).map((h) => `\n<script src="${h}" defer></script>`).join('')}
</body>
</html>
`;
}

export function pageHead(h1, lead, crumbs) {
  const c = crumbs ? `<nav class="crumbs" aria-label="${crumbs[0][0] === 'Home' ? 'Breadcrumb' : 'مسار التنقل'}"><ol>${crumbs.map(([n, p], i) => `<li>${i === crumbs.length - 1 ? `<span aria-current="page">${esc(n)}</span>` : `<a href="${p}">${esc(n)}</a>`}</li>`).join('')}</ol></nav>` : '';
  return `<div class="page-head"><div class="container grid">${c}<h1>${h1}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}</div></div>`;
}

export function newPage(o) { return { photos: new Set(), alternates: {}, ...o }; }
