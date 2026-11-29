// Arabic pages for Gulf / MENA / Morocco buyers. Draft translation: to be reviewed by a native trade writer.
// Trade terms chosen for search: فوط / بشاكير (towels), برانس (bathrobes).
import { real, fill, pageHead, newPage } from './lib.mjs';
import { quoteForm, heroMosaic, M1_SIZES, millChapter, wovenBand, sehelyStamp, FAMILIES } from './pages-en.mjs';

// The six families for the Arabic home (names, weaves, card alt), in the English order; photos are shared.
const FAMILIES_AR = {
  'bath-towels': ['فوط حمام ووجه', 'تيري، قطيفة، دوبي وحواف جاكار', 'فوط حمام جاكار دمشقي كحلية وصدئية بحافة منسوجة، معلقة على حامل'],
  bathrobes: ['برانس', 'تيري، قطيفة، تيري جاكار', 'رجل يرتدي برنساً جاكار رمادياً بياقة شال واقفاً عند باب'],
  'hotel-towels': ['فوط فنادق', 'تيري، حواف بخياطة مزدوجة', 'فوط فندقية بيضاء بحافة منسوجة مطوية في كومة'],
  'kitchen-towels': ['فوط مطبخ', 'وافل وتيري ونسيج سادة', 'فوطة مطبخ مربعات خضراء بحافة منسوجة من الفطر والسرخس'],
  'beach-towels': ['فوط شاطئ', fill('أنواع النسيج قيد التأكيد'), 'فوطة شاطئ قطيفة مطبوعة بشمس برتقالية وآثار أقدام على الوردي، عن قرب'],
  pareo: ['باريو', 'دوبي وجاكار', 'باريو مقلم بالليلكي والأبيض بأشرطة فيروزية وأطراف معقودة، عن قرب'],
};

