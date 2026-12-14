// Company pages for v3 (Step 6c): about, quality, customer label (EN and AR), distributors, catalogue, contact, privacy.
// Hotels is a family page (families.mjs, key 'hotels'). Facts from site/data only (ruled 2026-12-09); v2's copy where it
// still holds, with its dashed placeholders dropped rather than shown. Proof, not boasts: CO8 once, on About, beside the
// figures. Each page has at most one midnight band, and only where it carries that page's numbers.
// The Arabic is a draft for a native trade writer.
import { company, capacity, certificates, people } from '../../data/company.mjs';
import { fibre, weaves, custom, packing, families, moq, terms } from '../../data/products.mjs';
import { colourCopy } from '../../data/colours.mjs';
import { email, phones, directory, hours, visits } from '../../data/contacts.mjs';

const NB = '‑'; // non-breaking hyphen
const lc = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const n = (x) => x.toLocaleString('en-US');
// In Arabic, a right-to-left mark after each comma keeps Latin items (ISO 9001, amfori BSCI) in their order.
const list = (a, l) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(l === 'ar' ? '،\u200f ' : ', ') + (l === 'ar' ? (/^[A-Za-z]/.test(a.at(-1)) ? ' و\u200f ' : ' و') : ' and ') + a.at(-1));
const pieces = (w) => n(moq.byWidth.rows.find((r) => r.width.en === w).pieces);
const pack = (l) => list(packing.map((p, i) => (l === 'en' && i ? lc(p[l]) : p[l])), l).replace(l === 'ar' ? ' و' : ' and ', l === 'ar' ? ' أو ' : ' or ');
const certs = certificates.filter((c) => c.publish);
const CERT_KIND = {
  'egyptian-cotton': { en: 'Licence, since 2003', ar: 'ترخيص منذ 2003' },
  'iso-9001': { en: 'Quality management', ar: 'إدارة الجودة' },
  'iso-14001': { en: 'Environmental management', ar: 'الإدارة البيئية' },
  'oeko-tex': { en: 'Tested for harmful substances', ar: 'خالٍ من المواد الضارة' },
  bsci: { en: 'Social compliance', ar: 'الامتثال الاجتماعي' },
};

