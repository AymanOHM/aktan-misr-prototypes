// v3 in the picked Flagship system (Phase 3, Steps 5 and 6): static HTML in English and Arabic (RTL) that reads and works
// without scripts; assets/site.js adds the phone menu, the solid-on-scroll header, the mill chapters, the quote builder
// and the one slow reveal. Paths follow v2's, which v3 takes at launch (plans/v3-ideas.md, B4). Run: node v3/_src/build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { COPY, MFG, QUOTE } from './copy.mjs';
import { FAM_UI, FAMILY_KEYS, familyCopy, hasFamily } from './families.mjs';
import { families as DATA, weaves as WEAVES } from '../../data/products.mjs';
import { SIZES, ALT, SITE, esc, up, dirOf, img } from './lib.mjs';
import { companyPages, CO, CL, stub } from './company.mjs';
import { email, phones } from '../../data/contacts.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');

// ---------- Routes: every page key, its file per language (every page in both since Phase 4 Step 5). ----------
const ARABIC = /[\u0600-\u06FF]/;
const R = {
  home: { en: 'index.html', ar: 'ar/index.html' },
  products: { en: 'products/index.html', ar: 'ar/products/index.html' },
  mfg: { en: 'manufacturing/index.html', ar: 'ar/manufacturing/index.html' },
  quote: { en: 'quote/index.html', ar: 'ar/quote/index.html' },
  'customer-label': { en: 'customer-label/index.html', ar: 'ar/customer-label/index.html' },
  hotels: { en: 'hotels/index.html', ar: 'ar/hotels/index.html' },
  quality: { en: 'quality/index.html', ar: 'ar/quality/index.html' },
  about: { en: 'about/index.html', ar: 'ar/about/index.html' },
  distributors: { en: 'distributors/index.html', ar: 'ar/distributors/index.html' },
  catalogue: { en: 'catalogue/index.html', ar: 'ar/catalogue/index.html' },
  contact: { en: 'contact/index.html', ar: 'ar/contact/index.html' },
  privacy: { en: 'privacy/index.html', ar: 'ar/privacy/index.html' },
};
for (const k of FAMILY_KEYS) R[k] = { en: `products/${k}/index.html`, ...(hasFamily(k, 'ar') ? { ar: `ar/products/${k}/index.html` } : {}) };
R['hotel-towels'] = R.hotels;

// The link to a page for a reader of language c.l: their own language if the page has it, else English (hreflang="en").
function to(c, key, hash = '') {
  const r = R[key]; if (!r) throw new Error('no route ' + key);
  const pre = c.base;
  if (c.l === 'ar' && r.ar) return { href: pre + dirOf(r.ar) + hash, hl: null };
  return { href: pre + dirOf(r.en) + hash, hl: c.l === 'ar' ? 'en' : null };
}
const A = (c, key, inner, { cls = '', hash = '', current = false, attrs = '' } = {}) => {
  const { href, hl } = to(c, key, hash);
  return `<a${cls ? ` class="${cls}"` : ''} href="${href}"${hl ? ` hreflang="${hl}"` : ''}${current ? ' aria-current="page"' : ''}${attrs}>${inner}</a>`;
};

const NAV = [['customer-label', 'Customer label', 'علامة العميل'], ['products', 'Products', 'المنتجات'], ['hotels', 'Hotels', 'الفنادق'],
  ['mfg', 'Manufacturing', 'التصنيع'], ['quality', 'Quality', 'الجودة'], ['about', 'About', 'من نحن']];
const MORE = [['distributors', 'Distributors', 'الموزعون'], ['catalogue', 'Catalogue', 'الكتالوج'], ['contact', 'Contact', 'اتصل بنا'], ['privacy', 'Privacy', 'الخصوصية']];
const label = (c, x) => (c.l === 'ar' ? x[2] : x[1]);
const section = (c) => (FAMILY_KEYS.includes(c.page) ? 'products' : c.page);

function header(c) {
  const t = c.t;
  const links = NAV.map((x) => `<li>${A(c, x[0], esc(label(c, x)), { current: x[0] === section(c) })}</li>`).join('');
  const otherL = c.l === 'ar' ? 'en' : 'ar';
  const other = `<a class="lang" href="${c.other}" lang="${otherL}" hreflang="${otherL}">${c.l === 'ar' ? 'English' : 'عربي'}</a>`;
  const brandTail = `<span class="vh">${c.l === 'ar' ? ` (${esc(t.name)})` : ''}, ${esc(t.homeLabel)}</span>`;
  const brand = `<a class="brand" href="${to(c, 'home').href}"><span class="boll" aria-hidden="true"></span><span class="wordmark" lang="en">AKTAN MISR</span>${brandTail}</a>`;
  return `<a class="skip" href="#main">${esc(t.skip)}</a>
<header class="hd" data-hd>
  <div class="hd-in">
    ${brand}
    <nav class="nav" aria-label="${esc(t.mainNav)}"><ul>${links}</ul></nav>
    ${other}
    ${A(c, 'quote', esc(t.quoteBtn), { cls: 'btn hd-q', current: c.page === 'quote' })}
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="sheet"><svg class="mi" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path class="mi-o" d="M3 7h18M3 12h18M3 17h18"/><path class="mi-c" d="M6 6l12 12M18 6L6 18"/></svg><span class="menu-open">${esc(t.menu)}</span><span class="menu-close">${esc(t.close)}</span></button>
  </div>
</header>
<nav class="sheet deep" id="sheet" aria-label="${esc(t.menu)}" hidden>
  <div class="sheet-in">
    <ul class="sheet-nav">${NAV.map((x) => `<li>${A(c, x[0], esc(label(c, x)))}</li>`).join('')}<li><a href="${c.other}" lang="${otherL}" hreflang="${otherL}">${c.l === 'ar' ? 'English' : 'عربي'}</a></li></ul>
    <ul class="sheet-figs" aria-label="${esc(t.figsHead)}">${t.figs.slice(0, 3).map((f) => `<li><b>${f.n}${f.u ? `<small>${esc(f.u)}</small>` : ''}</b><span>${esc(f.label)}</span></li>`).join('')}</ul>
    ${A(c, 'quote', esc(t.quoteBtn), { cls: 'btn' })}
  </div>
</nav>`;
}

