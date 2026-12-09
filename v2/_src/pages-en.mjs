import { intake, placeholder, photoUrl, real, fill, pageHead, newPage, SITE, esc, swatch, tx, orFill, num, listText, sentence, cm, sizeList, refLine, published, certText, credentialsLd, mailto, CL } from './lib.mjs';
import { company, capacity, departments, people, fibre, weaves as WEAVES, colouring, custom, packing, families as DATA, moq, terms, email, phones, directory, hours, visits, colourCopy } from '../../data/index.mjs';

// Product families: facts from site/data (ruled ledger); the photos and buyer lines are v2's own.
const data = (key) => DATA.find((d) => d.key === key);
export const weaveText = (keys, lang) => sentence(listText(keys.map((k) => WEAVES[k][lang].toLowerCase()), lang));
// Packing is a choice of options: "a, b or c" / "أ، ب أو ج".
const packingText = (lang) => { const l = packing.map((x) => x[lang].toLowerCase()); return sentence(`${l.slice(0, -1).join(lang === 'ar' ? '، ' : ', ')}${lang === 'ar' ? ' أو ' : ' or '}${l.at(-1)}`); };
export const packingLine = packingText;
// A family's MOQ, as ruled rows (MT1–MT4): the width table is drawn separately.
export function moqTable(lang, caption) {
  const m = moq.byWidth;
  return `<table class="range moq"><caption class="visually-hidden">${esc(caption || m.label[lang])}</caption>
      <thead><tr><th scope="col">${lang === 'ar' ? 'عرض الفوطة' : 'Towel width'}</th><th scope="col">${lang === 'ar' ? 'الحد الأدنى' : 'Minimum order'}</th></tr></thead>
      <tbody>${m.rows.map((r) => `<tr><th scope="row">${r.width[lang]}</th><td>${num(r.pieces)} ${m.unit[lang]}</td></tr>`).join('')}</tbody></table>`;
}
const moqRows = (f, lang) => f.moq.filter((k) => k !== 'byWidth').map((k) => moq[k][lang]);
// Spec rows for a family page, all from data; null facts keep a dashed placeholder.
function specRows(f, extra = []) {
  const rows = [['Fibre', sentence(fibre.en)]];
  if (f.weaves) rows.push(['Weaves', weaveText(f.weaves, 'en')]);
  if (f.reference) for (const r of f.reference) rows.push([r.label.en, refLine(r, 'en')]);
  else rows.push(['Weight', fill('g/m² to confirm')]);
  if (f.sizes) rows.push(['Sizes', sizeList(f.sizes, 'en')]);
  if (f.garmentSizes) rows.push(['Sizes', f.garmentSizes.join(', ')]);
  if (f.handTowel) rows.push(['Hand towels', cm(f.handTowel.size, 'en')]);
  rows.push(['Made to order', custom.en]);
  if (f.key !== 'poncho' && f.key !== 'ihram') rows.push(['Colour', colouring.en]);
  rows.push(...extra);
  rows.push(['Packing', packingText('en')]);
  const m = moqRows(f, 'en');
  if (m.length) rows.push(['Minimum order', m.map(sentence).join('; ')]);
  else if (!f.moq.includes('byWidth')) rows.push(['Minimum order', fill('minimum order to confirm')]);
  return rows;
}
const ruled = (rows) => `<dl class="ruled" style="margin-top: var(--space-lg)">
        ${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('\n        ')}
      </dl>`;

export const FAMILIES = [
  { slug: 'bath-towels', d: data('bath-towels'), name: 'Bath and face towels', for: 'Retail brands, hotels', card: ['c-bath-rail', 'Navy and rust damask jacquard bath towels with a woven border, hanging on a rail', '50% 40%'], page: ['c-bath-squares', 'A peach bath towel with a woven border of squares in orange, grey and charcoal', '50% 50%'],
    lead: 'Face, hand and bath towels in 100% cotton, yarn- or piece-dyed, with your border or logo.' },
  { slug: 'bathrobes', d: data('bathrobes'), name: 'Bathrobes', for: 'Retail brands, hotels, spas', card: ['robe-man-doorway', 'A man in a grey jacquard shawl-collar bathrobe standing in a doorway', '50% 30%'], page: ['robe-man-balcony', 'A man in a navy and teal patterned bathrobe on a balcony among plants', '50% 30%'],
    lead: 'Bathrobes in 100% cotton terry or velour, made to your design and label.' },
  { slug: 'hotel-towels', d: data('hotel-towels'), name: 'Hotel towels', for: 'Hotels, spas, distributors', card: ['stock-hotel-jacquard', 'White hotel towels with a woven border, folded in a stack', '50% 50%'], page: ['stock-hotel-bedside', 'White hotel towels with soap laid on a made bed', '50% 60%'],
    href: '/hotels/' },
  { slug: 'kitchen-towels', d: data('kitchen-towels'), name: 'Kitchen towels', for: 'Retail brands', card: ['c-kitchen-check', 'A green check kitchen towel with a woven border of mushrooms and ferns', '50% 45%'], page: ['kitchen-aloe-set', 'Aloe jacquard and checked waffle kitchen towels, one tied as a gift set, beside a stone teapot and cups', '38% 50%'],
    lead: 'Terry, waffle and flat-woven kitchen towels in 100% cotton, in your colours and design.' },
  { slug: 'beach-towels', d: data('beach-towels'), name: 'Beach towels', for: 'Retail brands, resorts', card: ['beach-sun-closeup', 'Close-up of a velour beach towel printed with an orange sun and footprints on pink', '50% 40%'], page: ['c-beach-ship', 'A lime velour beach towel printed with a lighthouse and ship wheel, over a chair by a pool', '50% 50%'],
    lead: 'Velour and terry beach towels in 100% cotton, in strong colours.' },
  { slug: 'pareo', d: data('pareo'), name: 'Pareo', for: 'Retail brands, resorts', card: ['pareo-lilac-fringe', 'A lilac and white striped pareo with aqua bands and knotted fringe, close up', '50% 50%'], page: ['pareo-pink-garden', 'A pink striped pareo hanging under a garden awning', '50% 40%'],
    lead: 'Pareo velour, pareo mix and jacquard pareo in 100% cotton, with fringed ends.',
    extra: [['Finish', fill('fringe and hem options')]] },
];
for (const f of FAMILIES) f.weaves = weaveText(f.d.weaves, 'en');
// The extra lines (PR10, PR11): long-standing products, new only to the site. They sit in the range grids with the six
// families. Ponchos: the three showroom shots (B71 on the card and page, B68 and B72 below it). Ihram has no photo yet
// (Q13), so its card and page show a marked placeholder tile.
export const NEW_LINES = [
  { slug: 'ponchos', d: data('poncho'), name: 'Ponchos', for: 'Retail brands, resorts', intake: ['B71', '50% 25%'], views: [['B68', '50% 25%'], ['B72', '50% 20%']],
    lead: 'Ponchos in 100% cotton, made to order in your design and colours.' },
  { slug: 'ihram', d: data('ihram'), name: 'Ihram', for: 'Distributors, Hajj and Umrah suppliers', ar: '/ar/products/ihram/', placeholder: true,
    lead: 'Ihram sets in 100% cotton for Hajj and Umrah, made to your specification.',
    extra: [['Pieces per set', fill('to confirm')]] },
];
for (const f of NEW_LINES) f.weaves = f.d.madeToOrder ? f.d.madeToOrder.en : 'To your specification';
// Each card carries its cloth's swatch, shown only on hover (styles.css, "family cards").
const famCard = (f, sizes = '(min-width: 90rem) 440px, (min-width: 60rem) 30vw, (min-width: 40rem) 50vw, 100vw') => (f.card
  ? real(f.card[0], f.card[1], { pos: f.card[2], sizes, tint: true })
  : f.intake ? intake(f.intake[0], 'en', { pos: f.intake[1], sizes, tint: true }) : placeholder('en', f.name));