const CO_EN = {
  about: {
    title: 'About Aktan Misr, previously Sehely Textile, since 1956',
    desc: 'Aktan Misr Textile & Dyeing, known for decades as Sehely Textile, has woven towels in El-Mahalla El-Kubra since 1956 and exports to Europe and the USA.',
    crumb: 'About', h1: `Weaving towels in El${NB}Mahalla since 1956`,
    lede: `Known for decades as Sehely Textile & Dyeing; today ${company.name.legal.en}`,
    tlHead: 'From 1956 to today',
    tl: [
      ['1956', `${company.foundingLine.en.replace('.', '')}, in El${NB}Mahalla El${NB}Kubra, Egypt’s textile city.`],
      ['2003', 'Licensed to use the Egyptian Cotton logo.'],
      ['2025', 'Exhibits at Heimtextil, Frankfurt.'],
      ['2026', 'Back at Heimtextil, Frankfurt.'],
      ['Today', `${company.family.en}: ${lc(company.integrated.en)}. ${company.markets.en}.`],
    ],
    bandHead: 'The mill today', bandLede: `${company.standing.en}.`,
    figs: [
      { n: '68', u: '', l: 'jacquard looms' }, { n: '10', u: 't', l: 'woven a day' },
      { n: '15', u: 't', l: 'dyed a day, own lab' }, { n: '30,000', u: 'm²', l: 'site, at least' },
    ],
    peopleHead: 'The people', peopleLede: 'A family business, run by its board, with one team for customers and export.',
    people: [...people.board.map((b) => [b.role.en, b.name.en]),
      [people.exportTeam.name.en, `${people.exportTeam.manager.en} (manager), with ${list(people.exportTeam.members.map((m) => m.en), 'en')}`]],
    closeHead: 'Visit the mill, or send a spec', closeLine: visits.en, closeBtn: 'Request a quote',
  },
  quality: {
    title: 'Quality and certificates: towels from Egypt | Aktan Misr',
    desc: `Aktan Misr mill certificates: ${list(certs.map((c) => c.name.en), 'en')}. Our own lab and colour control.`,
    crumb: 'Quality', h1: 'The evidence buyers ask for',
    lede: 'Five certificates held by the mill, and our own lab for every shade. We list nothing we cannot back.',
    certHead: 'Certificates',
    certs: certs.map((c) => ({ kind: CERT_KIND[c.key].en, name: c.name.en })),
    bandHead: 'Colour, checked in our own lab', bandLede: `${capacity.lab.en}, beside the dye house.`,
    figs: [
      { n: '15', u: 't', l: 'dyed a day' }, { n: n(capacity.dyeHouse.areaM2), u: 'm²', l: 'dye house' },
      { n: '200', u: 'kg', l: 'to 1 t a batch' }, { n: '108', u: '', l: 'yarn shades on the card' },
    ],
    evHead: 'What we can show',
    evCap: 'What we can show buyers', evCols: ['Item', 'Detail'],
    ev: [
      ['Fibre', '100% cotton, all products'],
      ['Certificates', list(certs.map((c) => c.name.en), 'en')],
      ['Capacity', `${capacity.looms.en}; ${lc(capacity.weaving.en)}; ${lc(capacity.dyeHouse.en)}`],
    ],
    closeHead: 'Need a document for your file?', closeLine: 'Name the certificate you need in your quote request, or write to export sales. We reply by email.', closeBtn: 'Request a quote',
  },
  distributors: {
    title: 'Wholesale towels for distributors, from Egypt | Aktan Misr',
    desc: 'Wholesale 100% cotton towels, bathrobes, kitchen and beach towels for distributors: catalogue lines or your own, in volume, from one mill in Egypt.',
    crumb: 'Distributors', h1: 'Wholesale towels for distributors', lede: 'Catalogue lines or your own, in volume, from one mill.',
    rowsHead: 'What distributors get', catLink: 'The 2021 catalogue',
    rows: [
      ['Range', 'Eight families: bath and face, bathrobes, hotel, kitchen and beach towels, pareo, ponchos and Ihram'],
      ['Lines', 'Our catalogue designs, or your own'],
      ['Fibre', '100% cotton, all products'],
      ['Minimum order', `By towel width, from ${pieces('Jumbo')} to ${pieces('30–33 cm')} pieces; bathrobes ${moq.bathrobe.en}`],
      ['Samples', terms.samples.en], ['Shipping', terms.shipping.en],
    ],
    bandHead: 'Volume from one mill',
    figs: [
      { n: '68', u: '', l: 'jacquard looms' }, { n: '10', u: 't', l: 'woven a day' },
      { n: '15', u: 't', l: 'dyed a day' }, { n: n(capacity.dyeHouse.areaM2), u: 'm²', l: 'dye house' },
    ],
    closeHead: 'Send your range', closeLine: 'Tell us the lines, sizes and volumes you carry. We reply by email with a quote.', closeBtn: 'Request a quote',
  },
  catalogue: {
    title: 'Towel catalogue: Collection 2021 (PDF) | Aktan Misr',
    desc: 'Download the Aktan Misr Collection 2021: towels, bath sets, bathrobes and pareo in 100% cotton, as a PDF. No form to fill in.',
    crumb: 'Catalogue', h1: 'The catalogue', lede: 'The 2021 collection in one file. No form to fill in.',
    bandHead: 'Collection 2021',
    figs: [{ n: '17', u: '', l: 'pages of photos' }, { n: '4.6', u: 'MB', l: 'one PDF file' }],
    dl: 'Download the 2021 collection',
    inHead: 'Photos of the range', inLine: 'The collection shows the range in photos. Sizes, weights and minimums are on each product page.',
    inMore: 'All eight families',
    closeHead: 'Seen something you want?', closeLine: 'Send the page, the size and the quantity. We reply by email with a quote.', closeBtn: 'Request a quote',
  },
  contact: {
    title: 'Contact Aktan Misr, El-Mahalla El-Kubra, Egypt',
    desc: 'Contact Aktan Misr Textile & Dyeing: export sales, customer service, procurement and HR; phone, email, hours and mill visits in El-Mahalla El-Kubra.',
    crumb: 'Contact', h1: 'Contact', lede: 'For prices and samples, the quote form reaches export sales fastest.',
    millHead: 'The mill', address: company.address.en,
    rows: [['Hours', hours.en.replace('–', ' to ')], ['Mill visits and samples', visits.en]],
    telL: 'Phone', mailL: 'Email',
    dirHead: 'Departments', dirLede: `Every department reads ${email} until it has its own address.`,
    team: `${people.exportTeam.name.en}: ${people.exportTeam.manager.en} (manager), ${list(people.exportTeam.members.map((m) => m.en), 'en')}.`,
  },
  privacy: {
    title: 'Privacy | Aktan Misr', desc: 'How Aktan Misr handles the details you send through the quote form.',
    crumb: 'Privacy', h1: 'Privacy', lede: 'How we handle the details you send through the quote form.',
    noteHead: 'To be written by the company',
    note: 'The privacy notice will be written and approved by the company before launch: who the controller is, what the quote form collects, why, how long it is kept, who receives it, and how to ask for deletion.',
    ask: `Questions before then: ${email}.`,
  },
};