function footer(c) {
  const t = c.t;
  const li = (x) => `<li>${A(c, x[0], esc(label(c, x)))}</li>`;
  return `<footer class="ft deep"><div class="wrap ft-grid">
  <div class="ft-brand"><span class="brand"><span class="boll" aria-hidden="true"></span><span class="wordmark" lang="en">AKTAN MISR</span></span><p>${esc(t.legal)}<br>${esc(t.former)}</p><address>${esc(t.address)}</address>
    <div class="ft-reach"><a href="mailto:${email}">${email}</a><ul aria-label="${c.l === 'ar' ? 'الهاتف' : 'Phone'}">${phones.map((p) => `<li><a href="tel:${p.e164}" dir="ltr">${p.display}</a></li>`).join('')}</ul></div></div>
  <nav aria-label="${esc(t.footNav)}"><ul>${NAV.map(li).join('')}</ul></nav>
  <nav aria-label="${esc(t.footMore)}"><ul>${MORE.map(li).join('')}<li>${A(c, 'quote', esc(t.quoteBtn))}</li></ul></nav>
  <p class="ft-note">${esc(t.legalNote)}</p>
</div></footer>`;
}

const figs = (t) => `<ul class="figs">${t.figs.map((f) => `<li data-rise><b class="fig">${f.n}${f.u ? `<small>${esc(f.u)}</small>` : ''}</b><span>${esc(f.label)}</span></li>`).join('')}</ul>`;
// Yarn swatches are colour data: each hex becomes a token in assets/yarn.css, never an inline colour.
const chips = (h) => `<ul class="chips" aria-label="${esc(h.chipsLabel)}">${h.chips.map((x, i) => `<li><span class="sw y-${i}"></span><span class="code" dir="ltr">${esc(x.code)}</span></li>`).join('')}</ul>`;
const crumb = (c, trail) => `<nav class="crumb" aria-label="${c.l === 'ar' ? 'مسار التنقل' : 'Breadcrumb'}"><ol>${trail.map(([key, l], i) => `<li>${i === trail.length - 1 ? `<span aria-current="page">${esc(l)}</span>` : A(c, key, esc(l))}</li>`).join('')}</ol></nav>`;
const close = (c, head, line, btn, q = '', side = '') => `<section class="close well" aria-labelledby="close-h"><div class="wrap close-grid${side ? '' : ' solo'}">
  <div><h2 id="close-h">${esc(head)}</h2><p class="lede">${esc(line)}</p><div class="acts">${A(c, 'quote', esc(btn), { cls: 'btn', hash: q })}</div></div>${side}
</div></section>`;

