// Arabic pages for Gulf / MENA / Morocco buyers. Draft translation: to be reviewed by a native trade writer.
// Trade terms chosen for search: فوط / بشاكير (towels), برانس (bathrobes).
import { real, intake, placeholder, fill, pageHead, newPage, listText, orFill, certText, CL } from './lib.mjs';
import { quoteForm, heroMosaic, M1_SIZES, millChapter, wovenBand, sehelyStamp, FAMILIES, NEW_LINES, FAM8, weaveText, packingLine, moqTable, ORG, productLd } from './pages-en.mjs';
import { company, capacity, fibre, weaves as WEAVES, custom, moq, terms, colourCopy, families as DATA } from '../../data/index.mjs';

// Card alt text for the Arabic home, in the English order; names and weaves come from site/data, photos are shared.
const ALT_AR = {
  'bath-towels': 'فوط حمام جاكار دمشقي كحلية وصدئية بحافة منسوجة، معلقة على حامل',
  bathrobes: 'رجل يرتدي برنساً جاكار رمادياً بياقة شال واقفاً عند باب',
  'hotel-towels': 'فوط فندقية بيضاء بحافة منسوجة مطوية في كومة',
  'kitchen-towels': 'فوطة مطبخ مربعات خضراء بحافة منسوجة من الفطر والسرخس',
  'beach-towels': 'فوطة شاطئ قطيفة مطبوعة بشمس برتقالية وآثار أقدام على الوردي، عن قرب',
  pareo: 'باريو مقلم بالليلكي والأبيض بأشرطة فيروزية وأطراف معقودة، عن قرب',
};
const NAME = company.name.short.ar;