// The Arabic company pages (Phase 4 Step 5): the same facts as the English, a draft for a native trade writer.
const CO_AR = {
  about: {
    title: 'عن أقطان مصر، سهيلي للنسيج سابقاً، منذ 1956',
    desc: 'أقطان مصر للنسيج والصباغة، المعروفة لعقود باسم سهيلي للنسيج، تنسج الفوط في المحلة الكبرى منذ 1956 وتصدّر إلى أوروبا والولايات المتحدة.',
    crumb: 'من نحن', h1: 'ننسج الفوط في المحلة الكبرى منذ 1956',
    lede: `عُرفت لعقود باسم ${company.formerName.ar}، واسمها اليوم ${company.name.legal.ar}`,
    tlHead: 'من 1956 إلى اليوم',
    tl: [
      ['1956', `${company.foundingLine.ar.replace('.', '')} في المحلة الكبرى، مدينة النسيج في مصر.`],
      ['2003', 'حصلت على ترخيص استخدام شعار القطن المصري.'],
      ['2025', 'شاركت في معرض هايمتكستيل بفرانكفورت.'],
      ['2026', 'عادت إلى معرض هايمتكستيل بفرانكفورت.'],
      ['اليوم', `${company.family.ar}: ${company.integrated.ar}. ${company.markets.ar}.`],
    ],
    bandHead: 'المصنع اليوم', bandLede: `${company.standing.ar}.`,
    figs: [
      { n: '68', u: '', l: 'نول جاكار' }, { n: '10', u: 'طن', l: 'نسيج يومياً' },
      { n: '15', u: 'طن', l: 'صباغة يومياً، بمعمل خاص' }, { n: '30,000', u: 'م²', l: 'مساحة الموقع على الأقل' },
    ],
    peopleHead: 'فريق العمل', peopleLede: 'شركة عائلية يديرها مجلس إدارتها، وفريق واحد للعملاء والتصدير.',
    people: [...people.board.map((b) => [b.role.ar, b.name.ar]),
      [people.exportTeam.name.ar, `${people.exportTeam.manager.ar} (المدير)، ومعه ${list(people.exportTeam.members.map((m) => m.ar), 'ar')}`]],
    closeHead: 'زر المصنع، أو أرسل مواصفاتك', closeLine: visits.ar, closeBtn: 'اطلب عرض سعر',
  },
  quality: {
    title: 'الجودة والشهادات: فوط من مصر | أقطان مصر',
    desc: `شهادات مصنع أقطان مصر: ${list(certs.map((c) => c.name.ar), 'ar')}. ومعمل خاص بنا ومراقبة للألوان.`,
    crumb: 'الجودة', h1: 'الأدلة التي يطلبها المشترون',
    lede: 'خمس شهادات يحملها المصنع، ومعمل خاص بنا لكل درجة لون. لا نذكر شيئاً لا نستطيع إثباته.',
    certHead: 'الشهادات',
    certs: certs.map((c) => ({ kind: CERT_KIND[c.key].ar, name: c.name.ar })),
    bandHead: 'اللون، يُفحص في معملنا', bandLede: `${capacity.lab.ar}، بجوار المصبغة.`,
    figs: [
      { n: '15', u: 'طن', l: 'صباغة يومياً' }, { n: n(capacity.dyeHouse.areaM2), u: 'م²', l: 'مساحة المصبغة' },
      { n: '200', u: 'كجم', l: 'إلى طن واحد للدفعة' }, { n: '108', u: '', l: 'درجة لون في كارت الغزل' },
    ],
    evHead: 'ما يمكننا إثباته',
    evCap: 'ما يمكننا تقديمه للمشترين', evCols: ['البند', 'التفاصيل'],
    ev: [
      ['الألياف', `${fibre.ar}، لجميع المنتجات`],
      ['الشهادات', list(certs.map((c) => c.name.ar), 'ar')],
      ['الطاقة الإنتاجية', `${capacity.looms.ar}؛ ${capacity.weaving.ar}؛ ${capacity.dyeHouse.ar}`],
    ],
    closeHead: 'تحتاج مستنداً لملفك؟', closeLine: 'اذكر الشهادة التي تحتاجها في طلب عرض السعر، أو راسل مبيعات التصدير. نرد عليك عبر البريد الإلكتروني.', closeBtn: 'اطلب عرض سعر',
  },
  distributors: {
    title: 'فوط بالجملة للموزعين من مصر | أقطان مصر',
    desc: 'فوط وبرانس وفوط مطبخ وشاطئ من القطن 100% بالجملة للموزعين: أصناف الكتالوج أو أصنافك، بكميات كبيرة، من مصنع واحد في مصر.',
    crumb: 'الموزعون', h1: 'فوط بالجملة للموزعين', lede: 'أصناف الكتالوج أو أصنافك، بكميات كبيرة، من مصنع واحد.',
    rowsHead: 'ما يحصل عليه الموزعون', catLink: 'كتالوج 2021',
    rows: [
      ['التشكيلة', 'ثماني عائلات: فوط الحمام والوجه والبرانس وفوط الفنادق والمطبخ والشاطئ والباريو والبونشو وملابس الإحرام'],
      ['الأصناف', 'تصاميم الكتالوج، أو تصاميمك'],
      ['الألياف', `${fibre.ar}، لجميع المنتجات`],
      ['الحد الأدنى للطلب', `حسب عرض الفوطة، من ${pieces('Jumbo')} إلى ${pieces('30–33 cm')} قطعة؛ والبرانس ${moq.bathrobe.ar}`],
      ['العينات', terms.samples.ar], ['الشحن', terms.shipping.ar],
    ],
    bandHead: 'كميات كبيرة من مصنع واحد',
    figs: [
      { n: '68', u: '', l: 'نول جاكار' }, { n: '10', u: 'طن', l: 'نسيج يومياً' },
      { n: '15', u: 'طن', l: 'صباغة يومياً' }, { n: n(capacity.dyeHouse.areaM2), u: 'م²', l: 'مساحة المصبغة' },
    ],
    closeHead: 'أرسل تشكيلتك', closeLine: 'أخبرنا بالأصناف والمقاسات والكميات التي تتعامل فيها. نرد عليك بعرض سعر عبر البريد الإلكتروني.', closeBtn: 'اطلب عرض سعر',
  },
  catalogue: {
    title: 'كتالوج الفوط: تشكيلة 2021 (PDF) | أقطان مصر',
    desc: 'حمّل تشكيلة أقطان مصر 2021: فوط وأطقم حمام وبرانس وباريو من القطن 100%، في ملف PDF. بلا نموذج تملؤه.',
    crumb: 'الكتالوج', h1: 'الكتالوج', lede: 'تشكيلة 2021 في ملف واحد، بلا نموذج تملؤه.',
    bandHead: 'تشكيلة 2021',
    figs: [{ n: '17', u: '', l: 'صفحة من الصور' }, { n: '4.6', u: 'ميجابايت', l: 'ملف PDF واحد' }],
    dl: 'حمّل تشكيلة 2021',
    inHead: 'صور التشكيلة', inLine: 'تعرض التشكيلة المنتجات بالصور. المقاسات والأوزان والحد الأدنى في صفحة كل منتج.',
    inMore: 'العائلات الثماني كاملة',
    closeHead: 'رأيت ما تريده؟', closeLine: 'أرسل رقم الصفحة والمقاس والكمية. نرد عليك بعرض سعر عبر البريد الإلكتروني.', closeBtn: 'اطلب عرض سعر',
  },
  contact: {
    title: 'اتصل بأقطان مصر، المحلة الكبرى، مصر',
    desc: 'تواصل مع أقطان مصر للنسيج والصباغة: مبيعات التصدير وخدمة العملاء والمشتريات والموارد البشرية؛ الهاتف والبريد ومواعيد العمل وزيارات المصنع في المحلة الكبرى.',
    crumb: 'اتصل بنا', h1: 'اتصل بنا', lede: 'للأسعار والعينات، نموذج طلب عرض السعر هو أسرع طريق إلى مبيعات التصدير.',
    millHead: 'المصنع', address: company.address.ar,
    rows: [['مواعيد العمل', hours.ar.replace('9:00–17:00', 'من 9:00 إلى 17:00')], ['زيارات المصنع والعينات', visits.ar]],
    telL: 'الهاتف', mailL: 'البريد الإلكتروني',
    dirHead: 'الأقسام', dirLede: `يصل بريد كل الأقسام إلى ${email} إلى أن يكون لكل قسم عنوانه.`,
    team: `${people.exportTeam.name.ar}: ${people.exportTeam.manager.ar} (المدير)، و${list(people.exportTeam.members.map((m) => m.ar), 'ar')}.`,
  },
  privacy: {
    title: 'الخصوصية | أقطان مصر', desc: 'كيف تتعامل أقطان مصر مع البيانات التي ترسلها عبر نموذج طلب عرض السعر.',
    crumb: 'الخصوصية', h1: 'الخصوصية', lede: 'كيف نتعامل مع البيانات التي ترسلها عبر نموذج طلب عرض السعر.',
    noteHead: 'تكتبه الشركة',
    note: 'ستكتب الشركة إشعار الخصوصية وتعتمده قبل الإطلاق: الجهة المسؤولة عن البيانات، وما يجمعه نموذج طلب عرض السعر، ولماذا، ومدة الاحتفاظ به، ومن يتسلمه، وكيف تطلب حذفه.',
    ask: `للاستفسار حتى ذلك الحين: ${email}.`,
  },
};
export const CO = { en: CO_EN, ar: CO_AR };