// ---------- Home ----------
// The home hero (Phase 4 Step 4): a jacquard loom weaving (A15), off the trade-fair stand (B02, old sign). The photos demo
// (demos/photos/) builds every candidate into the hero and its panel shows one; the live page carries the default only.
const HEROES = [
  { id: 'A15', label: 'Jacquard loom weaving (weaving)', pos: '50% 50%', posAr: '50% 50%' },
  { id: 'A12', label: 'Warping hall, threads to the beam (mill scale)', pos: '60% 50%', posAr: '40% 50%' },
  { id: 'A09', label: 'Dye house, yarn on the cone carriers (dyeing)', pos: '50% 50%', posAr: '50% 50%' },
  { id: 'B03', label: 'Showroom shelves by colour (range)', pos: '50% 50%', posAr: '50% 50%' },
];
const heroMedia = (c) => (c.photos ? HEROES : HEROES.slice(0, 1)).map((x, i) => img(x.id, c, { sizes: '100vw', eager: i === 0, pos: c.l === 'ar' ? x.posAr : x.pos, cls: c.photos ? `hero-opt h-${x.id}` : '' })).join('');
function home(c) {
  const t = c.t, h = t.home;
  return `<section class="hero deep" aria-labelledby="h1">
  <div class="hero-media">${heroMedia(c)}</div>
  <div class="wrap"><h1 id="h1">${esc(h.h1)}</h1><p class="lede">${esc(h.lede)}</p>
    <div class="acts">${A(c, 'quote', esc(t.quoteBtn), { cls: 'btn' })}<a class="btn btn-s" href="#mill">${esc(h.seeMill)}</a></div>${c.demo ? `
    <ul class="hfigs" aria-label="${esc(t.figsHead)}">${t.figs.map((f) => `<li><b class="fig">${f.n}${f.u ? `<small>${esc(f.u)}</small>` : ''}</b><span>${esc(f.label)}</span></li>`).join('')}</ul>` : ''}</div>
</section>
<section class="band deep" aria-labelledby="figs-h"><div class="wrap"><h2 id="figs-h" class="vh">${esc(t.figsHead)}</h2>${figs(t)}<p class="band-note">${esc(h.bandNote)}</p></div></section>
<section class="mill deep" id="mill" aria-labelledby="mill-h"><div class="wrap">
  <h2 id="mill-h">${esc(h.millHead)}</h2>
  <div class="story" style="--n:${h.chapters.length}"><ol class="st-list">${h.chapters.map((ch, i) => `<li class="st" data-rise>
    <figure class="ph st-ph">${img(ch.photo, c, { sizes: '(min-width: 60rem) 52vw, 100vw' })}</figure>
    <div class="st-tx"><span class="st-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3 class="st-name">${esc(ch.name)}</h3><p class="st-stat">${esc(ch.stat)}</p><div class="st-more"><p class="st-line">${esc(ch.line)}</p></div></div>
  </li>`).join('')}</ol></div>
  ${A(c, 'mfg', esc(h.millMore), { cls: 'more' })}
</div></section>
<section class="range" id="products" aria-labelledby="range-h"><div class="wrap">
  <div class="sec-head"><h2 id="range-h">${esc(h.rangeHead)}</h2>${A(c, 'products', esc(h.rangeMore), { cls: 'more' })}</div>
  <ul class="tiles">${h.tiles.map((x, i) => {
    const inner = `<figure class="ph tile-ph">${img(x.photo, c, { pos: x.pos, sizes: i === 0 ? '(min-width: 60rem) 60vw, 100vw' : '(min-width: 60rem) 30vw, 50vw', alt: '' })}</figure><h3><span class="u">${esc(x.name)}</span></h3><p>${esc(x.sub)}</p>`;
    return `<li class="tile${i === 0 ? ' tile-lead' : ''}" data-rise>${A(c, x.key, inner, { cls: 'tile-a' })}</li>`;
  }).join('')}</ul>
</div></section>
<section class="label well" id="label" aria-labelledby="label-h"><div class="wrap split">
  <div>
    <h2 id="label-h">${esc(h.labelHead)}</h2>
    <dl class="rows">${h.labelRows.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
    <h3 class="colour-h">${esc(h.colourHead)}</h3>
    <p>${esc(h.colourCopy)}</p>
    ${chips(h)}
    <p class="note">${esc(h.colourNote)}</p>
  </div>
  <figure class="ph split-ph" data-rise>${img('B03', c, { sizes: '(min-width: 60rem) 42vw, 100vw', pos: '35% 50%' })}</figure>
</div></section>
<section class="proof" id="proof" aria-labelledby="proof-h"><div class="wrap">
  <h2 id="proof-h">${esc(h.proofHead)}</h2>
  <div class="proof-grid">
    <div><h3>${esc(h.certHead)}</h3><ul class="certs">${h.certs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div><h3>${esc(h.exportHead)}</h3><ul class="roll">${h.countries.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
  </div>
</div></section>
${close(c, h.closeHead, h.closeLine, h.closeBtn)}`;
}