export function pages() {
  const out = [];
  {
    const p = newPage({ path: '/ar/', lang: 'ar', nav: '/ar/', title: 'مصنع فوط قطن مصري للعلامات الخاصة | أكتان مصر',
      description: 'مصنع فوط وبرانس من القطن المصري 100% في المحلة الكبرى منذ 1956. ننسج ونصبغ ونجهّز بعلامتك التجارية الخاصة للتصدير.',
      alternates: { en: '/' }, preload: ['c-chef', M1_SIZES], css: ['/assets/scroll.css'] });
    p.body = `
<section class="hero hero--mosaic" aria-labelledby="hero-h">
  <div class="container grid">
    <div class="hero__text">
      <h1 id="hero-h">مصنع فوط قطن مصري لعلامتك</h1>
      <p class="lead">فوط وبرانس تُنسج وتُصبغ وتُجهّز باسم علامتك منذ 1956.</p>
      <div class="hero__actions"><a class="btn btn--solid" href="/ar/quote/?buyer=private-label">اطلب عرض سعر</a><a class="link" href="/ar/private-label/">كيف تعمل العلامة الخاصة</a></div>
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
        <div><dt>اللون</dt><dd>يُطابق في مصبغتنا</dd></div>
        <div><dt>الملصق والتغليف</dt><dd>ملصقاتك وأشرطتك وكراتينك</dd></div>
      </dl>
      <div class="actions actions--repeat"><a class="link" href="/ar/private-label/">كيف تعمل العلامة الخاصة</a></div>
    </div>
  </div>
</section>

${millChapter('ar')}

<section id="products" aria-labelledby="range-h">
  <div class="container">
    <div class="head head--split"><h2 id="range-h">ست عائلات منتجات</h2><p class="lead">كل منها بتصميمك ولونك وعلامتك.</p></div>
    <div class="families">
      ${FAMILIES.map((f) => { const [name, weaves, alt] = FAMILIES_AR[f.slug]; return `<div>${real(f.card[0], alt, { pos: f.card[2], sizes: '(min-width: 90rem) 440px, (min-width: 60rem) 30vw, (min-width: 40rem) 50vw, 100vw' })}<h3>${name}</h3><p>${weaves}</p></div>`; }).join('\n      ')}
    </div>
    <p style="margin-top: var(--space-xl)">لكل عائلة صفحة مواصفات بالإنجليزية. <a class="link" href="/products/" lang="en" hreflang="en">Products (English)</a></p>
  </div>
</section>

${wovenBand('ar')}

<section class="field" aria-labelledby="ev-h">
  <div class="container field__grid">
    <div>
      <div class="head head--split"><h2 id="ev-h">الأدلة التي يطلبها المشترون</h2><p class="lead">ما يمكننا عرضه اليوم، وما نستعد لنشره.</p></div>
      <p><a class="link" href="/quality/" lang="en" hreflang="en">Quality and evidence (English)</a></p>
    </div>
    <div class="sheet sheet--ev"><table class="evidence"><caption class="visually-hidden">ما يمكننا عرضه للمشترين، وما لم يُنشر بعد</caption>
<thead><tr><th scope="col">البند</th><th scope="col">ما يمكننا عرضه</th><th scope="col">الحالة</th></tr></thead>
<tbody>${[
      ['الألياف', 'قطن مصري 100%، لجميع المنتجات', 'ok', 'مؤكد من المصنع'],
      ['ثبات اللون', `مُختبر في مصبغتنا؛ ${fill('معيار الاختبار ونتائجه')}`, 'todo', 'للنشر'],
      ['الشهادات', fill('الشهادات الحاصل عليها فعلاً'), 'todo', 'للنشر'],
      ['الطاقة الإنتاجية', 'نحو 10 أطنان من المنتجات التامة يومياً', 'ok', 'بحسب المصنع'],
    ].map(([a, b, st, l]) => `<tr><th scope="row">${a}</th><td>${b}</td><td><span class="status status--${st}">${l}</span></td></tr>`).join('')}</tbody></table></div>
  </div>
</section>

<section aria-labelledby="buyers-h">
  <div class="container">
    <div class="head"><h2 id="buyers-h">أيضاً للفنادق والموزعين</h2></div>
    <div class="buyers">
      <article>${real('stock-hotel-spa', 'فوط فندقية بيضاء فاخرة بحافة دوبي مطوية في كومة، عن قرب', { pos: '50% 50%' })}<h3>الفنادق والمنتجعات</h3><p>فوط وبرانس بيضاء أو بألوان فندقك، بخياطة مزدوجة لتتحمل الغسيل.</p><a class="link" href="/hotels/" lang="en" hreflang="en">Hotel towels (English)</a></article>
      <article>${real('fair-stand-open', 'رفوف الباريو وأرفف الفوط المطوية في جناح أكتان مصر بالمعرض', { pos: '50% 50%' })}<h3>الموزعون</h3><p>تصاميم الكتالوج أو تصاميمك، بكميات كبيرة، من مصنع واحد.</p><a class="link" href="/distributors/" lang="en" hreflang="en">For distributors (English)</a></article>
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
    const p = newPage({ path: '/ar/private-label/', lang: 'ar', nav: '/ar/private-label/', title: 'تصنيع فوط بعلامة خاصة من القطن المصري | أكتان مصر',
      description: 'تصنيع فوط وبرانس بعلامتك الخاصة من القطن المصري 100%: تصميمك ولونك وملصقك وتغليفك، من مصنع متكامل في مصر.',
      alternates: { en: '/private-label/' }, crumbs: [['الرئيسية', '/ar/'], ['العلامة الخاصة', '/ar/private-label/']] });
    p.body = `${pageHead('فوط قطن مصري بعلامتك الخاصة', 'فوط وبرانس حسب مواصفاتك، تُنسج وتُصبغ وتُعبأ في مصنعنا.', p.crumbs)}
<section class="s-s" aria-labelledby="how-h">
  <div class="container">
    <div class="head"><h2 id="how-h">كيف تعمل العلامة الخاصة</h2></div>
    <ol class="steps" style="--n: 3">
      <li><h3>المواصفات</h3><p>المنتج والمقاس والوزن واللون والكمية والسوق.</p></li>
      <li><h3>التصميم</h3><p>قسم التصميم يرسم شعارك لأنوال الجاكار.</p></li>
      <li><h3>العينة</h3><p>مطابقة درجة اللون في مصبغتنا؛ العينة خلال ${fill('مدة العينة')}.</p></li>
      <li><h3>الموافقة</h3><p>توافق على العينة واللون والملصق قبل الإنتاج.</p></li>
      <li><h3>الإنتاج</h3><p>في مصنع واحد؛ مدة الإنتاج ${fill('مدة الإنتاج')}.</p></li>
      <li><h3>التغليف والشحن</h3><p>ملصقاتك وأشرطتك وكراتينك، وشحن للتصدير.</p></li>
    </ol>
  </div>
</section>
<section aria-labelledby="spec-h">
  <div class="container split">
    <div>
      <h2 id="spec-h">ما يمكنك تحديده</h2>
      <dl class="ruled" style="margin-top: var(--space-xl)">
        <div><dt>المنتجات</dt><dd>فوط حمام ووجه، برانس، فوط مطبخ وشاطئ، باريو</dd></div>
        <div><dt>النسيج</dt><dd>تيري، قطيفة، وافل، سادة، دوبي، جاكار</dd></div>
        <div><dt>اللون</dt><dd>أبيض، أو مصبوغ حسب درجتك</dd></div>
        <div><dt>الحد الأدنى للطلب</dt><dd>${fill('الحد الأدنى لكل تصميم ولون')}</dd></div>
      </dl>
      <div class="actions"><a class="btn btn--solid" href="/ar/quote/?buyer=private-label">اطلب عرض سعر</a></div>
    </div>
    ${real('kitchen-orange-chef', 'فوطتا مطبخ جاكار برتقاليتان بزخرفة طاهٍ منسوجة معلقتان على مشابك', { pos: '50% 40%', tint: true })}
  </div>
</section>`;
    out.push(p);
  }
  {
    const p = newPage({ path: '/ar/quote/', lang: 'ar', nav: '/ar/quote/', title: 'اطلب عرض سعر | أكتان مصر', description: 'حدد مواصفات الفوط أو البرانس من القطن المصري وأرسلها إلى قسم التصدير.',
      alternates: { en: '/quote/' }, crumbs: [['الرئيسية', '/ar/'], ['اطلب عرض سعر', '/ar/quote/']] });
    p.body = `${pageHead('اطلب عرض سعر', 'اختر ما تحتاجه وستمتلئ المواصفات تلقائياً. يرد قسم التصدير بالبريد الإلكتروني.', p.crumbs)}
<section class="s-s" aria-label="طلب عرض سعر"><div class="container quote">${quoteForm('ar')}</div></section>`;
    out.push(p);
  }
  return out;
}