// Customer label, EN and AR.
const CL_SPEC = (l) => {
  const ar = l === 'ar';
  return [
    [ar ? 'المنتجات' : 'Products', ar ? list(families.map((f) => f.name.ar), 'ar') : list(families.map((f, i) => (i ? lc(f.name.en) : f.name.en)), 'en')],
    [ar ? 'الألياف' : 'Fibre', ar ? fibre.ar : '100% cotton'],
    [ar ? 'النسيج' : 'Weave', list(Object.values(weaves).map((w, i) => (ar || !i ? w[l] : lc(w[l]))), l)],
    [ar ? 'المقاس والوزن' : 'Size and weight', custom[l]],
    [ar ? 'اللون' : 'Colour', colourCopy[l]],
    [ar ? 'التصميم' : 'Design', ar ? 'شعارك أو نقشتك منسوجة بالجاكار' : 'Your logo or pattern woven in jacquard'],
    [ar ? 'الملصق والتغليف' : 'Label and packing', pack(l)],
  ];
};
export const CL = {
  en: {
    title: 'Customer label towels from an Egyptian mill | Aktan Misr',
    desc: 'Customer-label (private label) towels and bathrobes in 100% cotton from a mill in Egypt that weaves, dyes and packs: your design, colour, label and packing.',
    crumb: 'Customer label', h1: 'Towels under your label',
    lede: 'Towels and bathrobes made to your brief, woven, dyed and packed in our own mill. Also called private label.',
    howHead: 'How customer label works', howLede: 'From your brief to a packed container, in six steps.',
    steps: [
      ['Brief', 'Product, size, weight, colour, quantity and market.'],
      ['Design', `${capacity.graphics.en}.`],
      ['Lab dip and sample', `Your shade matched in our dye house and lab; samples in under ${terms.samples.days} working days.`],
      ['Approval', 'You approve the sample, shade and label before production.'],
      ['Production', 'Woven, dyed and finished in one mill.'],
      ['Label, pack and ship', `${pack('en')}; ${lc(terms.shipping.en)}.`],
    ],
    bandHead: 'Minimums and samples',
    figs: [
      { n: '500', u: '', l: 'pieces, the jumbo-towel minimum' }, { n: '400', u: '', l: 'bathrobes per design' },
      { n: '200', u: 'kg', l: 'per colour, piece-dyed' }, { n: '<7', u: '', l: 'working days for samples' },
    ],
    specHead: 'What you can specify', spec: CL_SPEC('en'),
    moqCap: moq.byWidth.label.en, colWidth: 'Towel width', colPieces: 'Minimum, pieces',
    faqHead: 'Questions brands ask first',
    faq: [
      ['What is your minimum order?', `It depends on the towel width: from ${pieces('30–33 cm')} pieces at 30 to 33 cm down to ${pieces('Jumbo')} for jumbo sizes. Bathrobes: ${moq.bathrobe.en}. Piece-dyed lines: 200 kg per colour.`],
      ['Can you weave our logo into the towel?', 'Yes. Our graphic department redraws your artwork for the jacquard looms, as a border or an all-over design.'],
      ['How do you match our colour?', `${colourCopy.en} You approve a lab dip before production.`],
      ['What are the towels made of?', 'Every product is 100% cotton. Our certificates are on the Quality page.'],
      ['Which markets do you ship to?', `${company.markets.en}. ${terms.shipping.en}.`],
    ],
    closeHead: 'Send us your brief', closeLine: 'Product, size and quantity are enough to start. We reply by email with a quote.', closeBtn: 'Request a quote',
  },
  ar: {
    title: 'فوط بعلامة العميل من مصنع مصري | أقطان مصر',
    desc: 'تصنيع فوط وبرانس بعلامة العميل (العلامة الخاصة) من القطن 100%: تصميمك ولونك وملصقك وتغليفك، من مصنع ينسج ويصبغ ويغلف في مصر.',
    crumb: 'علامة العميل', h1: 'فوط بعلامتك التجارية',
    lede: 'فوط وبرانس حسب مواصفاتك، تُنسج وتُصبغ وتُعبأ في مصنعنا. وتُعرف أيضاً بالعلامة الخاصة.',
    howHead: 'كيف تعمل علامة العميل', howLede: 'من مواصفاتك إلى حاوية معبأة، في ست خطوات.',
    steps: [
      ['المواصفات', 'المنتج والمقاس والوزن واللون والكمية والسوق.'],
      ['التصميم', `${capacity.graphics.ar}.`],
      ['عينة اللون والعينة', 'نطابق درجتك في مصبغتنا ومعملنا، والعينات خلال أقل من 7 أيام عمل.'],
      ['الموافقة', 'توافق على العينة واللون والملصق قبل الإنتاج.'],
      ['الإنتاج', 'النسيج والصباغة والتجهيز في مصنع واحد.'],
      ['الملصق والتغليف والشحن', `${pack('ar')}، و${terms.shipping.ar}.`],
    ],
    bandHead: 'الحد الأدنى والعينات',
    figs: [
      { n: '500', u: '', l: 'قطعة، الحد الأدنى للفوط الجامبو' }, { n: '400', u: '', l: 'برنس لكل تصميم' },
      { n: '200', u: 'كجم', l: 'لكل لون، صباغة القماش' }, { n: 'أقل من 7 أيام', u: '', l: 'مدة العينات، بأيام العمل' },
    ],
    specHead: 'ما يمكنك تحديده', spec: CL_SPEC('ar'),
    moqCap: moq.byWidth.label.ar, colWidth: 'عرض الفوطة', colPieces: 'الحد الأدنى، قطعة',
    faqHead: 'أسئلة العلامات التجارية',
    faq: [
      ['ما الحد الأدنى للطلب؟', `يعتمد على عرض الفوطة: من ${pieces('30–33 cm')} قطعة لعرض 30 إلى 33 سم حتى ${pieces('Jumbo')} قطعة للمقاس الجامبو. البرانس: ${moq.bathrobe.ar}. صباغة القماش: 200 كجم لكل لون.`],
      ['هل يمكنكم نسج شعارنا في الفوطة؟', 'نعم. يعيد قسم التصميم لدينا رسم تصميمك لأنوال الجاكار، كحافة أو كتصميم كامل.'],
      ['كيف تطابقون لوننا؟', `${colourCopy.ar} وتوافق على عينة المعمل قبل الإنتاج.`],
      ['مِمَّ تُصنع الفوط؟', 'كل منتجاتنا من القطن 100%. شهاداتنا في صفحة الجودة.'],
      ['إلى أي أسواق تشحنون؟', `${company.markets.ar}. ${terms.shipping.ar}.`],
    ],
    closeHead: 'أرسل لنا مواصفاتك', closeLine: 'المنتج والمقاس والكمية تكفي للبداية. نرد عليك بعرض سعر عبر البريد الإلكتروني.', closeBtn: 'اطلب عرض سعر',
  },
};