// ---------- Product family (the Bath towels template) ----------
function familyPage(c) {
  const t = c.t, u = FAM_UI[c.l], f = familyCopy(c.page, c.l);
  const q = f.q || `?product=${f.dataKey}`;
  const ph = f.photos.length ? `<div class="phead-ph">${f.photos.map(([id, pos], i) => `<figure class="ph ${i ? 'ph-b' : 'ph-a'}">${img(id, c, { eager: i === 0, pos, sizes: i ? '(min-width: 60rem) 18vw, 40vw' : '(min-width: 60rem) 30vw, 60vw' })}</figure>`).join('')}</div>` : '';
  const headFig = !f.photos.length && f.big && f.big.length === 1 ? f.big[0] : null;
  const big = (headFig ? [] : f.big || []).map((b) => `<li class="ref" data-rise><p class="ref-fig"><b class="fig"${ARABIC.test(b.n) ? '' : ' dir="ltr"'}>${esc(b.n)}</b></p><p class="ref-name">${esc(b.label)}</p></li>`).join('');
  const refs = f.refs.map((r) => `<li class="ref" data-rise><p class="ref-name">${esc(r.label)}</p><p class="ref-fig"><b class="fig">${r.size}</b><small>${esc(u.cm)}</small></p><dl><div><dt>${u.gsmL}</dt><dd>${r.gsm}</dd></div><div><dt>${esc(u.weightL)}</dt><dd>${r.g} ${esc(u.g)}</dd></div></dl></li>`).join('');
  // Piece weights are shown only where the mill has given one (the reference towels); no "to your spec" filler (Step 4).
  const weight = (r) => (c.l === 'ar' ? `${r.g} جم بوزن <bdi dir="ltr">${r.gsm} GSM</bdi>` : `${r.g} g at ${r.gsm} GSM`);
  const allW = f.sizes.length && f.sizes.every((s) => s.ref);
  const sizeTbl = f.sizes.length ? `<div class="tbl"><table><caption>${esc(u.sizesCap)}</caption><thead><tr><th scope="col">${esc(u.colCm)}</th><th scope="col">${esc(u.colIn)}</th>${allW ? `<th scope="col">${esc(u.colW)}</th>` : ''}</tr></thead>
      <tbody>${f.sizes.map((s) => `<tr><th scope="row" class="num">${s.cm}</th><td class="num">${s.inch}</td>${allW ? `<td>${weight(s.ref)}</td>` : ''}</tr>`).join('')}</tbody></table>${f.notes && f.notes[0] ? `<p class="note">${esc(f.notes[0])}</p>` : ''}</div>` : '';
  const moqTbl = f.moqRows ? `<div class="tbl"><table><caption>${esc(f.moqCap)}</caption><thead><tr><th scope="col">${esc(u.colWidth)}</th><th scope="col">${esc(u.colPieces)}</th></tr></thead>
      <tbody>${f.moqRows.map((r) => `<tr><th scope="row">${esc(r.w)}</th><td class="num">${r.p}</td></tr>`).join('')}</tbody></table>${f.notes && f.notes[1] ? `<p class="note">${esc(f.notes[1])}</p>` : ''}</div>` : '';
  const others = FAMILY_KEYS.filter((k) => k !== c.page).map((k) => {
    const o = familyCopy(k, hasFamily(k, c.l) ? c.l : 'en').name;
    return `<li>${A(c, k, esc(o))}</li>`;
  }).join('');
  return `<section class="phead deep" aria-labelledby="h1"><div class="wrap phead-grid${ph || headFig ? '' : ' solo'}">
  <div>
    ${crumb(c, f.crumbs ? [['home', t.homeLabel], [c.page, f.h1]] : [['home', t.homeLabel], ['products', u.crumbProducts], [c.page, f.name]])}
    <h1 id="h1">${esc(f.h1)}</h1><p class="lede">${esc(f.lede)}</p>
    <div class="acts">${A(c, 'quote', esc(t.quoteBtn), { cls: 'btn', hash: q })}${f.sizesLink && (sizeTbl || moqTbl) ? `<a class="btn btn-s" href="#sizes">${esc(f.sizesLink)}</a>` : ''}</div>
  </div>
  ${c.demo ? hcard(c, f, u) + '\n  ' : ''}${ph || (headFig ? `<p class="phead-fig" data-rise><b class="fig" dir="ltr">${esc(headFig.n)}</b><span>${esc(headFig.label)}</span></p>` : '')}
</div></section>
<section class="spec" aria-labelledby="spec-h"><div class="wrap">
  <h2 id="spec-h">${esc(f.specHead)}</h2>
  <div class="spec-grid${refs || big ? '' : ' one'}">
    ${refs || big ? `<ul class="refs">${refs}${big}</ul>` : ''}
    <dl class="rows">${f.facts.map(([a, v]) => `<div><dt>${esc(a)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </div>
</div></section>
${sizeTbl || moqTbl ? `<section class="sizes well" id="sizes" aria-labelledby="sizes-h"><div class="wrap">
  <h2 id="sizes-h">${esc(f.sizesHead)}</h2>
  <div class="tables${sizeTbl && moqTbl ? '' : ' one'}">${sizeTbl}${moqTbl}</div>
</div></section>` : ''}
<section class="pack deep" aria-labelledby="pack-h"><div class="wrap">
  <h2 id="pack-h">${esc(u.packHead)}</h2>
  <div class="pack-grid">
    <div><h3 class="pack-l">${esc(u.packL)}</h3><ul class="certs">${f.pack.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div>
    <div><h3 class="pack-l">${esc(u.samplesL)}</h3><p class="pack-fig">${c.l === 'ar' ? '<b class="fig fig-w">أقل من 7 أيام</b>' : '<b class="fig" dir="ltr">&lt;7</b>'}</p></div>
    <div><h3 class="pack-l">${esc(u.shipL)}</h3><p class="pack-ship">${esc(f.ship)}</p></div>
  </div>
</div></section>
${f.gallery.length ? `<section class="gallery" aria-labelledby="gal-h"><div class="wrap">
  <h2 id="gal-h" class="vh">${esc(u.galleryHead)}</h2>
  <ul class="gal n${f.gallery.length}">${f.gallery.map(([id, pos]) => `<li><figure class="ph" data-rise>${img(id, c, { pos, sizes: f.gallery.length === 1 ? '(min-width: 85rem) 1232px, 100vw' : '(min-width: 60rem) 30vw, 50vw' })}</figure></li>`).join('')}</ul>
</div></section>` : ''}
<section class="faq" aria-labelledby="faq-h"><div class="wrap faq-grid">
  <h2 id="faq-h">${esc(u.faqHead)}</h2>
  <div class="faq-list">${f.faq.map(([qq, a]) => `<details><summary>${esc(qq)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>
${close(c, f.closeHead, f.closeLine, f.closeBtn, q, `<nav class="others" aria-labelledby="oth-h"><h3 id="oth-h">${esc(u.otherHead)}</h3><ul>${others}</ul></nav>`)}
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: f.faq.map(([qq, a]) => ({ '@type': 'Question', name: qq, acceptedAnswer: { '@type': 'Answer', text: a } })) }).replace(/</g, '\\u003c')}</script>`;
}

// Hierarchy demo only: the family's first-screen facts (fibre, the minimum-order range, sample days), from the same data.
function hcard(c, f, u) {
  const ar = c.l === 'ar';
  const p = (f.moqRows || []).map((r) => Number(String(r.p).replace(/\D/g, ''))).filter(Boolean);
  const fmt = (n) => n.toLocaleString('en-US');
  const rows = [[f.facts[0][0], f.facts[0][1]]];
  if (p.length) rows.push([ar ? 'الحد الأدنى للطلب' : 'Minimum order', ar ? `من <bdi dir="ltr">${fmt(Math.min(...p))}</bdi> إلى <bdi dir="ltr">${fmt(Math.max(...p))}</bdi> قطعة، حسب العرض` : `${fmt(Math.min(...p))} to ${fmt(Math.max(...p))} pieces, by width`]);
  rows.push([ar ? 'العينات' : 'Samples', ar ? f.samples.replace(/^العينات /, '') : f.samples.replace(/^Samples in/, 'In')]);
  return `<dl class="hcard">${rows.map(([a, b], i) => `<div><dt>${esc(a)}</dt><dd>${i === 1 ? b : esc(b)}</dd></div>`).join('')}</dl>`;
}

// ---------- Products index: one ruled row per family, its reference size set as type ----------
const INDEX = [
  { key: 'bath-towels', photo: 'C14', pos: '50% 40%' }, { key: 'hotel-towels', photo: 'C18', pos: '30% 50%' },
  { key: 'bathrobes', photo: 'B74', pos: '50% 25%' }, { key: 'kitchen-towels', photo: 'C19', pos: '40% 50%' },
  { key: 'beach-towels', photo: 'C03', pos: '50% 50%' }, { key: 'pareo', photo: 'C22', pos: '50% 40%' },
  { key: 'ponchos', photo: null, word: 'name' }, { key: 'ihram', photo: null }, // no poncho photo without a mannequin yet (user, 2026-12-14)
];
function productsPage(c) {
  const t = c.t, P = t.products;
  const rows = INDEX.map((x, i) => {
    const d = DATA.find((y) => y.key === (x.key === 'ponchos' ? 'poncho' : x.key));
    const ref = d.reference ? d.reference.at(-1) : null;
    const fig = ref ? { n: `${ref.size[0]} × ${ref.size[1]}`, l: P.refL(ref.gsm) }
      : d.garmentSizes ? { n: P.garmentN, l: P.garmentL } : d.moq.includes('ihram') ? { n: '500', l: P.setsL } : { n: '', l: P.madeL };
    const sub = d.border ? d.border[c.l] : d.weaves ? d.weaves.map((k) => WEAVES[k][c.l]).join(c.l === 'ar' ? '، ' : ', ') : d.madeToOrder ? P.ponchoSub : P.ihramSub;
    const media = x.photo ? `<figure class="ph">${img(x.photo, c, { pos: x.pos, sizes: '(min-width: 60rem) 26vw, 100vw', alt: '' })}</figure>`
      : (x.word === 'name' ? `<div class="fam-word deep" aria-hidden="true"><span>${esc(d.name[c.l])}</span></div>`
        : `<div class="fam-word deep" aria-hidden="true"><span${c.l === 'ar' ? '' : ' lang="ar"'}>${esc(d.name.ar)}</span></div>`);
    return `<li class="fam-row" data-rise>${A(c, x.key, `${media}<div class="fam-tx"><span class="fam-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h2 class="fam-name"><span class="u">${esc(d.name[c.l])}</span></h2><p>${esc(sub)}</p></div><p class="fam-fig">${fig.n ? `<b class="fig">${fig.n}</b>` : ''}<span>${esc(fig.l)}</span></p>`, { cls: 'fam-a' })}</li>`;
  }).join('');
  return `<section class="phead deep" aria-labelledby="h1"><div class="wrap phead-grid">
  <div>${crumb(c, [['home', t.homeLabel], ['products', P.crumb]])}<h1 id="h1">${esc(P.h1)}</h1><p class="lede">${esc(P.lede)}</p>
    <div class="acts">${A(c, 'quote', esc(t.quoteBtn), { cls: 'btn' })}</div></div>
  <figure class="ph ph-wide">${img('B03', c, { eager: true, sizes: '(min-width: 60rem) 45vw, 100vw' })}</figure>
</div></section>
<section class="fams" aria-label="${esc(P.listLabel)}"><div class="wrap"><ol class="fam-list">${rows}</ol></div></section>
${close(c, P.closeHead, P.closeLine, P.closeBtn)}`;
}

// ---------- Manufacturing: the six departments; weaving breaks the run on the midnight band ----------
function deptBlock(c, d, n, cls = '') {
  return `<li class="dept${cls}">
    <figure class="ph dept-ph" data-rise>${img(d.photo, c, { sizes: '(min-width: 60rem) 50vw, 100vw', pos: d.pos })}</figure>
    <div class="dept-tx"><p class="dept-n" aria-hidden="true">${String(n).padStart(2, '0')}</p><h3 id="d-${d.key}">${esc(d.name)}</h3>
      ${d.figs ? `<ul class="dept-figs">${d.figs.map((f) => `<li><b class="fig"${ARABIC.test(f.u) ? '' : ' dir="ltr"'}>${esc(f.n)}${f.u ? `<small>${esc(f.u)}</small>` : ''}</b><span>${esc(f.l)}</span></li>`).join('')}</ul>` : `<p class="dept-stat"><span>${esc(d.stat)}</span></p>`}
      <p class="line">${esc(d.line)}</p>
      ${d.more.length ? `<ul class="dept-more">${d.more.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>
  </li>`;
}
function mfgPage(c) {
  const t = c.t, m = MFG[c.l];
  const ds = m.depts; const wi = ds.findIndex((d) => d.key === 'weaving');
  return `<section class="phead deep" aria-labelledby="h1"><div class="wrap phead-grid">
  <div>${crumb(c, [['home', t.homeLabel], ['mfg', m.crumb]])}<h1 id="h1">${esc(m.h1)}</h1><p class="lede">${esc(m.lede)}</p>
    <div class="acts">${A(c, 'quote', esc(t.quoteBtn), { cls: 'btn' })}<a class="btn btn-s" href="#depts">${esc(m.deptsBtn)}</a></div></div>
  <figure class="ph ph-wide">${img(m.heroPhoto, c, { eager: true, sizes: '(min-width: 60rem) 45vw, 100vw' })}</figure>
</div></section>
<section class="depts-sec" id="depts" aria-labelledby="depts-h"><div class="wrap">
  <h2 id="depts-h">${esc(m.deptsHead)}</h2>
  <ol class="depts">${ds.slice(0, wi).map((d, i) => deptBlock(c, d, i + 1)).join('')}</ol>
</div></section>
<section class="depts-sec deep weave" aria-labelledby="d-weaving"><div class="wrap"><ol class="depts" start="${wi + 1}">${deptBlock(c, ds[wi], wi + 1, ' dept-deep')}</ol></div></section>
<section class="depts-sec" aria-label="${esc(m.finishLabel)}"><div class="wrap"><ol class="depts" start="${wi + 2}">${ds.slice(wi + 1).map((d, i) => deptBlock(c, d, wi + 2 + i)).join('')}</ol></div></section>
<section class="proof" aria-labelledby="qual-h"><div class="wrap proof-grid">
  <div><h2 id="qual-h">${esc(m.qualHead)}</h2></div>
  <div><p class="lede">${esc(m.qualLine)}</p><ul class="certs certs-gap">${m.certs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
</div></section>
${close(c, m.closeHead, m.closeLine, t.quoteBtn)}`;
}

// ---------- Quote ----------
function quotePage(c) {
  const q = QUOTE[c.l], t = c.t;
  const prod = `<option value="">${q.choose}</option>` + q.products.map(([l, v]) => `<option value="${v}">${esc(l)}</option>`).join('');
  const size = `<option value="">${q.choose}</option>` + q.sizes.map((s) => `<option>${esc(s)}</option>`).join('') + `<option value="other">${esc(q.otherSize)}</option>`;
  const row = `<li class="row">
        <div class="f f-p"><label for="p-1">${q.product}</label><select id="p-1" name="product" aria-describedby="p-1-e">${prod}</select><span class="err" id="p-1-e"></span></div>
        <div class="f"><label for="s-1">${q.size}</label><select id="s-1" name="size">${size}</select></div>
        <div class="f"><label for="q-1">${q.qty}</label><input id="q-1" name="qty" type="number" inputmode="numeric" min="1" step="1" aria-describedby="q-1-e"><span class="err" id="q-1-e"></span></div>
        <button class="rm" type="button" aria-label="${q.remove} 1" disabled><svg viewBox="0 0 16 16" aria-hidden="true" width="16" height="16"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
      </li>`;
  return `<section class="phead deep" aria-labelledby="h1"><div class="wrap">
  ${crumb(c, [['home', t.homeLabel], ['quote', q.h1]])}<h1 id="h1">${esc(q.h1)}</h1><p class="lede">${esc(q.lede)}</p>
</div></section>
<section class="quote" aria-label="${esc(q.formLabel)}"><div class="wrap quote-grid">
  <form class="qf" data-endpoint="" novalidate aria-describedby="q-status">
    <p id="q-sum" class="status is-err" role="alert" hidden></p>
    <fieldset><legend>${q.buyerLegend}</legend><div class="seg">${q.buyers.map(([l, v], i) => `<input type="radio" name="buyer" id="b-${v}" value="${v}"${i === 0 ? ' checked' : ''}><label for="b-${v}">${esc(l)}</label>`).join('')}</div></fieldset>
    <fieldset><legend>${q.itemsLegend}</legend><ol class="rows-q">${row}</ol>
      <p class="hint">${esc(q.qtyHint)}</p>
      <button class="btn btn-s add" type="button">${q.add}</button></fieldset>
    <fieldset class="hotel" data-hotel><legend>${q.hotelLegend}</legend><div class="pair"><div class="f"><label for="props">${q.props}</label><input id="props" name="properties" type="number" inputmode="numeric" min="1"></div><div class="f"><label for="rooms">${q.rooms}</label><input id="rooms" name="rooms" type="number" inputmode="numeric" min="1"></div></div></fieldset>
    <fieldset><legend>${q.aboutLegend}</legend>
      <div class="pair"><div class="f"><label for="name">${q.name}</label><input id="name" name="name" autocomplete="name"></div><div class="f"><label for="company">${q.company}</label><input id="company" name="company" autocomplete="organization"></div></div>
      <div class="pair"><div class="f"><label for="email">${q.email}</label><input id="email" name="email" type="email" autocomplete="email" required aria-describedby="email-e"><span class="err" id="email-e"></span></div><div class="f"><label for="country">${q.country}</label><input id="country" name="country" autocomplete="country-name"></div></div>
      <div class="pair"><div class="f"><label for="when">${q.when}</label><input id="when" name="when" type="text" autocomplete="off" aria-describedby="when-h"><span class="hint" id="when-h">${q.whenHint}</span></div><div class="f"><label for="file">${q.file}</label><div class="file"><input id="file" name="file" type="file" accept=".pdf,.png,.jpg,.jpeg,.xlsx,.xls,.csv" aria-describedby="file-h"><span class="btn btn-s" aria-hidden="true">${q.fileBtn}</span><span class="file-name" aria-hidden="true" data-none="${esc(q.fileNone)}">${q.fileNone}</span></div><span class="hint" id="file-h">${q.fileHint}</span></div></div>
      <div class="f"><label for="msg">${q.message}</label><textarea id="msg" name="message" rows="4" aria-describedby="msg-h"></textarea><span class="hint" id="msg-h">${esc(q.messageHint)}</span></div>
    </fieldset>
    <div class="send"><button class="btn" type="submit">${q.send}</button><p id="q-status" class="status" role="status"></p></div>
  </form>
  <aside class="q-aside deep" aria-labelledby="next-h">
    <h2 id="next-h">${q.stepsHead}</h2>
    <ol>${q.steps.map((s) => `<li><span>${esc(s)}</span></li>`).join('')}</ol>
    <h2 class="q-coll">${q.collHead}</h2>
    <p class="q-dl"><a href="${c.base}assets/sehely-collection-2021.pdf" download>${esc(q.collLink)}</a><span>${esc(q.collMeta)}</span></p>
    <p class="contact">${q.contactLine}<br><a href="mailto:${q.contactEmail}">${q.contactEmail}</a><br><a href="tel:${q.phone.e164}" dir="ltr">${q.phone.display}</a></p>
  </aside>
</div></section>
<script type="application/json" id="quote-copy">${JSON.stringify({ errEmail: q.errEmail, errQty: q.errQty, errProduct: q.errProduct, errSummary: q.errSummary, notSent: q.notSent, remove: q.remove, robeSizes: q.robeSizes, sizes: q.sizes, otherSize: q.otherSize, choose: q.choose }).replace(/</g, '\\u003c')}</script>`;
}

// ---------- Page shell ----------
const CP = companyPages({ A, crumb, close, img, esc });
const BODY = { home, products: productsPage, mfg: mfgPage, quote: quotePage, ...CP };
function meta(key, l) {
  const t = COPY[l];
  if (key === 'home') return [t.home.title, t.home.desc];
  if (key === 'products') return [t.products.title, t.products.desc];
  if (key === 'mfg') return [MFG[l].title, MFG[l].desc];
  if (key === 'quote') return [QUOTE[l].title, QUOTE[l].desc];
  if (key === 'customer-label') return [CL[l].title, CL[l].desc];
  if (CO[l][key]) return [CO[l][key].title, CO[l][key].desc];
  const f = familyCopy(key, l); return [f.title, f.desc];
}
function page(key, l, demo = null) {
  const r = R[key]; const file = demo ? demo.file : r[l];
  const t = COPY[l]; const base = up(file);
  const otherL = l === 'ar' ? 'en' : 'ar';
  const otherFile = r[otherL];
  // The language switch: the same page in the other language, or the Arabic home where a page has no Arabic yet.
  const c = { t, l, base, page: key, demo: !!demo && !demo.kind, photos: !!demo && demo.kind === 'photos', other: demo ? demo.other : base + dirOf(otherFile || R.home.ar) };
  const [title, desc] = meta(key, l);
  // A size never breaks across lines: "135 × 165" keeps its parts together (no-break spaces round the ×).
  const main = (BODY[key] || familyPage)(c).replace(/(\d) × (?=\d)/g, '$1\u00a0×\u00a0');
  // One red button per screen from the first paint: when the page head carries a red button, the header's quote button
  // starts as an outline (html.p-vis), so it paints once; site.js keeps it right from then on.
  const head = (main.match(/<section class="(?:hero|phead)[\s\S]*?<\/section>/) || [''])[0];
  const redHead = /class="btn(?: [^"]*)?"/.test(head.replace(/class="btn btn-s[^"]*"/g, ''));
  const alt = `\n<link rel="canonical" href="${SITE}${dirOf(file)}">` + (otherFile ? `\n<link rel="alternate" hreflang="${l}" href="${SITE}${dirOf(file)}"><link rel="alternate" hreflang="${otherL}" href="${SITE}${dirOf(otherFile)}"><link rel="alternate" hreflang="x-default" href="${SITE}${dirOf(r.en)}">` : '');
  return `<!DOCTYPE html>
<html lang="${l}" dir="${t.dir}" class="p-${key}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="noindex">${demo ? '' : alt}
<link rel="icon" href="data:,">
${(l === 'ar' ? ['cairo-arabic', 'archivo-latin'] : ['archivo-latin']).map((f) => `<link rel="preload" href="${base}assets/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('')}
<link rel="stylesheet" href="${base}assets/v3.css">
<script>document.documentElement.classList.add('js'${redHead ? ", 'p-vis'" : ''})</script>${demo && demo.kind === 'motion' ? `
<link rel="stylesheet" href="${base}demos/assets/motion.css">
<script type="application/json" id="motion-config">${JSON.stringify({ page: key, lang: l, other: demo.other, links: demo.links })}</script>
<script src="${base}demos/assets/motion.js"></script>` : demo && demo.kind === 'photos' ? `
<link rel="stylesheet" href="${base}demos/assets/photos.css">
<script type="application/json" id="photos-config">${JSON.stringify({ lang: l, other: demo.other, heroes: HEROES.map(({ id, label }) => ({ id, label })) })}</script>
<script src="${base}demos/assets/photos.js"></script>` : demo ? `
<link rel="stylesheet" href="${base}demos/assets/hier.css">
<script type="application/json" id="hier-config">${JSON.stringify({ page: key === 'home' ? 'home' : 'bath', lang: l, other: demo.other })}</script>
<script src="${base}demos/assets/hier.js"></script>` : ''}
</head>
<body>
${header(c)}
<main id="main">
${main}
</main>
${footer(c)}
<script src="${base}assets/site.js" data-base="${base}" defer></script>
</body>
</html>
`;
}

const Y = COPY.en.home.chips;
writeFileSync(resolve(root, 'assets/yarn.css'), `/* Yarn-card swatches shown on the demo (data/colours.mjs; screen colours are approximate). Generated by v3/_src/build.mjs. */\n:root {\n${Y.map((x, i) => `  --yarn-${i}: ${x.hex}; /* ${x.code} */`).join('\n')}\n}\n${Y.map((x, i) => `.y-${i} { background: var(--yarn-${i}); }`).join('\n')}\n`);
// One stylesheet per page: site.css with its @imports (fonts, tokens, yarn) inlined, so nothing chains before first paint.
const css = (f) => readFileSync(resolve(root, 'assets', f), 'utf8');
const site = css('site.css');
const stamp = site.slice(0, site.indexOf('@import'));
writeFileSync(resolve(root, 'assets/v3.css'), stamp + '/* Built by v3/_src/build.mjs from site.css, fonts.css, tokens.css and yarn.css; edit those, not this. */\n' + css('fonts.css') + css('tokens.css') + css('yarn.css') + site.slice(site.indexOf('@import')).replace(/^@import url\("\.\/[\w.]+"\);\n/gm, ''));
let n = 0;
const built = Object.keys(R).filter((k) => k !== 'hotel-towels');
for (const key of built) for (const l of ['en', 'ar']) {
  const file = R[key][l]; if (!file) continue;
  const out = resolve(root, file); mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page(key, l)); n++;
}
// Phase 4 Step 2: the hierarchy demo, Home and Bath towels built from these same templates with the variant markup on
// (c.demo), switched by the settings panel in demos/assets/hier.js. Noindexed and linked from nowhere on the site.
for (const [key, name] of [['home', 'index.html'], ['bath-towels', 'bath-towels.html']]) for (const l of ['en', 'ar']) {
  const file = `demos/hierarchy/${l === 'ar' ? 'ar/' : ''}${name}`;
  const out = resolve(root, file); mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page(key, l, { file, other: l === 'ar' ? `../${name}` : `ar/${name}` })); n++;
}
// Phase 4 Step 3: the motion demo, four pages built from the same templates (the live markup, no variants), with the
// motion settings panel in demos/assets/motion.js. Each control is a data attribute the live site.css and site.js read.
const MO = [['home', 'index.html', 'Home'], ['bath-towels', 'bath-towels.html', 'Bath towels'], ['mfg', 'manufacturing.html', 'Manufacturing'], ['about', 'about.html', 'About']];
for (const [key, name] of MO) for (const l of ['en', 'ar']) {
  if (!R[key][l]) continue;
  const file = `demos/motion/${l === 'ar' ? 'ar/' : ''}${name}`;
  const links = MO.map(([k, nm, label]) => ({ key: k, label, href: l === 'ar' ? (R[k].ar ? nm : `../${nm}`) : nm }));
  const other = l === 'ar' ? `../${name}` : (R[key].ar ? `ar/${name}` : 'ar/index.html');
  const out = resolve(root, file); mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page(key, l, { kind: 'motion', file, other, links })); n++;
}
// Phase 4 Step 4: the photos demo, Home with every hero candidate built in; demos/assets/photos.js shows the one picked.
for (const l of ['en', 'ar']) {
  const file = `demos/photos/${l === 'ar' ? 'ar/' : ''}index.html`;
  const out = resolve(root, file); mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page('home', l, { kind: 'photos', file, other: l === 'ar' ? '../index.html' : 'ar/index.html' })); n++;
}
// The moved page: /private-label/ forwards to /customer-label/, as on v2 (EN and AR).
for (const l of ['en', 'ar']) {
  const from = l === 'ar' ? 'ar/private-label/index.html' : 'private-label/index.html';
  const target = R['customer-label'][l];
  const out = resolve(root, from); mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, stub(l, up(from) + dirOf(target), SITE + dirOf(target), CL[l].crumb)); n++;
}
console.log('built', n, 'pages');