export { famCard };
// Home hero: three close crops of woven cloth from the newer shoot, all in its bright kitchen light.
// One swatch for the group: the chef towel's orange.
export const M1_SIZES = '(min-width: 60rem) 28vw, 34vw';
const M23_SIZES = '(min-width: 60rem) 24vw, 34vw';
export const MOSAIC_EN = [
  'An orange waffle kitchen towel with a woven chef band in yellow, hanging',
  'A brown jacquard kitchen towel woven with olive branches and a bowl of olives',
  'A red jacquard kitchen towel woven with a teapot, hanging',
];
export const heroMosaic = (alts) => `<div class="hero__mosaic" data-tint="${swatch('c-chef')}">
      ${real('c-chef', alts[0], { cls: 'm m1', eager: 'lcp', pos: '50% 45%', sizes: M1_SIZES })}
      ${real('c-olive', alts[1], { cls: 'm m2', eager: true, pos: '50% 40%', sizes: M23_SIZES })}
      ${real('c-teapot', alts[2], { cls: 'm m3', eager: true, pos: '50% 30%', sizes: M23_SIZES })}
    </div>`;
export const famHref = (f) => f.href || `/products/${f.slug}/`;

// The mill chapter: four steps held on the teal band while the photos change (scroll.css). The photos are the
// mill's own: the dye house, a loom and the hemming line from the 2026 profile deck (intake A09, A15, A24), and a
// packed gift stack from the product shoot. The professional factory shoot replaces them when it comes. Below 60rem the band is a plain
// list and each step shows its own photo (the held stage's photos are not loaded there).
// 1956 with the old Sehely mark beside it, in one ink, as a heritage stamp (the alpha of the old logo, used as a mask).
export const sehelyStamp = (lang) => `<span class="stamp" role="img" aria-label="${lang === 'ar' ? 'شعار سهيلي للنسيج، الاسم الذي عُرف به المصنع لعقود' : 'The Sehely Textile mark, the name the mill went by for decades'}"></span>`;

// The full-width band: one woven band of citrus slices at large scale, with a woven label sewn over it.
const BAND = {
  en: { label: 'A woven band of orange citrus slices on orange terry', text: 'Woven, dyed and finished in El‑Mahalla El‑Kubra.', small: `${capacity.weaving.en}.` },
  ar: { label: 'شريط منسوج بشرائح البرتقال على تيري برتقالي', text: 'تُنسج وتُصبغ وتُجهّز في المحلة الكبرى.', small: `${capacity.weaving.ar}.` },
};
export function wovenBand(lang) {
  const t = BAND[lang];
  return `<section class="bleed bleed--band" aria-label="${t.label}">
  ${real('c-citrus-band', t.label, { cls: 'ph-bleed', pos: '50% 50%', sizes: '(min-width: 100rem) 1600px, 100vw' })}
  <div class="container"><div class="plate plate--label"><p>${t.text}</p><small>${t.small}</small></div></div>
</section>`;
}

// The steps follow the mill's own order (CA6): the dye house comes first, then the looms, then finishing and packing.
const ALL_WEAVES = ['terry', 'velour', 'waffle', 'flat', 'jacquard'];
const CHAPTER = {
  en: { h: 'What one mill controls', nav: 'Steps', lead: `${company.integrated.en}, in El-Mahalla El-Kubra.`,
    more: '<a class="link" href="/manufacturing/">See how it is made</a>',
    steps: [['Dyeing', `Yarn- or piece-dyed in our own ${num(capacity.dyeHouse.areaM2)} m² dye house, ${capacity.dyeHouse.tonsPerDay} tons a day.`], ['Weaving', `${capacity.looms.value} jacquard looms: ${weaveText(ALL_WEAVES, 'en').toLowerCase()}.`], ['Finishing', 'Sheared, washed, sewn and hemmed.'], ['Packing', 'Inspected, packed and shipped directly to you.']] },
  ar: { h: 'مصنع واحد يتحكم في كل المراحل', nav: 'المراحل', lead: `${company.integrated.ar} في المحلة الكبرى.`,
    more: '<a class="link" href="/manufacturing/" lang="en" hreflang="en">Manufacturing (English)</a>',
    steps: [['الصباغة', `صباغة الغزل أو القماش في مصبغتنا التي تبلغ مساحتها ${num(capacity.dyeHouse.areaM2)} م²، بطاقة ${capacity.dyeHouse.tonsPerDay} طناً يومياً.`], ['النسيج', `${capacity.looms.value} نول جاكار: ${weaveText(ALL_WEAVES, 'ar')}.`], ['التجهيز', 'قص الوبر والغسيل والخياطة والتقفيل.'], ['التغليف', 'فحص وتغليف وشحن إليك مباشرة.']] },
};
const CHAPTER_PICS = [['A09', '50% 50%'], ['A15', '50% 50%'], ['A24', '50% 60%'], ['c-banded-stack', '45% 40%']];
export function millChapter(lang) {
  const t = CHAPTER[lang];
  return `<section id="mill" class="band chapter" aria-labelledby="mill-h" data-chapter>
  <div class="container chapter__stage">
    <div class="chapter__text">
      <div class="head head--split"><h2 id="mill-h">${t.h}</h2><p class="lead">${t.lead}</p></div>
      <div class="chapter__nav" role="group" aria-label="${t.nav}">
        ${t.steps.map(([h], i) => `<button type="button" data-step aria-controls="mill-steps"${i ? '' : ' aria-current="step"'}>${i + 1} ${h}</button>`).join('\n        ')}
        <i class="chapter__thread" aria-hidden="true"></i>
      </div>
      <ol class="steps" id="mill-steps" style="--n: 4">
        ${t.steps.map(([h, p], i) => `<li>${real(CHAPTER_PICS[i][0], '', { cls: 'ph step__pic', pos: CHAPTER_PICS[i][1], sizes: '(min-width: 60rem) 1px, (min-width: 40rem) 45vw, 100vw' })}<h3>${h}</h3><p>${p}</p></li>`).join('\n        ')}
      </ol>
      <div class="chapter__rail" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <p class="chapter__more">${t.more}</p>
    </div>
    <div class="chapter__pics" aria-hidden="true">
      ${CHAPTER_PICS.map(([n, pos]) => real(n, '', { pos, sizes: '(min-width: 60rem) 60vw, 1px' })).join('\n      ')}
    </div>
  </div>
</section>`;
}