// Page bodies. h = helpers from build.mjs: { A, crumb, close, img, esc }.
export function companyPages(h) {
  const { A, crumb, close, img, esc } = h;
  const head = (c, key, P, media = '') => `<section class="phead deep" aria-labelledby="h1"><div class="wrap phead-grid${media ? '' : ' solo'}">
  <div>${crumb(c, [['home', c.t.homeLabel], [key, P.crumb]])}<h1 id="h1">${esc(P.h1)}</h1><p class="lede">${esc(P.lede)}</p>
    ${P.acts === '' ? '' : `<div class="acts">${P.acts || A(c, 'quote', esc(c.t.quoteBtn), { cls: 'btn', hash: P.q || '' })}</div>`}</div>
  ${media}
</div></section>`;
  const wide = (c, id, pos) => `<figure class="ph ph-wide">${img(id, c, { eager: true, pos, sizes: '(min-width: 60rem) 45vw, 100vw' })}</figure>`;
  // The midnight band: the page's own numbers, set as figures.
  const band = (id, head, figs, { lede = '', note = '', after = '', cls = '' } = {}) => `<section class="band deep${cls}" aria-labelledby="${id}"><div class="wrap">
  <div class="band-head"><h2 id="${id}">${esc(head)}</h2>${lede ? `<p class="lede">${esc(lede)}</p>` : ''}</div>
  <ul class="figs n${figs.length}">${figs.map((f) => `<li data-rise><b class="fig${/[\u0600-\u06FF]/.test(f.n) ? ' fig-w' : /[\u0600-\u06FF]/.test(f.u) ? '' : '" dir="ltr'}">${esc(f.n)}${f.u ? `<small>${esc(f.u)}</small>` : ''}</b><span>${esc(f.l)}</span></li>`).join('')}</ul>
  ${note ? `<p class="band-note">${esc(note)}</p>` : ''}${after}
</div></section>`;
  const reach = (c) => `<div class="reach"><p class="pack-l">${c.l === 'ar' ? 'أو راسلنا واتصل بنا مباشرة' : 'Or write and call directly'}</p><p class="tels"><a href="mailto:${email}">${email}</a><a href="tel:${phones[0].e164}" dir="ltr">${phones[0].display}</a></p></div>`;
  const shut = (c, P, q = '') => close(c, P.closeHead, P.closeLine, P.closeBtn, q, reach(c));
  const stackHead = (id, head, note = '') => `<div class="stack-head"><h2 id="${id}">${esc(head)}</h2>${note ? `<p class="lede">${esc(note)}</p>` : ''}</div>`;
  const rows = (r) => `<dl class="rows">${r.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
  const faq = (id, head, items) => `<section class="faq" aria-labelledby="${id}"><div class="wrap faq-grid">
  <h2 id="${id}">${esc(head)}</h2>
  <div class="faq-list">${items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
</div></section>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }).replace(/</g, '\\u003c')}</script>`;

  return {
    about(c) {
      const P = CO[c.l].about;
      return `${head(c, 'about', P, wide(c, 'B02', '50% 45%'))}