export function pages() {
  const out = [];
  {
    const p = newPage({ path: '/ar/', lang: 'ar', nav: '/ar/', title: `مصنع فوط مصري لعلامتك التجارية | ${NAME}`,
      description: 'مصنع فوط وبرانس من القطن 100% في المحلة الكبرى منذ 1956. ننسج ونصبغ ونجهّز باسم علامتك التجارية للتصدير.',
      alternates: { en: '/' }, ld: ORG, preload: ['c-chef', M1_SIZES], css: ['/assets/scroll.css'] });
    p.body = `
<section class="hero hero--mosaic" aria-labelledby="hero-h">
  <div class="container grid">
    <div class="hero__text">
      <h1 id="hero-h">مصنع فوط مصري لعلامتك</h1>
      <p class="lead">فوط وبرانس تُنسج وتُصبغ وتُجهّز باسم علامتك منذ 1956.</p>
      <div class="hero__actions"><a class="btn btn--solid" href="/ar/quote/?buyer=customer-label">اطلب عرض سعر</a><a class="link" href="${CL.path.ar}">كيف تعمل علامة العميل</a></div>
    </div>
    ${heroMosaic(['فوطة مطبخ وافل برتقالية بشريط طاهٍ منسوج بالأصفر، معلقة', 'فوطة مطبخ جاكار بنية منسوجة بأغصان الزيتون وطبق زيتون', 'فوطة مطبخ جاكار حمراء منسوجة بإبريق شاي، معلقة'])}
  </div>
</section>

<section aria-labelledby="pl-h">
  <div class="container split">
    ${real('kitchen-hanging-trio', 'ثلاث فوط مطبخ مطبوعة معلقة على حامل فوق كومة من الفوط المطوية', { pos: '50% 0%', tint: true })}
    <div>
      <h2 id="pl-h">علامتك، تُصنع في مصنعنا</h2>
      <p class="lead">يرسل إلينا المستوردون والعلامات التجارية مواصفاتهم، فننسج ونصبغ ونجهّز ونغلّف باسمهم.</p>
      <dl class="ruled ruled--pair" style="margin-top: var(--space-xl)">
        <div><dt>التصميم</dt><dd>تصميمك، يُرسم لأنوال الجاكار</dd></div>
        <div><dt>اللون</dt><dd>يُطابق في مصبغتنا ومعملنا</dd></div>
        <div><dt>الملصق والتغليف</dt><dd>${packingLine('ar')}</dd></div>
      </dl>
      <div class="actions actions--repeat"><a class="link" href="${CL.path.ar}">كيف تعمل علامة العميل</a></div>
    </div>
  </div>
</section>

${millChapter('ar')}

<section id="products" aria-labelledby="range-h">
  <div class="container">
    <div class="head head--split"><h2 id="range-h">ثماني عائلات منتجات</h2><p class="lead">كل منها بتصميمك ولونك وعلامتك.</p></div>
    <div class="families families--8">
      ${FAMILIES.map((f) => `<div>${real(f.card[0], ALT_AR[f.slug], { pos: f.card[2], sizes: FAM8 })}<h3>${f.d.name.ar}</h3><p>${weaveText(f.d.weaves, 'ar')}</p></div>`).join('\n      ')}
      ${NEW_LINES.map((f) => {
        // Ponchos have no Arabic page yet (full AR parity is Phase 4); Ihram links to its Arabic page.
        const pic = f.intake ? intake(f.intake[0], 'ar', { pos: f.intake[1], sizes: FAM8 }) : placeholder('ar', f.d.name.ar);
        const inner = `${pic}<h3>${f.d.name.ar}</h3><p>${f.d.madeToOrder ? f.d.madeToOrder.ar : 'حسب مواصفاتك'}</p>`;
        return f.ar ? `<a href="${f.ar}">${inner}</a>` : `<div>${inner}</div>`;
      }).join('\n      ')}
    </div>
    <p style="margin-top: var(--space-xl)">${custom.ar}. ${colourCopy.ar}</p>
    <p style="margin-top: var(--space-md)">لكل عائلة صفحة مواصفات بالإنجليزية. <a class="link" href="/products/" lang="en" hreflang="en">Products (English)</a></p>
  </div>
</section>

${wovenBand('ar')}

<section class="field" aria-labelledby="ev-h">
  <div class="container field__grid">
    <div>
      <div class="head head--split"><h2 id="ev-h">الأدلة التي يطلبها المشترون</h2><p class="lead">ما يمكننا عرضه اليوم، وما نستعد لنشره.</p></div>
      <p><a class="link" href="/quality/" lang="en" hreflang="en">Quality and certificates (English)</a></p>
    </div>
    <div class="sheet sheet--ev"><table class="evidence"><caption class="visually-hidden">ما يمكننا عرضه للمشترين، وما لم يُنشر بعد</caption>
<thead><tr><th scope="col">البند</th><th scope="col">ما يمكننا عرضه</th><th scope="col">الحالة</th></tr></thead>
<tbody>${[
      ['الألياف', `${fibre.ar}، لجميع المنتجات`, 'ok', 'مؤكد من المصنع'],
      ['الشهادات', certText('ar'), 'ok', 'حاصل عليها المصنع'],
      ['ثبات اللون', `مُختبر في معملنا؛ ${fill('معيار الاختبار ونتائجه')}`, 'todo', 'للنشر'],
      ['الطاقة الإنتاجية', `${capacity.looms.ar}؛ ${capacity.weaving.ar}؛ ${capacity.dyeHouse.ar}`, 'ok', 'بحسب المصنع'],
    ].map(([a, b, st, l]) => `<tr><th scope="row">${a}</th><td>${b}</td><td><span class="status status--${st}">${l}</span></td></tr>`).join('')}</tbody></table></div>
  </div>
</section>

<section aria-labelledby="buyers-h">
  <div class="container">
    <div class="head"><h2 id="buyers-h">أيضاً للفنادق والموزعين</h2></div>
    <div class="buyers">
      <article>${real('stock-hotel-spa', 'فوط فندقية بيضاء فاخرة بحافة منسوجة مطوية في كومة، عن قرب', { pos: '50% 50%' })}<h3>الفنادق والمنتجعات</h3><p>فوط وبرانس بيضاء أو بألوان فندقك، بخياطة مزدوجة لتتحمل الغسيل.</p><a class="link" href="/hotels/" lang="en" hreflang="en">Hotel towels (English)</a></article>
      <article>${real('fair-stand-open', `رفوف الباريو وأرفف الفوط المطوية في جناح ${NAME} بالمعرض`, { pos: '50% 50%' })}<h3>الموزعون</h3><p>تصاميم الكتالوج أو تصاميمك، بكميات كبيرة، من مصنع واحد.</p><a class="link" href="/distributors/" lang="en" hreflang="en">For distributors (English)</a></article>
    </div>
  </div>
</section>

<section aria-labelledby="year-h">
  <div class="container year">
    <div class="year__mark"><p class="year__num" aria-hidden="true">1956</p>${sehelyStamp('ar')}</div>
    <div><h2 id="year-h" class="visually-hidden">منذ 1956</h2><p>ننسج في المحلة الكبرى منذ 1956، وعُرفنا لعقود باسم سهيلي للنسيج.</p><a class="link" href="/about/" lang="en" hreflang="en">About the mill (English)</a></div>
  </div>
</section>`;
    out.push(p);
  }
  {
    // Customer label (was /ar/private-label/, PR18). One "also called" line keeps the old term findable.
    const p = newPage({ path: CL.path.ar, lang: 'ar', nav: CL.path.ar, title: `فوط بعلامة العميل من مصنع مصري | ${NAME}`,
      description: 'تصنيع فوط وبرانس بعلامة العميل (العلامة الخاصة) من القطن 100%: تصميمك ولونك وملصقك وتغليفك، من مصنع متكامل في مصر.',
      alternates: { en: CL.path.en }, crumbs: [['الرئيسية', '/ar/'], ['علامة العميل', CL.path.ar]] });
    p.body = `${pageHead('فوط بعلامتك التجارية', `فوط وبرانس حسب مواصفاتك، تُنسج وتُصبغ وتُعبأ في مصنعنا. ${CL.alsoCalled.ar}`, p.crumbs)}
<section class="s-s" aria-labelledby="how-h">
  <div class="container">
    <div class="head"><h2 id="how-h">كيف تعمل علامة العميل</h2></div>
    <ol class="steps" style="--n: 3">
      <li><h3>المواصفات</h3><p>المنتج والمقاس والوزن واللون والكمية والسوق.</p></li>
      <li><h3>التصميم</h3><p>${capacity.graphics.ar}.</p></li>
      <li><h3>العينة</h3><p>مطابقة درجة اللون في مصبغتنا ومعملنا؛ ${terms.samples.ar}.</p></li>
      <li><h3>الموافقة</h3><p>توافق على العينة واللون والملصق قبل الإنتاج.</p></li>
      <li><h3>الإنتاج</h3><p>في مصنع واحد؛ مدة الإنتاج ${orFill(terms.leadTime, 'مدة الإنتاج')}.</p></li>
      <li><h3>التغليف والشحن</h3><p>${packingLine('ar')}؛ ${terms.shipping.ar}.</p></li>
    </ol>
  </div>
</section>
<section aria-labelledby="spec-h">
  <div class="container split">
    <div>
      <h2 id="spec-h">ما يمكنك تحديده</h2>
      <dl class="ruled" style="margin-top: var(--space-xl)">
        <div><dt>المنتجات</dt><dd>${listText(DATA.map((d) => d.name.ar), 'ar')}</dd></div>
        <div><dt>الألياف</dt><dd>${fibre.ar}</dd></div>
        <div><dt>النسيج</dt><dd>${weaveText(Object.keys(WEAVES), 'ar')}</dd></div>
        <div><dt>المقاس والوزن</dt><dd>${custom.ar}</dd></div>
        <div><dt>اللون</dt><dd>${colourCopy.ar}</dd></div>
        <div><dt>الملصق والتغليف</dt><dd>${packingLine('ar')}</dd></div>
        <div><dt>الحد الأدنى للطلب</dt><dd>البرانس ${moq.bathrobe.ar}؛ ${moq.pieceDyed.ar}؛ الإحرام ${moq.ihram.ar}</dd></div>
      </dl>
      <div class="actions"><a class="btn btn--solid" href="/ar/quote/?buyer=customer-label">اطلب عرض سعر</a></div>
    </div>
    ${real('kitchen-orange-chef', 'فوطتا مطبخ جاكار برتقاليتان بزخرفة طاهٍ منسوجة معلقتان على مشابك', { pos: '50% 40%', tint: true })}
  </div>
</section>
<section aria-labelledby="moq-h">
  <div class="container split" style="align-items: start">
    <div><h2 id="moq-h">${moq.byWidth.label.ar}</h2></div>
    ${moqTable('ar')}
  </div>
</section>`;
    out.push(p);
  }
  {
    // Ihram (PR11, MT4): EN and AR. Pieces per set, size, GSM and a photo wait for Q12.
    const f = DATA.find((d) => d.key === 'ihram');
    const p = newPage({ path: '/ar/products/ihram/', lang: 'ar', nav: '/ar/#products', title: `ملابس الإحرام من القطن 100% | ${NAME}`,
      description: 'أطقم إحرام من القطن 100% للحج والعمرة، تُصنع حسب مواصفاتك في مصنع متكامل بالمحلة الكبرى. الحد الأدنى 500 طقم لكل تصميم.',
      alternates: { en: '/products/ihram/' },
      ld: productLd({ name: f.name.ar, description: 'أطقم إحرام من القطن 100% للحج والعمرة، تُصنع حسب مواصفاتك.', path: '/ar/products/ihram/', category: 'ملابس الإحرام' }, 'ar'), crumbs: [['الرئيسية', '/ar/'], ['المنتجات', '/ar/#products'], [f.name.ar, '/ar/products/ihram/']] });
    p.body = `${pageHead(f.name.ar, 'أطقم إحرام من القطن 100% للحج والعمرة، تُصنع حسب مواصفاتك.', p.crumbs)}
<section class="s-s" aria-labelledby="sp-h">
  <div class="container split">
    ${placeholder('ar', f.name.ar)}
    <div>
    <h2 id="sp-h">المواصفات</h2>
    <dl class="ruled" style="margin-top: var(--space-lg)">
      <div><dt>الألياف</dt><dd>${fibre.ar}</dd></div>
      <div><dt>عدد القطع في الطقم</dt><dd>${fill('قيد التأكيد')}</dd></div>
      <div><dt>المقاس والوزن</dt><dd>${fill('جم/م² قيد التأكيد')}؛ ${custom.ar}</dd></div>
      <div><dt>التغليف</dt><dd>${packingLine('ar')}</dd></div>
      <div><dt>الحد الأدنى للطلب</dt><dd>${moq.ihram.ar}</dd></div>
    </dl>
    <div class="actions"><a class="btn btn--solid" href="/ar/quote/?product=ihram">اطلب عرض سعر لملابس الإحرام</a></div>
    </div>
  </div>
</section>`;
    out.push(p);
  }
  {
    const p = newPage({ path: '/ar/quote/', lang: 'ar', nav: '/ar/quote/', title: `اطلب عرض سعر | ${NAME}`, description: 'حدد مواصفات الفوط أو البرانس أو ملابس الإحرام من القطن 100% وأرسلها إلى قسم التصدير.',
      alternates: { en: '/quote/' }, crumbs: [['الرئيسية', '/ar/'], ['اطلب عرض سعر', '/ar/quote/']] });
    p.body = `${pageHead('اطلب عرض سعر', `اختر ما تحتاجه وستمتلئ المواصفات تلقائياً. يرد قسم التصدير بالبريد الإلكتروني. ${terms.samples.ar}.`, p.crumbs)}
<section class="s-s" aria-label="طلب عرض سعر"><div class="container quote">${quoteForm('ar')}</div></section>`;
    out.push(p);
  }
  return out;
}