// Organization data: CO1–CO14, CE1–CE5 (hasCredential), PE5. Product data points at it by @id.
export const ORG_ID = SITE + '/#organization';
// Product data for one line (EN or AR). No offers: prices are quoted per order, so these are plain schema.org
// Product items, not merchant listings.
export function productLd({ name, description, path, image, category }, lang = 'en') {
  return { '@context': 'https://schema.org', '@type': 'Product', name, description, url: SITE + path, ...(image ? { image } : {}),
    category, material: lang === 'ar' ? fibre.ar : sentence(fibre.en), countryOfOrigin: { '@type': 'Country', name: lang === 'ar' ? 'مصر' : 'Egypt' },
    manufacturer: { '@type': 'Organization', '@id': ORG_ID, name: company.name.legal.en, url: SITE + '/' } };
}
export const ORG = {
  '@context': 'https://schema.org', '@type': 'Organization', '@id': ORG_ID, name: company.name.legal.en, alternateName: [company.name.short.en, company.name.short.ar, company.formerName.en, 'Sehely Textile'],
  url: SITE + '/', logo: SITE + '/assets/mark.png', foundingDate: String(company.founded),
  founder: { '@type': 'Person', name: company.founder.en },
  address: { '@type': 'PostalAddress', streetAddress: `Industrial Zone, ${company.address.street}`, addressLocality: company.address.locality, postalCode: company.address.postalCode, addressCountry: company.address.country },
  email, telephone: phones[0].e164,
  hasCredential: credentialsLd(),
  sameAs: ['https://www.linkedin.com/company/aktan-misr-textile-dyeing-s-a-e-sehely-textile-dyeing/', 'https://www.facebook.com/sehely'],
};

export const quoteCta = (q, label = 'Request a quote') => `<a class="btn btn--solid" href="/quote/${q ? '?' + q : ''}">${label}</a>`;

// The evidence table: certificates (CE1–CE5) and capacity are held; test standards wait for Q10.
export function evidenceRows(full) {
  const rows = [
    ['Fibre', `${sentence(fibre.en)}, all products`, 'ok', 'Confirmed by the mill'],
    ['Certificates', certText('en'), 'ok', 'Held by the mill'],
    ['Colour fastness', `Tested in our own lab; ${fill('test standard and results')}`, 'todo', 'To publish'],
    ['Wash durability', fill('tested wash cycles'), 'todo', 'To publish'],
    ['Capacity', `${capacity.looms.en}; ${capacity.weaving.en.charAt(0).toLowerCase() + capacity.weaving.en.slice(1)}; ${capacity.dyeHouse.en.charAt(0).toLowerCase() + capacity.dyeHouse.en.slice(1)}`, 'ok', 'Stated by the mill'],
  ];
  const use = full ? rows : rows.filter((r) => ['Fibre', 'Certificates', 'Colour fastness', 'Capacity'].includes(r[0]));
  return `<table class="evidence"><caption class="visually-hidden">What we can show buyers, and what is still to publish</caption>
<thead><tr><th scope="col">Item</th><th scope="col">What we can show</th><th scope="col">Status</th></tr></thead>
<tbody>${use.map(([a, b, s, l]) => `<tr><th scope="row">${a}</th><td>${b}</td><td><span class="status status--${s}">${l}</span></td></tr>`).join('')}</tbody></table>`;
}

const ALL_PRODUCTS = [...FAMILIES, ...NEW_LINES];
const CATEGORY = { bathrobes: 'Bathrobes', pareo: 'Pareo', poncho: 'Ponchos', ihram: 'Ihram garments' };
// "Bath and face towels" -> "Bath and Face Towels" for titles.
const titleCase = (s) => s.replace(/\b([a-z])(\w*)/g, (m, a, b) => (/^(and|in|of|or|for|from)$/.test(m) ? m : a.toUpperCase() + b));
// The eight-card grid: four across on wide screens (styles.css, .families--8).
export const FAM8 = '(min-width: 90rem) 330px, (min-width: 60rem) 23vw, 50vw';
const allWeaves = Object.keys(WEAVES);