<section class="tl-sec" aria-labelledby="tl-h"><div class="wrap">
  <h2 id="tl-h">${esc(P.tlHead)}</h2>
  <ol class="tl">${P.tl.map(([y, t]) => `<li data-rise><p class="tl-y">${esc(y)}</p><p class="tl-t">${esc(t)}</p></li>`).join('')}</ol>
</div></section>
${band('band-h', P.bandHead, P.figs, { lede: P.bandLede, cls: ' figs-m' })}
<section aria-labelledby="people-h"><div class="wrap split split-top">
  <div><h2 id="people-h">${esc(P.peopleHead)}</h2><p class="lede">${esc(P.peopleLede)}</p></div>
  ${rows(P.people)}
</div></section>
${shut(c, P)}`;
    },
    quality(c) {
      const P = CO[c.l].quality;
      return `${head(c, 'quality', P, wide(c, 'A09', '50% 50%'))}
<section aria-labelledby="cert-h"><div class="wrap">
  ${stackHead('cert-h', P.certHead)}
  <ul class="cert-grid">${P.certs.map((x) => `<li data-rise><span class="cert-k">${esc(x.kind)}</span><span class="cert-n">${esc(x.name)}</span></li>`).join('')}</ul>
</div></section>
${band('band-h', P.bandHead, P.figs, { lede: P.bandLede })}
<section aria-labelledby="ev-h"><div class="wrap">
  ${stackHead('ev-h', P.evHead)}
  <div class="tbl ev"><table><caption class="vh">${esc(P.evCap)}</caption><thead><tr>${P.evCols.map((x) => `<th scope="col">${esc(x)}</th>`).join('')}</tr></thead>
    <tbody>${P.ev.map(([a, b]) => `<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table></div>
</div></section>
${shut(c, P, '?buyer=brand')}`;
    },
    'customer-label'(c) {
      const P = { ...CL[c.l], q: '?buyer=customer-label' };
      const media = `<figure class="ph ph-wide">${img('C23', c, { eager: true, pos: '50% 100%', sizes: '(min-width: 60rem) 45vw, 100vw' })}</figure>`;
      return `${head(c, 'customer-label', P, media)}
<section aria-labelledby="how-h"><div class="wrap">
  ${stackHead('how-h', P.howHead, P.howLede)}
  <ol class="steps6">${P.steps.map(([a, b], i) => `<li data-rise><span class="step-n" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${esc(a)}</h3><p>${esc(b)}</p></li>`).join('')}</ol>
</div></section>
${band('band-h', P.bandHead, P.figs)}
<section aria-labelledby="spec-h"><div class="wrap">
  <h2 id="spec-h">${esc(P.specHead)}</h2>
  <div class="tables">${rows(P.spec)}
    <div class="tbl"><table><caption>${esc(P.moqCap)}</caption><thead><tr><th scope="col">${esc(P.colWidth)}</th><th scope="col">${esc(P.colPieces)}</th></tr></thead>
      <tbody>${moq.byWidth.rows.map((r) => `<tr><th scope="row">${esc(r.width[c.l].replace(/(\d+)–(\d+)/, c.l === 'ar' ? '$1 إلى $2' : '$1 to $2'))}</th><td class="num">${n(r.pieces)}</td></tr>`).join('')}</tbody></table></div>
  </div>
</div></section>
${faq('faq-h', P.faqHead, P.faq)}
${shut(c, P, P.q)}`;
    },
    distributors(c) {
      const P = { ...CO[c.l].distributors, q: '?buyer=importer' };
      return `${head(c, 'distributors', P, wide(c, 'A24', '50% 60%'))}
<section aria-labelledby="rows-h"><div class="wrap">
  <div class="sec-head"><h2 id="rows-h">${esc(P.rowsHead)}</h2>${A(c, 'catalogue', esc(P.catLink), { cls: 'more' })}</div>
  <div class="rows-wide">${rows(P.rows)}</div>
</div></section>
${band('band-h', P.bandHead, P.figs)}
${shut(c, P, P.q)}`;
    },
    catalogue(c) {
      const P = CO[c.l].catalogue;
      const dl = `<a class="btn" href="${c.base}assets/sehely-collection-2021.pdf" download>${esc(P.dl)}</a>`;
      return `${head(c, 'catalogue', { ...P, acts: dl }, wide(c, 'C24', '50% 50%'))}
${band('band-h', P.bandHead, P.figs)}
<section aria-labelledby="in-h"><div class="wrap split">
  <figure class="ph split-ph sq" data-rise>${img('C26', c, { sizes: '(min-width: 60rem) 42vw, 100vw', pos: '50% 50%' })}</figure>
  <div class="stack-head"><h2 id="in-h">${esc(P.inHead)}</h2><p class="lede">${esc(P.inLine)}</p>${A(c, 'products', esc(P.inMore), { cls: 'more' })}</div>
</div></section>
${shut(c, P)}`;
    },
    contact(c) {
      const P = CO[c.l].contact;
      const tel = `<div class="call"><div><h2 class="pack-l">${esc(P.telL)}</h2><ul class="tels">${phones.map((t) => `<li><a href="tel:${t.e164}" dir="ltr">${t.display}</a></li>`).join('')}</ul></div>
    <div><h2 class="pack-l">${esc(P.mailL)}</h2><p class="tels"><a href="mailto:${email}">${email}</a></p></div></div>`;
      return `${head(c, 'contact', P, tel)}
<section aria-labelledby="mill-h"><div class="wrap split split-top">
  ${stackHead('mill-h', P.millHead, P.address)}
  ${rows(P.rows)}
</div></section>
<section class="well" aria-labelledby="dir-h"><div class="wrap split split-top">
  ${stackHead('dir-h', P.dirHead, P.dirLede)}
  <div><ul class="facts-list">${directory.map((d) => `<li>${esc(d.name[c.l])}</li>`).join('')}</ul><p class="note team">${esc(P.team)}</p></div>
</div></section>`;
    },
    privacy(c) {
      const P = CO[c.l].privacy;
      return `${head(c, 'privacy', { ...P, acts: '' })}
<section aria-labelledby="todo-h"><div class="wrap">
  <div class="todo"><h2 id="todo-h">${esc(P.noteHead)}</h2><p>${esc(P.note)}</p><p class="note">${esc(P.ask)}</p></div>
</div></section>`;
    },
  };
}

// The moved page: v2 kept /private-label/ as a stub that forwards to /customer-label/ (query string and hash kept).
export const stub = (lang, href, canon, label) => `<!DOCTYPE html>
<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<title>${label}</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${canon}">
<meta http-equiv="refresh" content="0; url=${href}">
<script>location.replace(${JSON.stringify(href)} + location.search + location.hash);</script>
</head>
<body><p><a href="${href}">${label}</a></p></body>
</html>
`;
