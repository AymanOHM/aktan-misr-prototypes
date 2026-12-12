// v3 live demo (Phase 3 Step 5c) in the picked Flagship system: Home, Bath towels, Manufacturing and Quote in English,
// Home and Bath towels in Arabic (RTL). Static HTML that reads and works without scripts; assets/site.js adds the phone
// menu, the solid-on-scroll header, the mill chapters, the quote builder and the one slow reveal.
// Paths follow v2's, which v3 takes at launch (plans/v3-ideas.md, B4). Run: node v3/_src/build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { COPY, MFG, QUOTE } from './copy.mjs';
import { alts } from './photos.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const SIZES = JSON.parse(readFileSync(resolve(here, 'sizes.json'), 'utf8'));
const ALT = alts();
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Faces are self-hosted (assets/fonts.css); the page preloads the one its headline needs.
const SITE = 'https://aymanohm.github.io/aktan-misr-prototypes/v3/';

// Every page: its file, language, depth back to v3/, and the matching page in the other language.
const PAGES = {
  home: { en: 'index.html', ar: 'ar/index.html' },
  bath: { en: 'products/bath-towels/index.html', ar: 'ar/products/bath-towels/index.html' },
  mfg: { en: 'manufacturing/index.html' },
  quote: { en: 'quote/index.html' },
};
const up = (file) => '../'.repeat(file.split('/').length - 1);
const dirOf = (file) => file.replace(/index\.html$/, '');