export function pages() {
  const out = [];

  // ---------------- HOME ----------------
  {
    const p = newPage({ path: '/', lang: 'en', nav: '/', title: 'Egyptian Towel Manufacturer for Your Label | Aktan Misr',
      description: 'Egyptian towel manufacturer in El-Mahalla El-Kubra since 1956. Towels and bathrobes in 100% cotton under your label, woven, dyed and finished in our own mill.',
      alternates: { ar: '/ar/' }, ld: ORG, preload: ['c-chef', M1_SIZES], css: ['/assets/scroll.css'] });
    p.body = `
<section class="hero hero--mosaic" aria-labelledby="hero-h">
  <div class="container grid">
    <div class="hero__text">
      <h1 id="hero-h">Egyptian towel manufacturer for your label</h1>
      <p class="lead">Towels and bathrobes woven, dyed and finished for your brand since 1956.</p>
      <div class="hero__actions">${quoteCta('buyer=customer-label')}<a class="link" href="${CL.path.en}">How customer label works</a></div>
    </div>
    ${heroMosaic(MOSAIC_EN)}
  </div>
</section>

<section aria-labelledby="pl-h">
  <div class="container split">
    ${real('kitchen-hanging-trio', 'Three printed tea towels hanging on a rail above a stack of folded towels', { pos: '50% 0%', tint: true })}
    <div>
      <h2 id="pl-h">Your brand, made in our mill</h2>
      <p class="lead">Importers and retail brands send us a brief. We weave, dye, finish and pack it under their name.</p>
      <dl class="ruled ruled--pair" style="margin-top: var(--space-xl)">
        <div><dt>Design</dt><dd>Your artwork, drawn for our jacquard looms</dd></div>
        <div><dt>Colour</dt><dd>Matched in our own dye house and lab</dd></div>
        <div><dt>Label and packing</dt><dd>${packingText('en')}</dd></div>
      </dl>
      <div class="actions actions--repeat"><a class="link" href="${CL.path.en}">How customer label works</a></div>
    </div>
  </div>
</section>

${millChapter('en')}

<section aria-labelledby="range-h">
  <div class="container">
    <div class="head head--split"><h2 id="range-h">Eight families to start from</h2><p class="lead">Each one takes your design, colour and label.</p></div>
    <div class="families families--8">
      ${ALL_PRODUCTS.map((f) => `<a href="${famHref(f)}">${famCard(f, FAM8)}<h3>${f.name}</h3><p>${f.weaves}</p></a>`).join('\n      ')}
    </div>
  </div>
</section>

${wovenBand('en')}

<section class="field" aria-labelledby="ev-h">
  <div class="container field__grid">
    <div>
      <div class="head head--split"><h2 id="ev-h">The evidence buyers ask for</h2><p class="lead">What we can show today, and what we are preparing to publish.</p></div>
      <p><a class="link" href="/quality/">Quality and certificates</a></p>
    </div>
    <div class="sheet sheet--ev">${evidenceRows(false)}</div>
  </div>
</section>

<section aria-labelledby="buyers-h">
  <div class="container">
    <div class="head"><h2 id="buyers-h">Also for hotels and distributors</h2></div>
    <div class="buyers">
      <article>${real('stock-hotel-spa', 'Plush white hotel towels with a woven border, folded in a stack, close up', { pos: '50% 50%' })}<h3>Hotels and spas</h3><p>White or house-colour towels and robes, double stitched for laundering.</p><a class="link" href="/hotels/">Hotel towels</a></article>
      <article>${real('fair-stand-open', 'Racks of pareo and shelves of folded towels on the Aktan Misr trade-fair stand', { pos: '50% 50%' })}<h3>Distributors</h3><p>Catalogue lines or your own, in volume, from one mill.</p><a class="link" href="/distributors/">For distributors</a></article>
    </div>
  </div>
</section>

<section aria-labelledby="year-h">
  <div class="container year">
    <div class="year__mark"><p class="year__num" aria-hidden="true">1956</p>${sehelyStamp('en')}</div>
    <div><h2 id="year-h" class="visually-hidden">Since 1956</h2><p>Weaving in El‑Mahalla El‑Kubra since 1956, known for decades as Sehely Textile.</p><a class="link" href="/about/">About the mill</a></div>
  </div>
</section>`;
    out.push(p);
  }

  // ---------------- CUSTOMER LABEL (was /private-label/, PR18) ----------------
  {
    const p = newPage({ path: CL.path.en, lang: 'en', nav: CL.path.en, title: 'Customer Label Towels from an Egyptian Mill | Aktan Misr',
      description: 'Customer-label (private label) towels and bathrobes in 100% cotton from a vertical mill in Egypt: your design, colour, label and packing.',
      alternates: { ar: CL.path.ar }, crumbs: [['Home', '/'], ['Customer label', CL.path.en]] });
    p.body = `${pageHead('Towels under your label', `Towels and bathrobes made to your brief, woven, dyed and packed in our own mill. ${CL.alsoCalled.en}`, p.crumbs)}

<section class="s-s" aria-labelledby="how-h">
  <div class="container">
    <div class="head head--split"><h2 id="how-h">How customer label works</h2><p class="lead">From your brief to a packed container, in six steps.</p></div>
    <ol class="steps" style="--n: 3">
      <li><h3>Brief</h3><p>Product, size, weight, colour, quantity and market.</p></li>
      <li><h3>Design</h3><p>${capacity.graphics.en}.</p></li>
      <li><h3>Lab dip and sample</h3><p>Your shade matched in our dye house and lab; samples in under ${terms.samples.days} working days.</p></li>
      <li><h3>Approval</h3><p>You approve the sample, shade and label before production.</p></li>
      <li><h3>Production</h3><p>Woven, dyed and finished in one mill; lead time ${orFill(terms.leadTime, 'production lead time')}.</p></li>
      <li><h3>Label, pack and ship</h3><p>${packingText('en')}; ${terms.shipping.en.charAt(0).toLowerCase() + terms.shipping.en.slice(1)}.</p></li>
    </ol>
    <p style="margin-top: var(--space-xl)">${quoteCta('buyer=customer-label', 'Send us your brief')}</p>
  </div>
</section>

<section aria-labelledby="spec-h">
  <div class="container split">
    <div>
      <h2 id="spec-h">What you can specify</h2>
      <p class="lead">Every line is yours to set. Dashed items are details we are confirming.</p>
      <dl class="ruled" style="margin-top: var(--space-xl)">
        <div><dt>Products</dt><dd>${listText(ALL_PRODUCTS.map((f, i) => (i ? f.name.toLowerCase() : f.name)), 'en')}</dd></div>
        <div><dt>Fibre</dt><dd>${sentence(fibre.en)}</dd></div>
        <div><dt>Weave</dt><dd>${weaveText(allWeaves, 'en')}</dd></div>
        <div><dt>Size and weight</dt><dd>${custom.en}</dd></div>
        <div><dt>Colour</dt><dd>${colourCopy.en}</dd></div>
        <div><dt>Design</dt><dd>Your logo or pattern woven in jacquard</dd></div>
        <div><dt>Label and packing</dt><dd>${packingText('en')}</dd></div>
      </dl>
      <div class="actions">${quoteCta('buyer=customer-label', 'Start a customer-label quote')}<a class="link" href="/catalogue/">Catalogue</a></div>
    </div>
    ${real('kitchen-orange-chef', 'Two orange jacquard kitchen towels with a woven chef motif, hanging on hooks', { pos: '50% 40%', tint: true })}
  </div>
</section>

<section aria-labelledby="moq-h">
  <div class="container split" style="align-items: start">
    <div><h2 id="moq-h">Minimum orders</h2><p class="lead">${sentence(moq.bathrobe.en.replace('pieces', 'bathrobes'))}; ${moq.pieceDyed.en}; Ihram ${moq.ihram.en}.</p></div>
    ${moqTable('en')}
  </div>
</section>

<section aria-labelledby="ev-h">
  <div class="container">
    <div class="head head--split"><h2 id="ev-h">Evidence for your compliance file</h2><p class="lead">What we can show today, and what we are preparing to publish.</p></div>
    ${evidenceRows(false)}
    <p style="margin-top: var(--space-lg)"><a class="link" href="/quality/">Quality and certificates</a></p>
  </div>
</section>

<section aria-labelledby="faq-h">
  <div class="container split" style="align-items: start">
    <div><h2 id="faq-h">Questions brands ask first</h2></div>
    <div class="faq">
      <details><summary>What is your minimum order?</summary><div><p>It depends on the towel width: from ${num(moq.byWidth.rows[0].pieces)} pieces at ${moq.byWidth.rows[0].width.en} down to ${num(moq.byWidth.rows.at(-1).pieces)} for jumbo sizes. Bathrobes: ${moq.bathrobe.en}. Piece-dyed lines: ${moq.pieceDyed.en.replace(' (piece-dyed)', '')}.</p></div></details>
      <details><summary>Can you weave our logo into the towel?</summary><div><p>Yes. Our graphic department redraws your artwork for the jacquard looms, as a border or an all-over design.</p></div></details>
      <details><summary>How do you match our colour?</summary><div><p>${colourCopy.en} You approve a lab dip before production.</p></div></details>
      <details><summary>What are the towels made of?</summary><div><p>Every product is ${fibre.en}. Our certificates are listed on the <a href="/quality/">Quality page</a>.</p></div></details>
      <details><summary>Which markets do you ship to?</summary><div><p>${company.markets.en}. ${terms.shipping.en}.</p></div></details>
    </div>
  </div>
</section>
`;
    out.push(p);
  }

  // ---------------- PRODUCTS ----------------
  {
    const p = newPage({ path: '/products/', lang: 'en', nav: '/products/', title: '100% Cotton Towels and Bathrobes: the Range | Aktan Misr',
      description: 'Towels and bathrobes in 100% cotton from an Egyptian mill: bath, hotel, kitchen and beach towels, bathrobes, pareo, ponchos and Ihram, to your design.',
      crumbs: [['Home', '/'], ['Products', '/products/']] });
    p.body = `${pageHead('Eight families, one cotton', `Every family is ${fibre.en} and takes your design, colour and label. ${custom.en}.`, p.crumbs)}
<section class="s-s" aria-labelledby="fam-h">
  <div class="container">
    <h2 id="fam-h" class="visually-hidden">Product families</h2>
    <div class="families families--8">
      ${ALL_PRODUCTS.map((f) => `<a href="${famHref(f)}">${famCard(f, FAM8)}<h3>${f.name}</h3><p>${f.weaves}</p></a>`).join('\n      ')}
    </div>
  </div>
</section>
<section aria-labelledby="cmp-h">
  <div class="container">
    <div class="head"><h2 id="cmp-h">Compare and specify</h2></div>
    <table class="range"><caption class="visually-hidden">Product families with weaves and buyers</caption>
      <thead><tr><th scope="col">Family</th><th scope="col">Weaves</th><th scope="col">For</th><th scope="col"><span class="visually-hidden">Action</span></th></tr></thead>
      <tbody>${ALL_PRODUCTS.map((f) => `<tr><th scope="row"><a href="${famHref(f)}">${f.name}</a></th><td>${f.weaves}</td><td>${f.for}</td><td><a class="link" href="/quote/?product=${f.d.key}">Specify<span class="visually-hidden"> ${f.name.toLowerCase()}</span></a></td></tr>`).join('')}</tbody>
    </table>
    <p style="margin-top: var(--space-xl)">${colourCopy.en}</p>
  </div>
</section>`;
    out.push(p);
  }

  // ---------------- PRODUCT DETAIL PAGES ----------------
  for (const f of [...FAMILIES.filter((x) => !x.href), ...NEW_LINES]) {
    const path = `/products/${f.slug}/`;
    const p = newPage({ path, lang: 'en', nav: '/products/', title: `${titleCase(f.name)} in 100% Cotton from Egypt | Aktan Misr`, ld: productLd({ name: f.name, description: f.lead, path, category: CATEGORY[f.d.key] || 'Towels', image: f.page ? photoUrl(f.page[0]) : f.intake ? photoUrl(f.intake[0]) : undefined }),
      description: `${f.lead} Made by a vertical mill in El-Mahalla El-Kubra, Egypt.`,
      alternates: f.ar ? { ar: f.ar } : {}, crumbs: [['Home', '/'], ['Products', '/products/'], [f.name, path]] });
    const rows = specRows(f.d, f.extra);
    const spec = `<h2 id="sp-h">Specification</h2>
      ${ruled(rows)}
      ${f.d.moq.includes('byWidth') ? `<h3 style="margin-top: var(--space-xl)">Minimum order by towel width</h3>${moqTable('en')}` : ''}
      <div class="actions">${quoteCta('product=' + f.d.key, `Request a quote for ${f.name.toLowerCase()}`)}<a class="link" href="${CL.path.en}">How customer label works</a></div>`;
    const lead = f.page ? real(f.page[0], f.page[1], { pos: f.page[2], eager: 'lcp', tint: true })
      : f.intake ? intake(f.intake[0], 'en', { pos: f.intake[1], eager: 'lcp', tint: true })
      : f.placeholder ? placeholder('en', f.name) : '';
    p.body = `${pageHead(f.name, f.lead, p.crumbs)}
<section class="s-s" aria-labelledby="sp-h">
  ${lead ? `<div class="container split">
    ${lead}
    <div>
      ${spec}
    </div>
  </div>` : `<div class="container"><div class="spec-solo">
      ${spec}
  </div></div>`}
</section>${f.views ? `
<section aria-label="${f.name}: more views">
  <div class="container">
    <div class="pair">
      ${f.views.map(([id, pos]) => intake(id, 'en', { pos, sizes: '(min-width: 90rem) 640px, 50vw' })).join('\n      ')}
    </div>
  </div>
</section>` : ''}
<section aria-labelledby="more-h">
  <div class="container">
    <div class="head"><h2 id="more-h">Other families</h2></div>
    <div class="families">
      ${FAMILIES.filter((x) => x !== f).slice(0, 3).map((x) => `<a href="${famHref(x)}">${famCard(x)}<h3>${x.name}</h3><p>${x.weaves}</p></a>`).join('\n      ')}
    </div>
  </div>
</section>`;
    out.push(p);
  }

  // ---------------- HOTELS ----------------
  {
    const h = data('hotel-towels');
    const p = newPage({ path: '/hotels/', lang: 'en', nav: '/hotels/', title: 'Hotel Towels Supplier in Egypt, 100% Cotton | Aktan Misr',
      description: 'Hotel towels and bathrobes in 100% cotton, white or dyed to your house colours, double stitched for laundering. Direct from a mill in El-Mahalla El-Kubra.',
      crumbs: [['Home', '/'], ['Hotels', '/hotels/']],
      ld: productLd({ name: 'Hotel towels', description: 'Hotel towels and bathrobes in 100% cotton, white or dyed to your house colours, double stitched for laundering.', path: '/hotels/', category: 'Towels', image: photoUrl('stock-hotel-jacquard') }) });
    p.body = `${pageHead('Hotel towels from the mill', 'White or house-colour towels and robes, double stitched to last through laundering.', p.crumbs)}
<section class="s-s" aria-labelledby="ht-h">
  <div class="container split">
    ${real('stock-hotel-jacquard', 'White hotel towels with a woven border, folded in a stack', { pos: '50% 50%', eager: 'lcp', tint: true })}
    <div>
      <h2 id="ht-h">What hotels specify</h2>
      <dl class="ruled" style="margin-top: var(--space-lg)">
        <div><dt>Fibre</dt><dd>${sentence(fibre.en)}</dd></div>
        <div><dt>Colour</dt><dd>White, or dyed to your house colours</dd></div>
        <div><dt>Make</dt><dd>Double-stitched hems; ${h.border.en.charAt(0).toLowerCase() + h.border.en.slice(1)}</dd></div>
        <div><dt>Items</dt><dd>Towels and bathrobes, in ${sizeList(h.sizes, 'en')}</dd></div>
        <div><dt>Weight</dt><dd>${h.reference.map((r) => `${r.label.en}: ${refLine(r, 'en')}`).join('; ')}. ${custom.en}.</dd></div>
        <div><dt>Wash durability</dt><dd>${fill('tested wash cycles')}</dd></div>
        <div><dt>Minimum order</dt><dd>By towel width, from ${num(moq.byWidth.rows.at(-1).pieces)} to ${num(moq.byWidth.rows[0].pieces)} pieces; bathrobes ${moq.bathrobe.en}</dd></div>
      </dl>
      <div class="actions">${quoteCta('buyer=hotel&product=hotel-towels', 'Request a hotel quote')}</div>
    </div>
  </div>
</section>
<section aria-labelledby="hfaq-h">
  <div class="container split" style="align-items: start">
    <div><h2 id="hfaq-h">Questions hotels ask</h2></div>
    <div class="faq">
      <details><summary>Will a reorder match the first delivery?</summary><div><p>Weaving, dyeing and finishing happen in one mill, with our own lab and colour control, so shade and construction are controlled in one place. ${fill('how specs and lab dips are kept for reorders')}</p></div></details>
      <details><summary>Can you add our logo?</summary><div><p>Yes, woven as a jacquard border.</p></div></details>
      <details><summary>Do you supply through a local distributor?</summary><div><p>${terms.shipping.en}. ${fill('distributor supply, by market')}</p></div></details>
    </div>
  </div>
</section>`;
    out.push(p);
  }

  // ---------------- DISTRIBUTORS ----------------
  {
    const p = newPage({ path: '/distributors/', lang: 'en', nav: '', title: 'Wholesale Towels for Distributors, from Egypt | Aktan Misr',
      description: 'Wholesale 100% cotton towels, bathrobes, kitchen and beach towels for distributors: catalogue lines or your own, in volume, from one mill in Egypt.',
      crumbs: [['Home', '/'], ['Distributors', '/distributors/']] });
    p.body = `${pageHead('Wholesale towels for distributors', 'Catalogue lines or your own, in volume, from one mill.', p.crumbs)}
<section class="s-s" aria-labelledby="ds-h">
  <div class="container split">
    ${real('fair-stand-racks', 'Two racks of printed pareo and a pink flamingo pareo on the wall of the Aktan Misr trade-fair stand', { pos: '50% 50%', eager: 'lcp', tint: true })}
    <div>
      <h2 id="ds-h">What distributors get</h2>
      <dl class="ruled" style="margin-top: var(--space-lg)">
        <div><dt>Range</dt><dd>Eight families: bath and face, bathrobes, hotel, kitchen and beach towels, pareo, ponchos and Ihram</dd></div>
        <div><dt>Lines</dt><dd>Our catalogue designs, or your own</dd></div>
        <div><dt>Volume</dt><dd>${capacity.weaving.en}; ${capacity.dyeHouse.en.charAt(0).toLowerCase() + capacity.dyeHouse.en.slice(1)}</dd></div>
        <div><dt>Minimum order</dt><dd>By towel width, from ${num(moq.byWidth.rows.at(-1).pieces)} to ${num(moq.byWidth.rows[0].pieces)} pieces</dd></div>
        <div><dt>Shipping</dt><dd>${terms.shipping.en}</dd></div>
        <div><dt>Lead time</dt><dd>${orFill(terms.leadTime, 'lead time for catalogue lines')}</dd></div>
        <div><dt>Terms</dt><dd>${orFill(terms.payment, 'payment and delivery terms')}</dd></div>
      </dl>
      <div class="actions">${quoteCta('buyer=distributor', 'Request a distributor quote')}<a class="link" href="/catalogue/">Catalogue</a></div>
    </div>
  </div>
</section>`;
    out.push(p);
  }

  // ---------------- MANUFACTURING ----------------
  {
    const p = newPage({ path: '/manufacturing/', lang: 'en', nav: '/manufacturing/', title: 'Egyptian Towel Factory: How Our Towels Are Made | Aktan Misr',
      description: `From yarn to packed carton in one mill in El-Mahalla El-Kubra: our own dye house, warping, ${capacity.looms.value} jacquard looms, shearing, washing, sewing and packing.`,
      crumbs: [['Home', '/'], ['Manufacturing', '/manufacturing/']] });
    // One department per row, in the mill's own order (CA6): a large photo, and beside it the text and spec rows in a
    // sticky column. The photo is the department's first ruled factory photo (data/company.mjs, departments).
    const stage = (n, d, h, text, facts) => `
<section class="stage${n === 1 ? ' s-s' : ''}" aria-labelledby="m${n}-h">
  <div class="container stage__row">
    ${intake(d.photo[0], 'en', { cls: 'ph stage__pic', pos: POS[d.key] || '50% 50%', sizes: '(min-width: 90rem) 760px, (min-width: 60rem) 55vw, 100vw', eager: n === 1 ? 'lcp' : false })}
    <div class="stage__text"><p class="stage__n" aria-hidden="true">${String(n).padStart(2, '0')}</p><h2 id="m${n}-h">${h}</h2><p class="lead">${text}</p>${facts ? `<dl class="ruled">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}</div>
  </div>
</section>`;
    const POS = { warping: '60% 50%', shearing: '45% 50%', prewash: '60% 50%', confection: '50% 40%' };
    const FACTS = {
      dyeing: [['Dye house', `${num(capacity.dyeHouse.areaM2)} m², ${capacity.dyeHouse.tonsPerDay} tons a day`], ['Batches', '200 kg to 1 ton'], ['Methods', 'Yarn-dyed and piece-dyed'], ['Lab', capacity.lab.en], ['Commission dyeing', capacity.commission.en]],
      warping: [['Yarn', `${sentence(fibre.en)}`], ['Yarn counts', fill('to confirm')]],
      weaving: [['Looms', capacity.looms.en], ['Weaving capacity', `About ${capacity.weaving.tonsPerDay} tons a day`], ['Weaves', weaveText(allWeaves, 'en')], ['Design', capacity.graphics.en]],
      shearing: [['Output', capacity.shearing.en]],
      prewash: null,
      confection: [['Packing', packingText('en')], ['Inspection method', fill('to confirm')]],
    };
    p.body = `${pageHead('From yarn to packed carton, in one mill', `${company.integrated.en}, in El-Mahalla El-Kubra.`, p.crumbs)}
${departments.map((d, i) => stage(i + 1, d, d.name.en, d.line.en, FACTS[d.key])).join('\n')}`;
    out.push(p);
  }

  // ---------------- QUALITY ----------------
  {
    const p = newPage({ path: '/quality/', lang: 'en', nav: '/quality/', title: 'Quality and Certificates: Towels from Egypt | Aktan Misr',
      description: `Aktan Misr mill certificates: ${certText('en')}. Our own lab and colour control.`,
      ld: { ...ORG }, crumbs: [['Home', '/'], ['Quality', '/quality/']] });
    p.body = `${pageHead('The evidence buyers ask for', 'What we can show today, and what we are preparing to publish. We list nothing we cannot back.', p.crumbs)}
<section class="s-s" aria-labelledby="cert-h">
  <div class="container split" style="align-items: start">
    <div><h2 id="cert-h">Certificates</h2><p class="lead">Held by the mill and listed here as text.</p></div>
    <dl class="ruled">
      ${published.map((c) => `<div><dt>${c.key === 'egyptian-cotton' ? 'Licence' : 'Certificate'}</dt><dd>${esc(c.name.en)}</dd></div>`).join('\n      ')}
    </dl>
  </div>
</section>
<section aria-labelledby="evq-h">
  <div class="container">
    <div class="head"><h2 id="evq-h">Evidence</h2></div>
    ${evidenceRows(true)}
    <p style="margin-top: var(--space-xl)">Need a document for your compliance file? <a class="link" href="/quote/?buyer=customer-label">Ask export sales</a></p>
  </div>
</section>`;
    out.push(p);
  }

  // ---------------- ABOUT ----------------
  {
    const p = newPage({ path: '/about/', lang: 'en', nav: '/about/', title: 'About Aktan Misr, previously Sehely Textile, since 1956',
      description: 'Aktan Misr Textile & Dyeing, known for decades as Sehely Textile, has woven towels in El-Mahalla El-Kubra since 1956 and exports to Europe and the USA.',
      crumbs: [['Home', '/'], ['About', '/about/']] });
    const team = people.exportTeam;
    p.body = `${pageHead('Weaving towels in El-Mahalla El-Kubra since 1956', `Known for decades as Sehely Textile; today ${esc(company.name.legal.en)}`, p.crumbs)}
<section class="s-s" aria-labelledby="hist-h">
  <div class="container year">
    <div class="year__mark"><p class="year__num" aria-hidden="true">1956</p>${sehelyStamp('en')}</div>
    <div class="prose">
      <h2 id="hist-h" class="visually-hidden">History</h2>
      <p>The mill began weaving in El-Mahalla El-Kubra, Egypt’s textile city. ${company.foundingLine.en} It has been ${company.family.en.toLowerCase()}.</p>
      <p>Today it is ${company.standing.en.charAt(0).toLowerCase() + company.standing.en.slice(1)}: ${capacity.looms.en}, ${capacity.weaving.en.charAt(0).toLowerCase() + capacity.weaving.en.slice(1)}, and ${capacity.dyeHouse.en.charAt(0).toLowerCase() + capacity.dyeHouse.en.slice(1)}, on ${company.site.en.charAt(0).toLowerCase() + company.site.en.slice(1)}.</p>
      <p>${company.integrated.en}. ${company.markets.en}.</p>
      <p>It exhibited at Heimtextil, Frankfurt, in 2025 and 2026.</p>
    </div>
  </div>
</section>
<section aria-labelledby="people-h">
  <div class="container split" style="align-items: start">
    <div><h2 id="people-h">The people</h2><p class="lead">A family business, run by its board, with one team for customers and export.</p></div>
    <dl class="ruled">
      ${people.board.map((b) => `<div><dt>${b.role.en}</dt><dd>${b.name.en}</dd></div>`).join('\n      ')}
      <div><dt>${team.name.en}</dt><dd>${team.manager.en} (manager), with ${listText(team.members.map((m) => m.en), 'en')}</dd></div>
    </dl>
  </div>
</section>
<section aria-label="The mill at a trade fair">
  <div class="container">
    <div class="pair">
      ${real('fair-stand-open', 'The Aktan Misr stand at Heimtextil: racks of pareo, tables and shelves of towels', { pos: '50% 50%', sizes: '(min-width: 90rem) 640px, 50vw', tint: true })}
      ${real('fair-stand-racks', 'Racks of printed pareo and a flamingo pareo on the stand wall', { pos: '50% 50%', sizes: '(min-width: 90rem) 640px, 50vw' })}
    </div>
  </div>
</section>`;
    out.push(p);
  }

  // ---------------- CATALOGUE ----------------
  {
    const p = newPage({ path: '/catalogue/', lang: 'en', nav: '', title: 'Towel Catalogue (PDF) | Aktan Misr',
      description: 'Download the Aktan Misr catalogue: every towel, bathrobe and pareo family with sizes, weights and weaves, in 100% cotton.',
      crumbs: [['Home', '/'], ['Catalogue', '/catalogue/']] });
    p.body = `${pageHead('The catalogue', 'Every family with sizes, weights and weaves in one file. No form to fill in.', p.crumbs)}
<section class="s-s" aria-labelledby="dl-h">
  <div class="container"><div class="cat">${real('c-colour-stack', 'A folded stack of waffle kitchen towels in cream, yellow and green', { pos: '50% 50%', eager: 'lcp' })}<div><h2 id="dl-h">Aktan Misr catalogue</h2><p>${fill('PDF to supply, with its size and date')}</p><div class="actions" style="justify-content: flex-start; margin-top: var(--space-lg)"><button class="btn" type="button" disabled>Download the PDF</button>${quoteCta('')}</div></div></div></div>
</section>`;
    out.push(p);
  }

  // ---------------- QUOTE ----------------
  {
    const p = newPage({ path: '/quote/', lang: 'en', nav: '/quote/', title: 'Request a Towel Quote from the Mill | Aktan Misr', description: 'Build a specification for towels, bathrobes, pareo, ponchos or Ihram in 100% cotton and send it to export sales.',
      alternates: { ar: '/ar/quote/' }, crumbs: [['Home', '/'], ['Request a quote', '/quote/']] });
    p.body = `${pageHead('Request a quote', `Choose what you need; the specification fills in as you go. Export sales replies by email. ${terms.samples.en}.`, p.crumbs)}
<section class="s-s" aria-label="Quote request">
  <div class="container quote">
    ${quoteForm('en')}
  </div>
</section>`;
    out.push(p);
  }

  // ---------------- CONTACT ----------------
  {
    const p = newPage({ path: '/contact/', lang: 'en', nav: '', title: 'Contact Aktan Misr, El-Mahalla El-Kubra, Egypt', description: 'Contact Aktan Misr Textile & Dyeing: export sales, customer service, procurement and HR; phone, email, hours and mill visits in El-Mahalla El-Kubra.',
      crumbs: [['Home', '/'], ['Contact', '/contact/']] });
    p.body = `${pageHead('Contact', 'For prices and samples, the quote form reaches export sales fastest.', p.crumbs)}
<section class="s-s" aria-labelledby="ct-h">
  <div class="container split" style="align-items: start">
    <div><h2 id="ct-h">The mill</h2><div class="actions">${quoteCta('')}</div></div>
    <dl class="ruled">
      <div><dt>Address</dt><dd>${esc(company.address.en)}</dd></div>
      <div><dt>Phone</dt><dd>${phones.map((t) => `<a href="tel:${t.e164}" dir="ltr">${t.display}</a>`).join('<br>')}</dd></div>
      <div><dt>Email</dt><dd>${mailto(email)}</dd></div>
      <div><dt>Hours</dt><dd>${hours.en}${hours.days ? '' : `; ${fill('working days')}`}</dd></div>
      <div><dt>Mill visits and samples</dt><dd>${visits.en}</dd></div>
    </dl>
  </div>
</section>
<section aria-labelledby="dir-h">
  <div class="container">
    <div class="head head--split"><h2 id="dir-h">Departments</h2><p class="lead">Write to the team you need. Until a department has its own address, the general email reaches it.</p></div>
    <table class="evidence"><caption class="visually-hidden">Departments with their email and WhatsApp</caption>
      <thead><tr><th scope="col">Department</th><th scope="col">Email</th><th scope="col">WhatsApp</th></tr></thead>
      <tbody>${directory.map((d) => `<tr><th scope="row">${d.name.en}</th><td>${d.email ? mailto(d.email) : fill('department email')}</td><td>${d.whatsapp ? `<a href="https://wa.me/${d.whatsapp.replace(/\D/g, '')}" dir="ltr">${d.whatsapp}</a>` : fill('WhatsApp number')}</td></tr>`).join('')}</tbody>
    </table>
    <p style="margin-top: var(--space-lg)">${people.exportTeam.name.en}: ${people.exportTeam.manager.en} (manager), ${listText(people.exportTeam.members.map((m) => m.en), 'en')}.</p>
  </div>
</section>`;
    out.push(p);
  }

  // ---------------- PRIVACY ----------------
  {
    const p = newPage({ path: '/privacy/', lang: 'en', nav: '', title: 'Privacy Policy | Aktan Misr', description: 'How Aktan Misr handles the details you send through the quote form.', crumbs: [['Home', '/'], ['Privacy', '/privacy/']] });
    p.body = `${pageHead('Privacy', 'Draft for review before launch.', p.crumbs)}
<section class="s-s"><div class="container prose">
  <p>${fill('Privacy notice to be written and approved by the company before launch: controller details, what the quote form collects, why, how long it is kept, who receives it, and how to ask for deletion.')}</p>
</div></section>`;
    out.push(p);
  }

  // ---------------- 404 ----------------
  {
    const p = newPage({ path: '/404.html', lang: 'en', nav: '', title: 'Page not found | Aktan Misr', description: 'This page does not exist.' });
    p.body = `${pageHead('This page is not here', 'It may have moved when the site was rebuilt.')}
<section class="s-s"><div class="container"><p><a class="link" href="/">Home</a> <a class="link" href="/products/" style="margin-inline-start: var(--space-lg)">Products</a> <a class="link" href="/quote/" style="margin-inline-start: var(--space-lg)">Request a quote</a></p></div></section>`;
    out.push(p);
  }

  return out;
}

// The spec-builder quote form (C's structure). Works without script as a plain form.
export function quoteForm(lang) {
  const ar = lang === 'ar';
  const L = ar ? {
    s1: 'ما الذي تحتاجه', buyer: 'نوع المشتري', pl: 'علامة تجارية (علامة العميل)', hotel: 'فندق أو منتجع', dist: 'موزع أو تاجر جملة',
    product: 'المنتج', weave: 'النسيج', colour: 'اللون', white: 'أبيض', dyed: 'مصبوغ حسب درجتك', multi: 'عدة ألوان',
    branding: 'العلامة والتغليف', jac: 'شعار جاكار',
    qty: 'الكمية لكل تصميم', qtyHint: 'قطع تقريبية', when: 'موعد التسليم المطلوب', market: 'بلد البيع',
    s2: 'بياناتك', name: 'الاسم', company: 'الشركة', email: 'البريد الإلكتروني', phone: 'الهاتف أو واتساب (اختياري)', msg: 'ملاحظات (اختياري)',
    consent: 'أوافق على أن يستخدم قسم التصدير هذه البيانات للرد على طلبي.', send: 'أرسل المواصفات',
    sheet: 'مواصفاتك', sheetHint: 'تمتلئ أثناء الاختيار.', choose: 'اختر',
    required: 'هذا الحقل مطلوب.', emailBad: 'أدخل بريداً إلكترونياً صحيحاً.', notSent: 'لم يُرسل شيء: النموذج غير متصل بعد. سيتم ربطه عند الإطلاق.',
    fix: 'بعض البيانات ناقصة. راجع الحقول المحددة.',
  } : {
    s1: 'What you need', buyer: 'You are', pl: 'A brand (customer label)', hotel: 'A hotel or resort', dist: 'A distributor or wholesaler',
    product: 'Products', weave: 'Weave', colour: 'Colour', white: 'White', dyed: 'Dyed to your shade', multi: 'Several colours',
    branding: 'Label and packing', jac: 'Jacquard logo',
    qty: 'Quantity per design', qtyHint: 'Approximate pieces', when: 'Delivery wanted by', market: 'Country you sell in',
    s2: 'Your details', name: 'Name', company: 'Company', email: 'Work email', phone: 'Phone or WhatsApp (optional)', msg: 'Anything else (optional)',
    consent: 'I agree that export sales may use these details to reply to my request.', send: 'Send the specification',
    sheet: 'Your specification', sheetHint: 'Fills in as you choose.', choose: 'Choose',
    required: 'This field is required.', emailBad: 'Enter a valid email address.', notSent: 'Nothing was sent: this form is not connected yet. It will be wired to export sales at launch.',
    fix: 'Some details are missing. Check the marked fields.',
  };
  // Products and weaves come from site/data (no dobby: PR14); keys match the product pages' ?product= links.
  const PRODUCTS = DATA.map((d) => [d.key, ar ? d.name.ar : [...FAMILIES, ...NEW_LINES].find((f) => f.d === d).name]);
  const WEAVES_ = Object.entries(WEAVES).map(([k, w]) => [k, w[lang]]);
  const chips = (name, items, type = 'checkbox') => `<div class="chips">${items.map(([v, l], i) => `<input type="${type}" id="${name}-${v}" name="${name}" value="${v}"><label for="${name}-${v}">${l}</label>`).join('')}</div>`;
  const qtys = ar ? ['أقل من 1,000', '1,000 إلى 5,000', '5,000 إلى 20,000', 'أكثر من 20,000'] : ['Under 1,000', '1,000 to 5,000', '5,000 to 20,000', 'Over 20,000'];
  return `<form class="form" data-quote novalidate action="#" method="post" aria-describedby="form-status"
  data-msg-required="${L.required}" data-msg-email="${L.emailBad}" data-msg-notsent="${L.notSent}" data-msg-fix="${L.fix}">
  <h2>${L.s1}</h2>
  <fieldset class="full" data-required id="fs-buyer"><legend>${L.buyer}</legend>${chips('buyer', [['customer-label', L.pl], ['hotel', L.hotel], ['distributor', L.dist]], 'radio')}<p class="error" id="err-buyer"></p></fieldset>
  <fieldset class="full" data-required id="fs-product"><legend>${L.product}</legend>${chips('product', PRODUCTS)}<p class="error" id="err-product"></p></fieldset>
  <fieldset class="full"><legend>${L.weave}</legend>${chips('weave', WEAVES_)}</fieldset>
  <fieldset class="full"><legend>${L.colour}</legend>${chips('colour', [['white', L.white], ['dyed', L.dyed], ['multi', L.multi]], 'radio')}</fieldset>
  <fieldset class="full"><legend>${L.branding}</legend>${chips('branding', [['jacquard-logo', L.jac], ...packing.map((x) => [x.key, x[lang]])])}</fieldset>
  <div class="field"><label for="qty">${L.qty}</label><select id="qty" name="quantity"><option value="">${L.choose}</option>${qtys.map((q) => `<option>${q}</option>`).join('')}</select><p class="hint">${L.qtyHint}</p></div>
  <div class="field"><label for="when">${L.when}</label><input id="when" name="delivery" type="month"><p class="error"></p></div>
  <div class="field full"><label for="market">${L.market}</label><input id="market" name="market" autocomplete="country-name"><p class="error"></p></div>
  <h2>${L.s2}</h2>
  <div class="field"><label for="name">${L.name}</label><input id="name" name="name" autocomplete="name" required aria-describedby="err-name"><p class="error" id="err-name"></p></div>
  <div class="field"><label for="company">${L.company}</label><input id="company" name="company" autocomplete="organization" required aria-describedby="err-company"><p class="error" id="err-company"></p></div>
  <div class="field"><label for="email">${L.email}</label><input id="email" name="email" type="email" autocomplete="email" required aria-describedby="err-email" dir="ltr"><p class="error" id="err-email"></p></div>
  <div class="field"><label for="phone">${L.phone}</label><input id="phone" name="phone" type="tel" autocomplete="tel" dir="ltr"><p class="error"></p></div>
  <div class="field full"><label for="msg">${L.msg}</label><textarea id="msg" name="message"></textarea></div>
  <div class="full"><label class="consent"><input type="checkbox" name="consent" required id="consent" aria-describedby="err-consent"><span>${L.consent}</span></label><p class="error" id="err-consent"></p></div>
  <div class="full form-actions"><button class="btn btn--solid" type="submit">${L.send}</button><p class="form-status" id="form-status" role="status"></p></div>
</form>
<aside class="sheet" aria-labelledby="sheet-h">
  <h2 id="sheet-h">${L.sheet}</h2>
  <dl data-sheet>
    <div><dt>${L.buyer}</dt><dd data-for="buyer"></dd></div>
    <div><dt>${L.product}</dt><dd data-for="product"></dd></div>
    <div><dt>${L.weave}</dt><dd data-for="weave"></dd></div>
    <div><dt>${L.colour}</dt><dd data-for="colour"></dd></div>
    <div><dt>${L.branding}</dt><dd data-for="branding"></dd></div>
    <div><dt>${L.qty}</dt><dd data-for="quantity"></dd></div>
    <div><dt>${L.when}</dt><dd data-for="delivery"></dd></div>
    <div><dt>${L.market}</dt><dd data-for="market"></dd></div>
  </dl>
  <p class="hint">${L.sheetHint}</p>
</aside>`;
}
