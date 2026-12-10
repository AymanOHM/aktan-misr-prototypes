// Step 4 demos: four directions x (home, bath towels) x (EN, AR). Static HTML that reads well without scripts;
// assets/panel.js adds the settings panel, assets/site.js the menu, quote builder, chapters and motion.
// Run: node v3/demos/_src/build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { COPY } from './copy.mjs';
import { DIRECTIONS } from './directions.mjs';
import { alts } from './photos.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const SIZES = JSON.parse(readFileSync(resolve(here, 'sizes.json'), 'utf8'));
const ALT = alts();
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Photo map the panel uses to swap matched photos.
const PHOTOS = Object.fromEntries(Object.entries(SIZES).filter(([k]) => !k.startsWith('_')).map(([id, s]) => [id, { w: s.w, h: s.h, widths: s.widths, alt: ALT[id] }]));

function img(id, c, { slot, sizes = '(min-width: 60rem) 50vw, 100vw', pos, eager = false, cls = '' } = {}) {
  const s = SIZES[id]; if (!s) throw new Error('no photo ' + id);
  const src = (w) => `${c.base}img/${id}-${w}.webp`;
  const big = Math.max(...s.widths);
  const srcset = s.widths.map((w) => `${src(w)} ${w}w`).join(', ');
  const h = Math.round((s.h * big) / s.w);
  return `<img${cls ? ` class="${cls}"` : ''} src="${src(s.widths[0])}" srcset="${srcset}" sizes="${sizes}" width="${big}" height="${h}" alt="${esc(ALT[id][c.t.l])}"${pos ? ` style="object-position:${pos}"` : ''}${slot ? ` data-ph="${slot}"` : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}

function logo(d, c) {
  // The visible wordmark names the link (WCAG 2.5.3); the rest is visually hidden.
  const tail = `<span class="vh">${c.t.ar ? ` (${esc(c.t.name)})` : ''}, ${esc(c.t.home)}</span>`;
  if (d.logo === 'sehely') return `<a class="brand brand--sehely" href="index.html"><span class="logo-sehely" role="img" aria-label="Sehely textile"></span><span class="vh">, ${esc(c.t.name)}, ${esc(c.t.home)}</span></a>`;
  if (d.logo === 'boll') return `<a class="brand brand--boll" href="index.html"><span class="boll" aria-hidden="true"></span><span class="wm" lang="en"><span class="wm-name">AKTAN MISR</span> <span class="wm-sub">Textile</span></span>${tail}</a>`;
  if (d.logo === 'mark') return `<a class="brand brand--mark" href="index.html"><span class="boll" aria-hidden="true"></span><span class="wm" lang="en">AKTAN MISR</span>${tail}</a>`;
  return `<a class="brand brand--word" href="index.html"><span class="wm" lang="en">AKTAN MISR</span>${tail}</a>`;
}

function header(d, c) {
  const t = c.t;
  const links = t.nav.map(([l, h]) => `<li><a href="${h}"${c.page === 'bath' && h === 'bath-towels.html' ? ' aria-current="page"' : ''}>${esc(l)}</a></li>`).join('');
  return `<a class="skip" href="#main">${esc(t.skip)}</a>
<header class="hd" data-hd>
  <div class="hd-in">
    ${logo(d, c)}
    <nav class="nav" aria-label="${t.ar ? 'الرئيسية' : 'Main'}"><ul>${links}</ul></nav>
    <a class="lang" href="${c.otherHref}" lang="${t.otherLang}" hreflang="${t.otherLang}">${esc(t.other)}</a>
    <a class="btn btn-p hd-q" href="#quote">${esc(t.quoteBtn)}</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="sheet"><span class="menu-open">${esc(t.menu)}</span><span class="menu-close">${esc(t.close)}</span></button>
  </div>
</header>
<div class="sheet" id="sheet" hidden>
  <div class="sheet-in">
    <ul class="sheet-nav">${t.nav.map(([l, h]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('')}<li><a href="${c.otherHref}" lang="${t.otherLang}" hreflang="${t.otherLang}">${esc(t.other)}</a></li></ul>
    <ul class="sheet-figs" aria-label="${esc(t.figsHead)}">${t.figs.slice(0, 3).map((f) => `<li><b>${f.n}${f.u ? `<small>${esc(f.u)}</small>` : ''}</b><span>${esc(f.label)}</span></li>`).join('')}</ul>
    <a class="btn btn-p sheet-q" href="#quote">${esc(t.quoteBtn)}</a>
  </div>
</div>`;
}

const acts = (c, second) => `<div class="acts"><a class="btn btn-p" href="#quote">${esc(c.t.quoteBtn)}</a>${second ? `<a class="btn btn-s" href="${second[1]}">${esc(second[0])}</a>` : ''}</div>`;

function heroHome(d, c) {
  const t = c.t; const h1 = esc(c.h1);
  const tx = `<div class="hero-tx"><h1 id="h1">${h1}</h1><p class="lede">${esc(t.lede)}</p>${acts(c, [t.seeMill, '#mill'])}</div>`;
  if (d.heroType === 'bleed') {
    return `<section class="hero hero--bleed" aria-labelledby="h1">
  <div class="hero-media">${img('B03', c, { cls: 'h-a', sizes: '100vw', eager: true })}${img('B02', c, { cls: 'h-b', sizes: '100vw' })}</div>
  <div class="wrap">${tx}</div>
  <button class="fade-ctl" type="button" aria-pressed="false">${t.ar ? 'إيقاف الصور' : 'Pause photos'}</button>
</section>`;
  }
  if (d.heroType === 'field') {
    return `<section class="hero hero--field field-1" aria-labelledby="h1"><div class="half half-tx">${tx}</div><figure class="ph half half-ph">${img(c.ph.p1, c, { slot: 'p1', eager: true })}</figure></section>`;
  }
  if (d.heroType === 'arch') {
    return `<section class="hero hero--arch" aria-labelledby="h1"><div class="wrap hero-grid">${tx}<div class="arches"><figure class="ph arch">${img(c.ph.p1, c, { slot: 'p1', eager: true, sizes: '(min-width: 60rem) 26vw, 50vw' })}</figure><figure class="ph arch arch-b">${img(c.ph.p2, c, { slot: 'p2', sizes: '(min-width: 60rem) 22vw, 45vw' })}</figure></div></div></section>`;
  }
  return `<section class="hero hero--split" aria-labelledby="h1"><div class="wrap hero-grid">${tx}<figure class="ph ph-hero">${img(c.ph.p1, c, { slot: 'p1', eager: true })}</figure></div></section>`;
}

function band(d, c) {
  const t = c.t;
  const figs = `<ul class="figs">${t.figs.map((f) => `<li data-rise><b class="fig">${f.n}${f.u ? `<small>${esc(f.u)}</small>` : ''}</b><span>${esc(f.label)}</span></li>`).join('')}</ul>`;
  const note = `<p class="band-note">${esc(t.sinceLine)}</p>`;
  if (d.bandPhoto) return `<section class="band band--split field-2" id="since" aria-labelledby="figs-h"><figure class="ph half half-ph">${img(c.ph.p4, c, { slot: 'p4' })}</figure><div class="half half-tx"><h2 id="figs-h" class="vh">${esc(t.figsHead)}</h2>${figs}${note}</div></section>`;
  return `<section class="band" id="since" aria-labelledby="figs-h"><div class="wrap"><h2 id="figs-h" class="vh">${esc(t.figsHead)}</h2>${figs}${note}</div></section>`;
}

function mill(c) {
  const t = c.t; const first = t.chapters[0];
  return `<section class="mill" id="mill" aria-labelledby="mill-h"><div class="wrap">
  <h2 id="mill-h">${esc(t.millHead)}</h2>
  <div class="mill-grid">
    <figure class="ph mill-ph" data-rise>${img(first.photo, c, { cls: 'mill-img', sizes: '(min-width: 60rem) 55vw, 100vw' })}</figure>
    <ol class="chapters">${t.chapters.map((ch, i) => `<li><button class="chap" type="button" aria-pressed="${i === 0}" data-photo="${ch.photo}"><span class="chap-name">${esc(ch.name)}</span><span class="chap-stat">${esc(ch.stat)}</span></button><p class="chap-line">${esc(ch.line)}</p></li>`).join('')}</ol>
  </div>
</div></section>`;
}

function range(c) {
  const t = c.t;
  return `<section class="range" id="products" aria-labelledby="range-h"><div class="wrap">
  <div class="sec-head"><h2 id="range-h">${esc(t.rangeHead)}</h2><a class="more" href="bath-towels.html">${esc(t.rangeMore)}</a></div>
  <ul class="tiles">${t.tiles.map((x) => {
    const used = Object.entries(c.ph).filter(([k]) => k !== 'pb').map(([, v]) => v);
    const pick = [x.photo, ...(x.alts || [])].find((id) => !used.includes(id)) || x.photo;
    const inner = `<figure class="ph tile-ph">${img(pick, c, { pos: x.pos, sizes: '(min-width: 60rem) 30vw, 50vw' }).replace('<img', `<img data-tile="${[x.photo, ...(x.alts || [])].join(',')}"`)}</figure><h3>${esc(x.name)}</h3><p>${esc(x.sub)}</p>`;
    return `<li class="tile" data-rise>${x.href ? `<a class="tile-a" href="${x.href}">${inner}</a>` : inner}</li>`;
  }).join('')}</ul>
</div></section>`;
}

function label(c) {
  const t = c.t;
  return `<section class="label field-1" id="label" aria-labelledby="label-h"><div class="wrap label-grid">
  <div class="label-tx">
    <h2 id="label-h">${esc(t.labelHead)}</h2>
    <dl class="rows">${t.labelRows.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
    <h3 class="colour-h">${esc(t.colourHead)}</h3>
    <p>${esc(t.colourCopy)}</p>
    <ul class="chips" aria-label="${esc(t.chipsLabel)}">${t.chips.map((x) => `<li><span class="sw" data-hex="${x.hex}" style="--c:${x.hex}"></span><span class="code">${esc(x.code)}</span></li>`).join('')}</ul>
    <p class="note">${esc(t.colourNote)}</p>
  </div>
  <figure class="ph label-ph" data-rise>${img(c.ph.p2, c, { slot: 'p2', sizes: '(min-width: 60rem) 40vw, 100vw' })}</figure>
</div></section>`;
}

function proof(c) {
  const t = c.t;
  return `<section class="proof" id="proof" aria-labelledby="proof-h"><div class="wrap">
  <h2 id="proof-h">${esc(t.proofHead)}</h2>
  <div class="proof-grid">
    <div><h3>${esc(t.certHead)}</h3><ul class="certs">${t.certs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div><h3>${esc(t.exportHead)}</h3><ul class="roll">${t.countries.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <figure class="ph proof-ph" data-rise>${img(c.ph.p3, c, { slot: 'p3', sizes: '(min-width: 60rem) 30vw, 100vw' })}</figure>
  </div>
</div></section>`;
}

function quote(c, { bath = false } = {}) {
  const t = c.t; const ar = t.ar;
  const opts = (list, sel) => list.map(([l, v]) => `<option value="${v}"${v === sel ? ' selected' : ''}>${esc(l)}</option>`).join('');
  const sizeOpts = `<option value="">${ar ? 'اختر' : 'Choose'}</option>` + t.sizes.map((s) => `<option${bath && s.startsWith('70 ×') ? ' selected' : ''}>${esc(s)}</option>`).join('') + `<option value="other">${esc(t.otherSize)}</option>`;
  const row = `<li class="row">
        <div class="f"><label for="p-1">${esc(t.product)}</label><select id="p-1" name="product">${opts(t.products, bath ? 'bath-towels' : '')}</select></div>
        <div class="f"><label for="s-1">${esc(t.size)}</label><select id="s-1" name="size">${sizeOpts}</select></div>
        <div class="f f-q"><label for="q-1">${esc(t.qty)}</label><input id="q-1" name="qty" type="number" inputmode="numeric" min="1" step="100" placeholder="${ar ? '2500' : '2,500'}"></div>
        <button class="rm" type="button" aria-label="${esc(t.remove)} 1"><svg viewBox="0 0 16 16" aria-hidden="true" width="16" height="16"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
      </li>`;
  return `<section class="quote" id="quote" aria-labelledby="quote-h"><div class="wrap quote-grid">
  <div>
    <h2 id="quote-h">${esc(t.quoteHead)}</h2>
    <p class="lede">${esc(bath ? t.bath.quoteLine : t.quoteLine)}</p>
    <form class="qf" data-endpoint="" novalidate>
      <div class="f"><label for="buyer">${esc(t.buyer)}</label><select id="buyer" name="buyer">${opts(t.buyers, 'brand')}</select></div>
      <fieldset class="items"><legend>${esc(t.items)}</legend><ol class="rows-q">${row}</ol>
        <button class="btn btn-s add" type="button">${esc(t.add)}</button></fieldset>
      <div class="hotel" data-hotel><div class="f"><label for="props">${esc(t.hotelProps)}</label><input id="props" name="properties" type="number" inputmode="numeric" min="1"></div><div class="f"><label for="rooms">${esc(t.hotelRooms)}</label><input id="rooms" name="rooms" type="number" inputmode="numeric" min="1"></div></div>
      <div class="pair"><div class="f"><label for="country">${esc(t.country)}</label><input id="country" name="country" autocomplete="country-name"></div><div class="f"><label for="email">${esc(t.email)}</label><input id="email" name="email" type="email" autocomplete="email" required aria-describedby="q-status"></div></div>
      <div class="f"><label for="msg">${esc(t.message)}</label><textarea id="msg" name="message" rows="3"></textarea></div>
      <div class="send"><button class="btn btn-p" type="submit">${esc(t.send)}</button><p id="q-status" class="status" role="status" data-not-sent="${esc(t.notSent)}" data-need-email="${esc(t.needEmail)}"></p></div>
    </form>
  </div>
  <aside class="q-aside" aria-label="${esc(t.collHead)}">
    <h3>${esc(t.collHead)}</h3><p>${esc(t.collLine)}</p>
    <ul class="q-facts"><li>${esc(t.samples)}</li><li>${esc(t.ship)}</li></ul>
  </aside>
</div></section>`;
}

function footer(d, c) {
  const t = c.t;
  return `<footer class="ft"><div class="wrap ft-grid">
  <div class="ft-brand">${logo(d, c).replace('class="brand', 'class="brand ft-logo')}<p>${esc(t.legal)}<br>${esc(t.former)}</p></div>
  <address>${esc(t.address)}</address>
  <nav aria-label="${t.ar ? 'روابط التذييل' : 'Footer'}"><ul>${t.nav.map(([l, h]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('')}</ul></nav>
  <p class="ft-note">${esc(t.footNote)}</p>
</div></footer>`;
}

function bathPage(d, c) {
  const t = c.t; const b = t.bath;
  const crumbs = `<nav class="crumb" aria-label="${t.ar ? 'مسار التنقل' : 'Breadcrumb'}"><ol><li><a href="index.html">${esc(t.home)}</a></li><li><a href="index.html#products">${esc(b.crumbProducts)}</a></li><li><span aria-current="page">${esc(b.name)}</span></li></ol></nav>`;
  return `<section class="phead" aria-labelledby="h1"><div class="wrap phead-grid">
  <div class="phead-tx">${crumbs}<h1 id="h1">${esc(b.title)}</h1><p class="lede">${esc(b.lede)}</p>${acts(c, [b.moqLink, '#sizes'])}</div>
  <div class="phead-ph"><figure class="ph ph-a">${img(c.ph.pb, c, { slot: 'pb', eager: true, sizes: '(min-width: 60rem) 34vw, 100vw' })}</figure><figure class="ph ph-b">${img(c.ph.p1, c, { slot: 'p1', sizes: '(min-width: 60rem) 20vw, 50vw' })}</figure></div>
</div></section>
<section class="spec" aria-labelledby="spec-h"><div class="wrap">
  <h2 id="spec-h">${esc(b.specHead)}</h2>
  <div class="spec-grid">
    <ul class="refs">${b.refs.map((r) => `<li class="ref" data-rise><p class="ref-name">${esc(r.label)}</p><p class="ref-fig"><b class="fig">${r.size}</b><small>${esc(b.cm)}</small></p><dl><div><dt>${b.gsmL}</dt><dd>${r.gsm}</dd></div><div><dt>${esc(b.weightL)}</dt><dd>${r.g} ${esc(b.g)}</dd></div></dl></li>`).join('')}</ul>
    <dl class="rows facts">${b.facts.map(([a, v]) => `<div><dt>${esc(a)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </div>
</div></section>
<section class="sizes field-1" id="sizes" aria-labelledby="sizes-h"><div class="wrap">
  <h2 id="sizes-h">${esc(b.sizesHead)}</h2>
  <div class="tables">
    <div class="tbl"><table><caption>${esc(b.sizesCap)}</caption><thead><tr><th scope="col">${esc(b.colCm)}</th><th scope="col">${esc(b.colIn)}</th><th scope="col">${esc(b.colW)}</th></tr></thead>
      <tbody>${b.sizes.map((s) => `<tr><th scope="row" class="num">${s.cm}</th><td class="num">${s.inch}</td><td>${esc(s.w)}</td></tr>`).join('')}</tbody></table>
      <p class="note">${esc(b.handTowel)}</p></div>
    <div class="tbl"><table><caption>${esc(b.moqCap)}</caption><thead><tr><th scope="col">${esc(b.colWidth)}</th><th scope="col">${esc(b.colPieces)}</th></tr></thead>
      <tbody>${b.moqRows.map((r) => `<tr><th scope="row">${esc(r.w)}</th><td class="num">${r.p}</td></tr>`).join('')}</tbody></table>
      <p class="note">${esc(b.pieceDyed)}</p></div>
  </div>
</div></section>
<section class="pack" aria-labelledby="pack-h"><div class="wrap pack-grid">
  <figure class="ph pack-ph" data-rise>${img(c.ph.p2, c, { slot: 'p2', sizes: '(min-width: 60rem) 40vw, 100vw' })}</figure>
  <div><h2 id="pack-h">${esc(b.packHead)}</h2>
    <ul class="pack-list">${b.pack.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
    <p>${esc(t.samples)}. ${esc(t.ship)}.</p>
    <ul class="chips chips--sm" aria-label="${esc(t.chipsLabel)}">${t.chips.slice(0, 12).map((x) => `<li><span class="sw" data-hex="${x.hex}" style="--c:${x.hex}"></span><span class="code">${esc(x.code)}</span></li>`).join('')}</ul>
    <p class="note">${esc(t.colourNote)}</p></div>
</div></section>
<section class="faq" aria-labelledby="faq-h"><div class="wrap faq-grid">
  <h2 id="faq-h">${esc(b.faqHead)}</h2>
  <div class="faq-list">${b.faq.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>
${quote(c, { bath: true })}`;
}

const H1 = {
  flagship: { en: 'Egyptian towels, woven and dyed for export', ar: 'فوط مصرية تُنسج وتُصبغ للتصدير' },
  sehely: { en: 'Towels woven and dyed in Egypt for your label', ar: 'فوط تُنسج وتُصبغ في مصر لعلامتك' },
  'colour-field': { en: 'Woven and dyed in El‑Mahalla since 1956', ar: 'نسيج وصباغة في المحلة الكبرى منذ 1956' },
  heritage: { en: 'Egyptian towels for your label, since 1956', ar: 'فوط مصرية لعلامتك، منذ 1956' },
};

function defaults(d) {
  const attrs = {}; const vars = {};
  for (const ctl of d.controls) {
    if (!ctl.options) continue;
    const def = ctl.options[0];
    if (ctl.attr) attrs[ctl.id] = def.value;
    Object.assign(vars, def.vars || {});
  }
  return { attrs, vars, photos: d.controls.find((x) => x.id === 'palette').options[0].photos };
}

function page(d, lang, kind) {
  const t = COPY[lang];
  const base = lang === 'ar' ? '../../assets/' : '../assets/';
  const file = kind === 'home' ? 'index.html' : 'bath-towels.html';
  const otherHref = lang === 'ar' ? `../${file}` : `ar/${file}`;
  const def = defaults(d);
  const c = { t, base, page: kind, otherHref, ph: def.photos, h1: H1[d.key][lang] };
  const title = kind === 'home'
    ? `${d.name} demo: ${t.ar ? 'الرئيسية' : 'Home'} | Aktan Misr`
    : `${d.name} demo: ${t.bath.title} | Aktan Misr`;
  const cfg = { key: d.key, name: d.name, lang, page: kind, otherHref, controls: d.controls, photos: PHOTOS, base };
  const attrs = Object.entries(def.attrs).map(([k, v]) => ` data-${k}="${v}"`).join('');
  const main = kind === 'home'
    ? `${heroHome(d, c)}\n${band(d, c)}\n${mill(c)}\n${range(c)}\n${label(c)}\n${proof(c)}\n${quote(c)}`
    : bathPage(d, c);
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${t.dir}" class="d-${d.key} p-${kind}"${attrs}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="claude:search" content="${esc(`A live design demo of the ${d.name} direction for the Aktan Misr towel mill website, ${kind === 'home' ? 'home page' : 'bath towels page'} in ${lang === 'ar' ? 'Arabic, right to left' : 'English'}. A settings panel changes palette, type, buttons, corners, density, photos and motion, checks colour contrast, and exports design tokens.`)}">
<meta name="robots" content="noindex">
<link rel="icon" href="data:,">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${d.fonts[lang]}">
<link rel="stylesheet" href="${base}common.css">
<link rel="stylesheet" href="${base}${d.key}.css">
<link rel="stylesheet" href="${base}panel.css">
<script>document.documentElement.classList.add('js')</script>
<script type="application/json" id="demo-config">${JSON.stringify(cfg).replace(/</g, '\\u003c')}</script>
<script src="${base}panel.js"></script>
</head>
<body>
${header(d, c)}
<main id="main">
${main}
</main>
${footer(d, c)}
<script src="${base}site.js" defer></script>
</body>
</html>
`;
}

for (const d of DIRECTIONS) {
  for (const lang of ['en', 'ar']) {
    const dir = resolve(root, d.key, lang === 'ar' ? 'ar' : '.');
    mkdirSync(dir, { recursive: true });
    writeFileSync(resolve(dir, 'index.html'), page(d, lang, 'home'));
    writeFileSync(resolve(dir, 'bath-towels.html'), page(d, lang, 'bath'));
  }
}
// Hub: the four demos side by side.
const hub = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Aktan Misr v3: four design demos</title>
<meta name="claude:search" content="Hub for four live design demos of the Aktan Misr towel mill website: Flagship, Heritage Sehely, Colour Field and Heritage Aktan Misr. Each demo has a home page and a bath towels page in English and Arabic, with a settings panel for palette, type and style.">
<meta name="robots" content="noindex">
<link rel="icon" href="data:,">
<style>
/* Hallmark · demo hub (index of the four Step 4 demos) · v2.0.0 */
/* Hallmark · pre-emit critique: P3 H4 E4 S4 R5 V3 · weakest: P, an index page; it only routes to the demos and shows each one's first screen */
:root { --c-paper: #ffffff; --c-ink: #15171a; --c-muted: #50565e; --c-rule: #d3d6da; --c-focus: #0b57d0; --f: system-ui, -apple-system, "Segoe UI", sans-serif; }
*, *::before, *::after { box-sizing: border-box; }
html, body { overflow-x: clip; }
body { margin: 0; background: var(--c-paper); color: var(--c-ink); font: 16px/1.55 var(--f); }
.w { max-width: 1280px; margin: 0 auto; padding: 48px clamp(16px, 4vw, 48px) 72px; }
h1 { font-size: clamp(28px, 3vw, 40px); line-height: 1.1; margin: 0 0 10px; overflow-wrap: break-word; min-width: 0; }
.lede { color: var(--c-muted); max-width: 70ch; margin: 0 0 40px; }
ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px 32px; }
li img { width: 100%; height: auto; display: block; border: 1px solid var(--c-rule); aspect-ratio: 16 / 10; object-fit: cover; object-position: top; }
h2 { font-size: 22px; margin: 16px 0 4px; }
li p { margin: 0 0 10px; color: var(--c-muted); }
.links { display: flex; flex-wrap: wrap; gap: 4px 18px; }
.links a { display: inline-flex; align-items: center; min-height: 44px; color: var(--c-ink); font-weight: 600; }
a:focus-visible { outline: 3px solid var(--c-focus); outline-offset: 2px; }
@media (max-width: 52rem) { ul { grid-template-columns: minmax(0, 1fr); } }
</style>
</head>
<body><main class="w">
<h1>Aktan Misr v3: four design demos</h1>
<p class="lede">Each demo is a home page and the bath towels page, in English and Arabic. Open the Design settings button at the bottom left of any page to change palette, type, buttons, corners, density, photos and motion, check contrast, view it at phone width, and export the look as tokens.</p>
<ul>
${DIRECTIONS.map((d) => `<li>
  <a href="${d.key}/index.html" aria-hidden="true" tabindex="-1"><img src="assets/thumbs/${d.key}.jpg" width="1440" height="900" alt="" loading="lazy"></a>
  <h2>${esc(d.name)}</h2><p>${esc(d.idea)}</p>
  <div class="links"><a href="${d.key}/index.html">Home</a><a href="${d.key}/bath-towels.html">Bath towels</a><a href="${d.key}/ar/index.html" lang="en">Arabic home</a><a href="${d.key}/ar/bath-towels.html">Arabic bath towels</a></div>
</li>`).join('')}
</ul>
</main></body></html>
`;
writeFileSync(resolve(root, 'index.html'), hub);
console.log('built', DIRECTIONS.length * 4 + 1, 'pages');