function img(id, c, { sizes = '(min-width: 60rem) 50vw, 100vw', pos, eager = false, cls = '', alt } = {}) {
  const s = SIZES[id]; if (!s) throw new Error('no photo ' + id);
  const src = (w) => `${c.base}assets/img/${id}-${w}.webp`;
  const big = Math.max(...s.widths); const h = Math.round((s.h * big) / s.w);
  const a = alt !== undefined ? alt : ALT[id][c.l];
  return `<img${cls ? ` class="${cls}"` : ''} src="${src(s.widths[0])}" srcset="${s.widths.map((w) => `${src(w)} ${w}w`).join(', ')}" sizes="${sizes}" width="${big}" height="${h}" alt="${esc(a)}"${pos ? ` style="object-position:${pos}"` : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}

function nav(c) {
  const b = c.base; const v2 = b + '../v2/';
  const ar = c.l === 'ar';
  return [
    [ar ? 'علامة العميل' : 'Customer label', ar ? v2 + 'ar/customer-label/' : v2 + 'customer-label/'],
    [ar ? 'المنتجات' : 'Products', b + (ar ? 'ar/' : '') + 'products/bath-towels/', 'bath'],
    [ar ? 'الفنادق' : 'Hotels', v2 + 'hotels/', null, 'en'],
    [ar ? 'التصنيع' : 'Manufacturing', b + 'manufacturing/', 'mfg', ar ? 'en' : null],
    [ar ? 'الجودة' : 'Quality', v2 + 'quality/', null, ar ? 'en' : null],
    [ar ? 'من نحن' : 'About', v2 + 'about/', null, ar ? 'en' : null],
  ];
}
const quoteHref = (c, q = '') => `${c.base}quote/${q}`;

function header(c) {
  const t = c.t;
  const links = nav(c).map(([l, h, key, hl]) => `<li><a href="${h}"${hl ? ` hreflang="${hl}"` : ''}${key === c.page ? ' aria-current="page"' : ''}>${esc(l)}</a></li>`).join('');
  const other = c.other ? `<a class="lang" href="${c.other}" lang="${c.l === 'ar' ? 'en' : 'ar'}" hreflang="${c.l === 'ar' ? 'en' : 'ar'}">${c.l === 'ar' ? 'English' : 'عربي'}</a>` : '';
  const brandTail = `<span class="vh">${c.l === 'ar' ? ` (${esc(t.name)})` : ''}, ${esc(t.homeLabel)}</span>`;
  const brand = `<a class="brand" href="${c.base}${c.l === 'ar' ? 'ar/' : ''}"><span class="boll" aria-hidden="true"></span><span class="wordmark" lang="en">AKTAN MISR</span>${brandTail}</a>`;
  return `<a class="skip" href="#main">${esc(t.skip)}</a>
<header class="hd" data-hd>
  <div class="hd-in">
    ${brand}
    <nav class="nav" aria-label="${esc(t.mainNav)}"><ul>${links}</ul></nav>
    ${other}
    <a class="btn hd-q" href="${quoteHref(c)}"${c.l === 'ar' ? ' hreflang="en"' : ''}>${esc(t.quoteBtn)}</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="sheet"><span class="menu-open">${esc(t.menu)}</span><span class="menu-close">${esc(t.close)}</span></button>
  </div>
</header>
<nav class="sheet deep" id="sheet" aria-label="${esc(t.menu)}" hidden>
  <div class="sheet-in">
    <ul class="sheet-nav">${nav(c).map(([l, h, , hl]) => `<li><a href="${h}"${hl ? ` hreflang="${hl}"` : ''}>${esc(l)}</a></li>`).join('')}${c.other ? `<li><a href="${c.other}" lang="${c.l === 'ar' ? 'en' : 'ar'}">${c.l === 'ar' ? 'English' : 'عربي'}</a></li>` : ''}</ul>
    <ul class="sheet-figs" aria-label="${esc(t.figsHead)}">${t.figs.slice(0, 3).map((f) => `<li><b>${f.n}${f.u ? `<small>${esc(f.u)}</small>` : ''}</b><span>${esc(f.label)}</span></li>`).join('')}</ul>
    <a class="btn" href="${quoteHref(c)}">${esc(t.quoteBtn)}</a>
  </div>
</nav>`;
}

function footer(c) {
  const t = c.t;
  return `<footer class="ft deep"><div class="wrap ft-grid">
  <div class="ft-brand"><span class="brand"><span class="boll" aria-hidden="true"></span><span class="wordmark" lang="en">AKTAN MISR</span></span><p>${esc(t.legal)}<br>${esc(t.former)}</p></div>
  <address>${esc(t.address)}</address>
  <nav aria-label="${esc(t.footNav)}"><ul>${nav(c).map(([l, h, , hl]) => `<li><a href="${h}"${hl ? ` hreflang="${hl}"` : ''}>${esc(l)}</a></li>`).join('')}<li><a href="${quoteHref(c)}">${esc(t.quoteBtn)}</a></li></ul></nav>
  <p class="ft-note">${esc(t.legalNote)}</p>
</div></footer>`;
}

const figs = (t) => `<ul class="figs">${t.figs.map((f) => `<li data-rise><b class="fig">${f.n}${f.u ? `<small>${esc(f.u)}</small>` : ''}</b><span>${esc(f.label)}</span></li>`).join('')}</ul>`;
// Yarn swatches are colour data: each hex becomes a token in assets/yarn.css, never an inline colour.
const chips = (h) => `<ul class="chips" aria-label="${esc(h.chipsLabel)}">${h.chips.map((x, i) => `<li><span class="sw y-${i}"></span><span class="code">${esc(x.code)}</span></li>`).join('')}</ul>`;

// ---------- Home ----------
function home(c) {
  const t = c.t, h = t.home;
  return `<section class="hero deep" aria-labelledby="h1">
  <div class="hero-media">${img('B02', c, { sizes: '100vw', eager: true })}</div>
  <div class="wrap"><h1 id="h1">${esc(h.h1)}</h1><p class="lede">${esc(h.lede)}</p>
    <div class="acts"><a class="btn" href="${quoteHref(c)}"${c.l === 'ar' ? ' hreflang="en"' : ''}>${esc(t.quoteBtn)}</a><a class="btn btn-s" href="#mill">${esc(h.seeMill)}</a></div></div>
</section>
<section class="band deep" aria-labelledby="figs-h"><div class="wrap"><h2 id="figs-h" class="vh">${esc(t.figsHead)}</h2>${figs(t)}<p class="band-note">${esc(h.bandNote)}</p></div></section>
<section class="mill deep" id="mill" aria-labelledby="mill-h"><div class="wrap">
  <h2 id="mill-h">${esc(h.millHead)}</h2>
  <div class="mill-grid">
    <figure class="ph mill-ph" data-rise>${img(h.chapters[0].photo, c, { cls: 'mill-img', sizes: '(min-width: 60rem) 55vw, 100vw' })}</figure>
    <div><ol class="chapters">${h.chapters.map((ch, i) => `<li><button class="chap" type="button" aria-pressed="${i === 0}" data-photo="${ch.photo}"><span class="chap-name">${esc(ch.name)}</span><span class="chap-stat">${esc(ch.stat)}</span></button><p class="chap-line">${esc(ch.line)}</p></li>`).join('')}</ol>
    <a class="more" href="${c.base}manufacturing/"${c.l === 'ar' ? ' hreflang="en"' : ''}>${esc(h.millMore)}</a></div>
  </div>
</div></section>
<section class="range" id="products" aria-labelledby="range-h"><div class="wrap">
  <div class="sec-head"><h2 id="range-h">${esc(h.rangeHead)}</h2><a class="more" href="${c.base}${c.l === 'ar' ? 'ar/' : ''}products/bath-towels/">${esc(h.rangeMore)}</a></div>
  <ul class="tiles">${h.tiles.map((x) => {
    const inner = `<figure class="ph tile-ph">${img(x.photo, c, { pos: x.pos, sizes: '(min-width: 60rem) 30vw, 50vw', alt: '' })}</figure><h3>${esc(x.name)}</h3><p>${esc(x.sub)}</p>`;
    // Bath towels is in the demo; the other families open their live v2 page (English) until v3 has them.
    const href = x.key === 'bath-towels' ? `${c.base}${c.l === 'ar' ? 'ar/' : ''}products/bath-towels/` : x.key === 'hotel-towels' ? `${c.base}../v2/hotels/` : `${c.base}../v2/products/${x.key}/`;
    return `<li class="tile" data-rise><a class="tile-a" href="${href}"${x.key !== 'bath-towels' && c.l === 'ar' ? ' hreflang="en"' : ''}>${inner}</a></li>`;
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
<section class="close well" aria-labelledby="close-h"><div class="wrap close-grid">
  <div><h2 id="close-h">${esc(h.closeHead)}</h2><p class="lede">${esc(h.closeLine)}</p><div class="acts"><a class="btn" href="${quoteHref(c)}"${c.l === 'ar' ? ' hreflang="en"' : ''}>${esc(h.closeBtn)}</a></div></div>
  <ul class="facts-list"><li>${esc(t.terms.samples)}</li><li>${esc(t.terms.ship)}</li></ul>
</div></section>`;
}

// ---------- Bath towels ----------
function bathPage(c) {
  const t = c.t, b = t.bath, h = t.home;
  const homeHref = c.base + (c.l === 'ar' ? 'ar/' : '');
  return `<section class="phead deep" aria-labelledby="h1"><div class="wrap phead-grid">
  <div>
    <nav class="crumb" aria-label="${c.l === 'ar' ? 'مسار التنقل' : 'Breadcrumb'}"><ol><li><a href="${homeHref}">${esc(t.homeLabel)}</a></li><li><a href="${homeHref}#products">${esc(b.crumbProducts)}</a></li><li><span aria-current="page">${esc(b.name)}</span></li></ol></nav>
    <h1 id="h1">${esc(b.h1)}</h1><p class="lede">${esc(b.lede)}</p>
    <div class="acts"><a class="btn" href="${quoteHref(c, '?product=bath-towels')}"${c.l === 'ar' ? ' hreflang="en"' : ''}>${esc(t.quoteBtn)}</a><a class="btn btn-s" href="#sizes">${esc(b.sizesLink)}</a></div>
  </div>
  <div class="phead-ph"><figure class="ph ph-a">${img('C16', c, { eager: true, sizes: '(min-width: 60rem) 30vw, 60vw' })}</figure><figure class="ph ph-b">${img('C17', c, { sizes: '(min-width: 60rem) 18vw, 40vw', pos: '40% 50%' })}</figure></div>
</div></section>
<section class="spec" aria-labelledby="spec-h"><div class="wrap">
  <h2 id="spec-h">${esc(b.specHead)}</h2>
  <div class="spec-grid">
    <ul class="refs">${b.refs.map((r) => `<li class="ref" data-rise><p class="ref-name">${esc(r.label)}</p><p class="ref-fig"><b class="fig">${r.size}</b><small>${esc(b.cm)}</small></p><dl><div><dt>${b.gsmL}</dt><dd>${r.gsm}</dd></div><div><dt>${esc(b.weightL)}</dt><dd>${r.g} ${esc(b.g)}</dd></div></dl></li>`).join('')}</ul>
    <dl class="rows">${b.facts.map(([a, v]) => `<div><dt>${esc(a)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </div>
</div></section>
<section class="sizes well" id="sizes" aria-labelledby="sizes-h"><div class="wrap">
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
<section class="pack" aria-labelledby="pack-h"><div class="wrap split">
  <figure class="ph split-ph" data-rise>${img('C23', c, { sizes: '(min-width: 60rem) 42vw, 100vw' })}</figure>
  <div><h2 id="pack-h">${esc(b.packHead)}</h2>
    <ul class="pack-list">${b.pack.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
    <p>${esc(b.packLine)}</p></div>
</div></section>
<section class="faq" aria-labelledby="faq-h"><div class="wrap faq-grid">
  <h2 id="faq-h">${esc(b.faqHead)}</h2>
  <div class="faq-list">${b.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>
<section class="close well" aria-labelledby="close-h"><div class="wrap close-grid">
  <div><h2 id="close-h">${esc(b.closeHead)}</h2><p class="lede">${esc(b.closeLine)}</p><div class="acts"><a class="btn" href="${quoteHref(c, '?product=bath-towels')}"${c.l === 'ar' ? ' hreflang="en"' : ''}>${esc(b.closeBtn)}</a></div></div>
</div></section>`;
}

// ---------- Manufacturing ----------
function mfgPage(c) {
  const t = c.t, m = MFG;
  return `<section class="phead deep" aria-labelledby="h1"><div class="wrap phead-grid">
  <div><h1 id="h1">${esc(m.h1)}</h1><p class="lede">${esc(m.lede)}</p>
    <div class="acts"><a class="btn" href="${quoteHref(c)}">${esc(t.quoteBtn)}</a><a class="btn btn-s" href="#depts">${esc(m.deptsBtn)}</a></div></div>
  <figure class="ph ph-wide">${img(m.heroPhoto, c, { eager: true, sizes: '(min-width: 60rem) 45vw, 100vw' })}</figure>
</div></section>
<section class="band deep" aria-labelledby="figs-h"><div class="wrap"><h2 id="figs-h" class="vh">${esc(t.figsHead)}</h2>${figs(t)}</div></section>
<section class="depts-sec" id="depts" aria-labelledby="depts-h"><div class="wrap">
  <h2 id="depts-h">${esc(m.deptsHead)}</h2>
  <ol class="depts">${m.depts.map((d, i) => `<li class="dept">
    <div class="dept-ph">${d.photos.map((p, j) => `<figure class="ph"${j === 0 ? ' data-rise' : ''}>${img(p, c, { sizes: j === 0 ? '(min-width: 60rem) 40vw, 70vw' : '(min-width: 60rem) 16vw, 30vw' })}</figure>`).join('')}</div>
    <div class="dept-tx"><h3 id="d-${d.key}">${esc(d.name)}</h3>
      <p class="dept-stat">${d.fig ? `<b class="fig">${esc(d.fig)}${d.unit ? `<small>${esc(d.unit)}</small>` : ''}</b><span>${esc(d.stat)}</span>` : `<span>${esc(d.stat)}</span>`}</p>
      <p class="line">${esc(d.line)}</p>
      ${d.more.length ? `<ul>${d.more.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>
  </li>`).join('')}</ol>
</div></section>
<section class="proof" aria-labelledby="qual-h"><div class="wrap proof-grid">
  <div><h2 id="qual-h">${esc(m.qualHead)}</h2></div>
  <div><p class="lede">${esc(m.qualLine)}</p><ul class="certs" style="margin-top:var(--space-lg)">${m.certs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
</div></section>
<section class="close well" aria-labelledby="close-h"><div class="wrap close-grid">
  <div><h2 id="close-h">${esc(m.closeHead)}</h2><p class="lede">${esc(m.closeLine)}</p><div class="acts"><a class="btn" href="${quoteHref(c)}">${esc(t.quoteBtn)}</a></div></div>
  <ul class="facts-list"><li>${esc(t.terms.samples)}</li><li>${esc(t.terms.ship)}</li></ul>
</div></section>`;
}

// ---------- Quote ----------
function quotePage(c) {
  const q = QUOTE;
  const prod = `<option value="">${q.choose}</option>` + q.products.map(([l, v]) => `<option value="${v}">${esc(l)}</option>`).join('');
  const size = `<option value="">${q.choose}</option>` + q.sizes.map((s) => `<option>${esc(s)}</option>`).join('') + `<option value="other">${esc(q.otherSize)}</option>`;
  const row = `<li class="row">
        <div class="f"><label for="p-1">${q.product}</label><select id="p-1" name="product" aria-describedby="p-1-e">${prod}</select><span class="err" id="p-1-e"></span></div>
        <div class="f"><label for="s-1">${q.size}</label><select id="s-1" name="size">${size}</select><span class="err"></span></div>
        <div class="f"><label for="q-1">${q.qty}</label><input id="q-1" name="qty" type="number" inputmode="numeric" min="1" step="1" aria-describedby="q-1-e"><span class="err" id="q-1-e"></span></div>
        <button class="rm" type="button" aria-label="${q.remove} 1" disabled><svg viewBox="0 0 16 16" aria-hidden="true" width="16" height="16"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
      </li>`;
  return `<section class="phead deep" aria-labelledby="h1"><div class="wrap">
  <h1 id="h1">${esc(q.h1)}</h1><p class="lede">${esc(q.lede)}</p>
</div></section>
<section class="quote" aria-label="Quote form"><div class="wrap quote-grid">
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
      <div class="pair"><div class="f"><label for="when">${q.when}</label><input id="when" name="when" type="month" aria-describedby="when-h"><span class="hint" id="when-h">${q.whenHint}</span></div><div class="f"><label for="file">${q.file}</label><input id="file" name="file" type="file" accept=".pdf,.png,.jpg,.jpeg,.xlsx,.xls,.csv" aria-describedby="file-h"><span class="hint" id="file-h">${q.fileHint}</span></div></div>
      <div class="f"><label for="msg">${q.message}</label><textarea id="msg" name="message" rows="4" aria-describedby="msg-h"></textarea><span class="hint" id="msg-h">${esc(q.messageHint)}</span></div>
    </fieldset>
    <div class="send"><button class="btn" type="submit">${q.send}</button><p id="q-status" class="status" role="status"></p></div>
  </form>
  <aside class="q-aside deep" aria-labelledby="next-h">
    <h2 id="next-h">${q.stepsHead}</h2>
    <ol>${q.steps.map((s) => `<li><span>${esc(s)}</span></li>`).join('')}</ol>
    <h2 style="margin-top:var(--space-xl)">${q.collHead}</h2>
    <p style="margin-top:var(--space-sm)"><span class="slot">${esc(q.collSlot)}</span></p>
    <p class="contact">${q.contactLine}<br><a href="mailto:${q.contactEmail}">${q.contactEmail}</a><br><a href="tel:${q.phone.e164}" dir="ltr">${q.phone.display}</a></p>
  </aside>
</div></section>
<script type="application/json" id="quote-copy">${JSON.stringify({ errEmail: q.errEmail, errQty: q.errQty, errProduct: q.errProduct, errSummary: q.errSummary, notSent: q.notSent, remove: q.remove, robeSizes: q.robeSizes, sizes: q.sizes, otherSize: q.otherSize, choose: q.choose }).replace(/</g, '\\u003c')}</script>`;
}

function page(kind, l) {
  const file = PAGES[kind][l];
  const t = COPY[l];
  const base = up(file);
  const otherL = l === 'ar' ? 'en' : 'ar';
  const otherFile = PAGES[kind][otherL];
  const c = { t, l, base, page: kind, other: otherFile ? base + dirOf(otherFile) : null };
  const meta = { home: [t.home.title, t.home.desc], bath: [t.bath.title, t.bath.desc], mfg: [MFG.title, MFG.desc], quote: [QUOTE.title, QUOTE.desc] }[kind];
  const main = { home, bath: bathPage, mfg: mfgPage, quote: quotePage }[kind](c);
  const enFile = PAGES[kind].en;
  const alt = `\n<link rel="canonical" href="${SITE}${dirOf(file)}">` + (otherFile ? `\n<link rel="alternate" hreflang="${l}" href="${SITE}${dirOf(file)}"><link rel="alternate" hreflang="${otherL}" href="${SITE}${dirOf(otherFile)}"><link rel="alternate" hreflang="x-default" href="${SITE}${dirOf(enFile)}">` : '');
  return `<!DOCTYPE html>
<html lang="${l}" dir="${t.dir}" class="p-${kind}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(meta[0])}</title>
<meta name="description" content="${esc(meta[1])}">
<meta name="robots" content="noindex">${alt}
<link rel="icon" href="data:,">
${(l === 'ar' ? ['cairo-arabic', 'archivo-latin'] : ['archivo-latin']).map((f) => `<link rel="preload" href="${base}assets/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('')}
<link rel="stylesheet" href="${base}assets/v3.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
${header(c)}
<main id="main">
${main}
</main>
${footer(c)}
<script type="application/json" id="v3-photos">${JSON.stringify(Object.fromEntries(Object.entries(SIZES).map(([id, s]) => [id, { widths: s.widths, alt: ALT[id][l] }])))}</script>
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
for (const [kind, langs] of Object.entries(PAGES)) for (const l of Object.keys(langs)) {
  const out = resolve(root, langs[l]); mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page(kind, l)); n++;
}
console.log('built', n, 'pages');
