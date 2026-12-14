// v3 demo copy (Step 5b), EN and AR, built from the ruled facts in site/data. The Arabic is a draft for a native trade writer.
// House rules: proof, not boasts; CO8 wording only ("One of Egypt's leading cotton-textile suppliers"); no "best", no
// "the leading" until Q24 gives a source; no dashes as punctuation; "100% cotton" in product copy.
import { company, capacity, departments, certificates } from '../../data/company.mjs';
import { fibre, weaves, colouring, custom, packing, families, moq, terms } from '../../data/products.mjs';
import { colourCopy, yarn } from '../../data/colours.mjs';
import { email, phones } from '../../data/contacts.mjs';

const W = (keys, l) => keys.map((k) => weaves[k][l]).join(l === 'ar' ? '، ' : ', ');
const bath = families.find((f) => f.key === 'bath-towels');
const to = (s, l) => s.replace(/(\d+)\s*[–-]\s*(\d+)/g, l === 'ar' ? '$1 إلى $2' : '$1 to $2');
const NB = '‑'; // non-breaking hyphen for El‑Mahalla

// Range tiles: the photo is the most beautiful of ours that fits the family on midnight and red.
const TILES = [
  { key: 'bath-towels', photo: 'C14', pos: '50% 40%' },
  { key: 'beach-towels', photo: 'C03', pos: '50% 45%' },
  { key: 'pareo', photo: 'C22', pos: '50% 40%' },
  { key: 'kitchen-towels', photo: 'C20', pos: '50% 35%' },
  { key: 'hotel-towels', photo: 'C18', pos: '30% 50%' },
  { key: 'bathrobes', photo: 'B76', pos: '50% 30%' },
];
// Export roll: the ruled countries plus the Middle East (CO8 names it; added 2026-12-12 at the user's word).
const COUNTRIES = [['Italy', 'إيطاليا'], ['United Kingdom', 'المملكة المتحدة'], ['France', 'فرنسا'], ['Spain', 'إسبانيا'], ['Greece', 'اليونان'], ['USA', 'الولايات المتحدة'], ['Australia', 'أستراليا'], ['The Middle East', 'الشرق الأوسط']];
const CHIPS = yarn.filter((_, i) => i % 4 === 1 || i === 107).slice(0, 24);

// Home chapters: one fact each, none repeating the figure band above (so 68, 10 t and 15 t are said once).
const HOME_CHAPTERS = {
  dyeing: { photo: 'A09', stat: { en: '2,000 m² dye house', ar: 'مصبغة 2,000 م²' },
    line: { en: 'Yarn and fabric dyed 200 kg to 1 ton a batch, and checked in our own lab.', ar: 'صباغة الغزل والقماش من 200 كجم إلى طن للدفعة، وفحصها في معملنا.' } },
  warping: { photo: 'A12', stat: { en: 'Every beam to spec', ar: 'كل مطواة حسب المواصفات' },
    line: { en: 'Yarns are set out for the loom to the fabric specification, so every beam is consistent.', ar: 'تُرتّب الخيوط للنول حسب مواصفات القماش، لتأتي كل مطواة متسقة.' } },
  weaving: { photo: 'A14', stat: { en: 'Your design on the loom', ar: 'تصميمك على النول' },
    line: { en: 'Our graphic department draws your design for the jacquard looms.', ar: 'قسم التصميم لدينا يرسم تصميمك لأنوال الجاكار.' } },
  shearing: { photo: 'A18', stat: { en: '15,000+ pieces a day', ar: 'أكثر من 15,000 قطعة يومياً' },
    line: { en: 'Surface fibres are trimmed for a smooth, even pile.', ar: 'تُقص الألياف الزائدة على السطح لوبر ناعم ومتساوٍ.' } },
  confection: { photo: 'A24', stat: { en: 'Packed to your label', ar: 'تغليف باسم علامتك' },
    line: { en: 'Sewn, hemmed and inspected, then packed with your hang tag, label or poly bag.', ar: 'خياطة وتشريج وفحص، ثم تغليف ببطاقتك أو ملصقك أو كيسك.' } },
};

// Manufacturing, EN and AR: six departments in the mill's own order (CA6). Each fact is said once on the page: the
// figures sit in their department, and the prose under them does not repeat them. The Arabic is a draft for a native
// trade writer (Phase 4 Step 5).
const DEPTS = {
  dyeing: { photo: 'A09', figs: [{ n: '15', u: ['t', 'طن'], l: ['dyed a day', 'صباغة يومياً'] }, { n: '2,000', u: ['m²', 'م²'], l: ['dye house', 'مساحة المصبغة'] }],
    line: ['Yarn and fabric are dyed here, then matched and checked in our own laboratory.', 'هنا يُصبغ الغزل والقماش، ثم يُطابق اللون ويُفحص في معملنا.'],
    more: [['Batches from 200 kg to 1 ton', 'دفعات من 200 كجم إلى طن واحد'], ['We also dye for other mills', 'نصبغ أيضاً لمصانع أخرى']] },
  warping: { photo: 'A11', stat: ['Every beam to the fabric spec', 'كل مطواة حسب مواصفات القماش'],
    line: ['Yarns are prepared and set out for the loom to the fabric specification, so every beam runs the same.', 'تُجهّز الخيوط وتُرتّب للنول حسب مواصفات القماش، لتأتي كل مطواة على النسق نفسه.'], more: [] },
  weaving: { photo: 'A14', figs: [{ n: '68', u: ['', ''], l: ['jacquard looms', 'نول جاكار'] }, { n: '10', u: ['t', 'طن'], l: ['woven a day', 'نسيج يومياً'] }],
    line: ['Our graphic department draws your design for the looms: a border, a logo or an all-over pattern.', 'قسم التصميم لدينا يرسم تصميمك للأنوال: حافة أو شعار أو نقشة كاملة.'], more: [] },
  shearing: { photo: 'A18', figs: [{ n: '15,000+', u: ['', ''], l: ['pieces a day', 'قطعة يومياً'] }],
    line: ['Surface fibres are trimmed for a smooth, even pile.', 'تُقص الألياف الزائدة على السطح لوبر ناعم ومتساوٍ.'], more: [] },
  prewash: { photo: 'A21', stat: ['Clean and stable before finishing', 'قماش نظيف ومستقر قبل التجهيز'],
    line: ['Washing removes impurities and processing residue before the cloth is finished.', 'يزيل الغسيل الشوائب وبقايا التصنيع قبل تجهيز القماش.'], more: [] },
  confection: { photo: 'A24', stat: ['Hang tag, printed label or poly bag', 'بطاقة معلقة أو ملصق مطبوع أو كيس بلاستيك'],
    line: ['Sewn, assembled and finished to your specification, then inspected and packed in separate departments.', 'الخياطة والتجميع والتشطيب حسب مواصفاتك، ثم الفحص والتغليف في أقسام منفصلة.'],
    more: [['Automatic length-sewing and cross-hemming machines', 'ماكينات خياطة طولية آلية وماكينة تشريج عرضي']] },
};
const dept = (d, i) => { const x = DEPTS[d.key]; return { key: d.key, name: d.name[i ? 'ar' : 'en'], photo: x.photo,
  figs: x.figs && x.figs.map((f) => ({ n: f.n, u: f.u[i], l: f.l[i] })), stat: x.stat && x.stat[i], line: x.line[i], more: x.more.map((m) => m[i]) }; };

function lang(l) {
  const ar = l === 'ar';
  const t = (en, a) => (ar ? a : en);
  return {
    l, ar, dir: ar ? 'rtl' : 'ltr',
    name: company.name.short[l], legal: company.name.legal[l], former: company.formerLine[l], address: company.address[l],
    skip: t('Skip to content', 'انتقل إلى المحتوى'), menu: t('Menu', 'القائمة'), close: t('Close', 'إغلاق'),
    homeLabel: t('Home', 'الرئيسية'), mainNav: t('Main', 'القائمة الرئيسية'), footNav: t('Footer', 'روابط التذييل'), footMore: t('More', 'المزيد'),
    quoteBtn: t('Request a quote', 'اطلب عرض سعر'),
    figsHead: t('The mill in figures', 'المصنع بالأرقام'),
    figs: [
      { n: '68', u: '', label: t('jacquard looms', 'نول جاكار') },
      { n: '10', u: t('t', 'طن'), label: t('woven a day', 'نسيج يومياً') },
      { n: '15', u: t('t', 'طن'), label: t('dyed a day, own lab', 'صباغة يومياً، بمعمل خاص') },
      { n: '1956', u: '', label: t('weaving since', 'ننسج منذ') },
    ],
    legalNote: t('Design demo for review, not the live site.', 'عرض تصميم للمراجعة، وليس الموقع الفعلي. النص العربي مسودة للمراجعة.'),

    home: {
      title: t(`Aktan Misr: towels woven and dyed in El${NB}Mahalla since 1956`, 'أقطان مصر: فوط تُنسج وتُصبغ في المحلة الكبرى منذ 1956'),
      desc: t('Aktan Misr weaves, dyes and packs 100% cotton towels for brands, importers and hotels, on 68 jacquard looms in El-Mahalla El-Kubra, Egypt.',
              'أقطان مصر تنسج وتصبغ وتغلف فوطاً من القطن 100% للعلامات التجارية والمستوردين والفنادق، على 68 نول جاكار في المحلة الكبرى.'),
      h1: t('Egyptian towels, woven and dyed for export', 'فوط مصرية تُنسج وتُصبغ للتصدير'),
      lede: t('One of Egypt’s leading cotton-textile suppliers, from yarn to packed carton.',
              'من أبرز موردي المنسوجات القطنية في مصر، من الغزل إلى الكرتونة.'),
      seeMill: t('See the mill', 'شاهد المصنع'),
      bandNote: t(`Founded in 1956 by Mohamed Ali Sehely in El${NB}Mahalla El${NB}Kubra, and known for decades as Sehely Textile & Dyeing.`,
                  'أسسها محمد علي سهيلي عام 1956 في المحلة الكبرى، وعُرفت لعقود باسم سهيلي للنسيج والصباغة.'),
      millHead: t('One mill, from yarn to packed carton', 'مصنع واحد، من الغزل إلى الكرتونة'),
      millMore: t('All six departments', 'الأقسام الستة كاملة'),
      chapters: departments.filter((d) => HOME_CHAPTERS[d.key]).map((d) => ({ name: d.name[l], ...HOME_CHAPTERS[d.key], stat: HOME_CHAPTERS[d.key].stat[l], line: HOME_CHAPTERS[d.key].line[l] })),
      rangeHead: t('Eight families, each to your design', 'ثماني عائلات، كلها بتصميمك'),
      rangeMore: t('All eight families', 'العائلات الثماني كاملة'),
      tiles: TILES.map((x) => { const f = families.find((y) => y.key === x.key); return { ...x, name: f.name[l], sub: f.border ? f.border[l] : W(f.weaves, l) }; }),
      labelHead: t('Your label, made in our mill', 'علامتك، تُصنع في مصنعنا'),
      labelRows: [
        [t('Design', 'التصميم'), capacity.graphics[l]],
        [t('Colour', 'اللون'), t('Matched in our own dye house and lab', 'يُطابق في مصبغتنا ومعملنا')],
        [t('Label and packing', 'الملصق والتغليف'), packing.map((p) => p[l]).join(ar ? '، ' : ', ')],
      ],
      colourHead: t('108 yarn shades, or your sample matched', '108 درجة لون للغزل، أو نطابق عينتك'),
      colourCopy: colourCopy[l],
      colourNote: t('Screen colours are approximate. Confirm against the physical card or a lab dip.', 'ألوان الشاشة تقريبية. يُعتمد الكارت الفعلي أو عينة المعمل.'),
      chipsLabel: t('A sample of the yarn colour card', 'عينة من كارت ألوان الغزل'),
      chips: CHIPS.map((c) => ({ code: c.code, hex: c.hex })),
      proofHead: t(`Certified, and exported from El${NB}Mahalla`, 'شهادات معتمدة، وتصدير من المحلة الكبرى'),
      certHead: t('Certificates', 'الشهادات'),
      certs: certificates.filter((c) => c.publish).map((c) => c.name[l]),
      exportHead: t('Export markets include', 'من أسواق التصدير'),
      countries: COUNTRIES.map((c) => c[ar ? 1 : 0]),
      closeHead: t('Tell us what to make', 'أخبرنا بما نصنعه لك'),
      closeLine: t('Product, size and quantity are enough to start. We reply by email with a quote.', 'المنتج والمقاس والكمية تكفي للبداية. نرد عليك بعرض سعر عبر البريد الإلكتروني.'),
      closeBtn: t('Request a quote', 'اطلب عرض سعر'),
    },

    products: {
      title: t('Towels, bathrobes, pareo and Ihram in 100% cotton | Aktan Misr', 'فوط وبرانس وباريو وملابس إحرام من القطن 100% | أقطان مصر'),
      desc: t('Eight families in 100% cotton from a mill in El-Mahalla El-Kubra, Egypt: bath, hotel, kitchen and beach towels, bathrobes, pareo, ponchos and Ihram, to your design.', 'ثماني عائلات من القطن 100% من مصنع في المحلة الكبرى بمصر: فوط الحمام والفنادق والمطبخ والشاطئ، والبرانس والباريو والبونشو وملابس الإحرام، بتصميمك.'),
      crumb: t('Products', 'المنتجات'),
      h1: t('Eight families, one cotton', 'ثماني عائلات، قطن واحد'),
      lede: t(`Every family is ${fibre.en} and takes your design, colour and label. ${custom.en}.`, `كل العائلات من ${fibre.ar}، وتُصنع بتصميمك ولونك وعلامتك. ${custom.ar}.`),
      listLabel: t('Product families', 'عائلات المنتجات'),
      ihramSub: t('For Hajj and Umrah', 'للحج والعمرة'),
      refL: (gsm) => t(`cm, ${gsm} GSM reference`, `سم، المرجع بوزن ${gsm} GSM`),
      garmentL: t('garment sizes', 'مقاسات البرنس'), setsL: t('sets per design, minimum', 'طقم لكل تصميم، الحد الأدنى'),
      madeL: t('Made to order', 'حسب الطلب'), ponchoSub: t('Hooded, in your stripes and colours', 'بقلنسوة، بخطوطك وألوانك'),
      garmentN: t('M to XXL', 'M إلى XXL'),
      closeHead: t('Not sure which family?', 'لم تحدد العائلة بعد؟'),
      closeLine: t('Tell us what you sell and to whom. We reply by email with the lines that fit and a quote.', 'أخبرنا بما تبيعه ولمن. نرد عليك عبر البريد الإلكتروني بالأصناف المناسبة وعرض سعر.'),
      closeBtn: t('Request a quote', 'اطلب عرض سعر'),
    },
    bath: {
      title: t('Bath and face towels in 100% cotton | Aktan Misr', 'فوط حمام ووجه من القطن 100% | أقطان مصر'),
      desc: t('Terry, velour and jacquard bath and face towels in 100% cotton, made to your size, weight and label. Sizes, minimum orders and samples.',
              'فوط حمام ووجه من التيري والقطيفة والجاكار بالقطن 100%، بمقاسك ووزنك وعلامتك. المقاسات والحد الأدنى للطلب والعينات.'),
      crumbProducts: t('Products', 'المنتجات'),
      name: bath.name[l],
      h1: t('Bath and face towels', 'فوط حمام ووجه'),
      lede: t('Terry, velour and jacquard in 100% cotton, to your size and label.', 'تيري وقطيفة وجاكار من القطن 100%، بمقاسك وعلامتك.'),
      sizesLink: t('Sizes and minimums', 'المقاسات والحد الأدنى'),
      specHead: t('Two reference towels from the mill', 'فوطتان مرجعيتان من المصنع'),
      refs: bath.reference.map((r) => ({ label: r.label[l], size: `${r.size[0]} × ${r.size[1]}`, gsm: r.gsm, g: r.grams })),
      cm: t('cm', 'سم'), gsmL: 'GSM', weightL: t('Weight', 'الوزن'), g: t('g', 'جم'),
      facts: [
        [t('Fibre', 'الألياف'), fibre[l]],
        [t('Weaves', 'النسيج'), W(bath.weaves, l)],
        [t('Colour', 'اللون'), colouring[l]],
        [t('Design', 'التصميم'), capacity.graphics[l]],
        [t('Sizes and GSM', 'المقاسات والوزن'), custom[l]],
      ],
      sizesHead: t('Seven sizes, minimums by width', 'سبعة مقاسات، والحد الأدنى حسب العرض'),
      sizesCap: t('Standard sizes, in centimetres and inches', 'المقاسات القياسية بالسنتيمتر والبوصة'),
      colCm: t('Centimetres', 'سنتيمتر'), colIn: t('Inches', 'بوصة'), colW: t('Piece weight', 'وزن القطعة'),
      handTowel: to(bath.handTowel[l], l).replace('×', ' × '),
      moqCap: moq.byWidth.label[l],
      colWidth: t('Towel width', 'عرض الفوطة'), colPieces: t('Minimum, pieces', 'الحد الأدنى، قطعة'),
      moqRows: moq.byWidth.rows.map((r) => ({ w: to(r.width[l], l), p: r.pieces.toLocaleString('en-US') })),
      pieceDyed: t(`Piece-dyed colours: ${moq.pieceDyed.en.replace(' (piece-dyed)', '')}.`, `صباغة القماش: ${moq.pieceDyed.ar.replace(' (صباغة القماش)', '')}.`),
      packHead: t('Label, packing and samples', 'الملصق والتغليف والعينات'),
      pack: packing.map((p) => p[l]),
      packLine: t(`${terms.samples.en}. ${terms.shipping.en}.`, `${terms.samples.ar}. ${terms.shipping.ar}.`),
      packCaption: t('Woven borders carrying a customer logo', 'حواف منسوجة تحمل شعار العميل'),
      faqHead: t('Buyer questions', 'أسئلة المشترين'),
      faq: [
        [t('What are your bath towels made of?', 'مِمَّ تُصنع فوط الحمام لديكم؟'),
         t('100% cotton: terry, velour or jacquard, yarn-dyed or piece-dyed in our own dye house.', 'من القطن 100%: تيري أو قطيفة أو جاكار، بصباغة الغزل أو القماش في مصبغتنا.')],
        [t('What is the minimum order?', 'ما الحد الأدنى للطلب؟'),
         t('It depends on the width: from 6,000 pieces at 30 to 33 cm down to 500 for jumbo sizes.', 'يعتمد على العرض: من 6,000 قطعة لعرض 30 إلى 33 سم حتى 500 قطعة للمقاس الجامبو.')],
        [t('Can you weave our logo or design?', 'هل يمكنكم نسج شعارنا أو تصميمنا؟'), t(`Yes. ${capacity.graphics.en}.`, `نعم. ${capacity.graphics.ar}.`)],
        [t('Can you match our colour?', 'هل يمكنكم مطابقة لوننا؟'), colourCopy[l]],
      ],
      closeHead: t('Quote bath towels', 'اطلب عرض سعر لفوط الحمام'),
      closeLine: t('Bath towels start on line 1 of the form.', 'تبدأ فوط الحمام في السطر الأول من النموذج.'),
      closeBtn: t('Request a quote', 'اطلب عرض سعر'),
    },
    terms: { samples: terms.samples[l], ship: terms.shipping[l] },
  };
}

export const MFG = {
  en: {
    title: 'Manufacturing: six departments under one roof | Aktan Misr',
    desc: 'Dyeing, warping, weaving, shearing, pre-washing and packing in one mill in El-Mahalla El-Kubra: 68 jacquard looms, 15 tons a day dyed, our own lab.',
    h1: 'Six departments under one roof',
    crumb: 'Manufacturing', finishLabel: 'Finishing and packing',
    lede: `A site of more than 30,000 m² in El${NB}Mahalla El${NB}Kubra, Egypt, weaving since 1956.`,
    heroPhoto: 'A12',
    deptsHead: 'From dyed yarn to packed carton',
    deptsBtn: 'See the six departments',
    depts: departments.map((d) => dept(d, 0)),
    qualHead: 'Checked in our lab, certified by others',
    qualLine: 'Every shade is checked in our laboratory before it ships. The mill holds these certificates:',
    certs: certificates.filter((c) => c.publish).map((c) => c.name.en),
    closeHead: 'Visit the mill, or send a spec',
    closeLine: 'Mill visits and samples are arranged by email. Send what you need and we reply with a quote.',
  },
  ar: {
    title: 'التصنيع: ستة أقسام تحت سقف واحد | أقطان مصر',
    desc: 'الصباغة والتسدية والنسيج والقص والغسيل المبدئي والتغليف في مصنع واحد بالمحلة الكبرى: 68 نول جاكار، وصباغة 15 طناً يومياً، ومعمل خاص بنا.',
    h1: 'ستة أقسام تحت سقف واحد',
    crumb: 'التصنيع', finishLabel: 'التجهيز والتغليف',
    lede: `${company.site.ar} في المحلة الكبرى بمصر، ننسج فيه منذ 1956.`,
    heroPhoto: 'A12',
    deptsHead: 'من الغزل المصبوغ إلى الكرتونة',
    deptsBtn: 'شاهد الأقسام الستة',
    depts: departments.map((d) => dept(d, 1)),
    qualHead: 'نفحصها في معملنا، وتعتمدها جهات أخرى',
    qualLine: 'نفحص كل درجة لون في معملنا قبل الشحن. ويحمل المصنع هذه الشهادات:',
    certs: certificates.filter((c) => c.publish).map((c) => c.name.ar),
    closeHead: 'زر المصنع، أو أرسل مواصفاتك',
    closeLine: 'تُرتّب زيارات المصنع والعينات عبر البريد الإلكتروني. أرسل ما تحتاجه ونرد عليك بعرض سعر.',
  },
};

const QUOTE_EN = {
  title: 'Request a quote for towels and bathrobes | Aktan Misr',
  desc: 'Ask Aktan Misr for a quote: add one line per item with product, size and quantity. Samples in under 7 working days.',
  h1: 'Request a quote', formLabel: 'Quote form',
  lede: 'One line per item. We reply by email with a quote.',
  buyerLegend: 'You are buying for',
  buyers: [['A brand or retailer', 'brand'], ['An importer or distributor', 'importer'], ['A hotel or resort', 'hotel'], ['Something else', 'other']],
  itemsLegend: 'What to make',
  product: 'Product', size: 'Size', qty: 'Quantity, pieces',
  choose: 'Choose', otherSize: 'Other size (say which in the message)',
  products: families.filter((f) => f.reference || f.garmentSizes || f.isNew).map((f) => [f.name.en, f.key]),
  sizes: bath.sizes.map(([w, h]) => `${w} × ${h} cm`),
  robeSizes: ['M', 'L', 'XL', 'XXL'],
  remove: 'Remove item', add: 'Add another item',
  qtyHint: 'Minimums start at 500 pieces for jumbo sizes.',
  hotelLegend: 'Your hotels',
  props: 'Number of properties', rooms: 'Rooms in total',
  aboutLegend: 'About you',
  name: 'Name', company: 'Company', email: 'Email', country: 'Delivery country', when: 'Delivery wanted by',
  whenHint: 'Optional. Month and year, like March 2027.',
  file: 'Design or spec sheet', fileHint: 'Optional. PDF, image or spreadsheet.', fileBtn: 'Choose a file', fileNone: 'No file chosen',
  message: 'Anything else', messageHint: 'Weights, colours, label and packing, or a size not listed.',
  send: 'Send request',
  errEmail: 'Enter an email address so we can reply, like name@company.com.',
  errQty: 'Enter a quantity for line 1.',
  errProduct: 'Choose a product for line 1.',
  errSummary: 'Check the fields marked below, then send again.',
  notSent: `Nothing was sent: this demo form is not connected yet. To ask for a quote today, email ${email}.`,
  stepsHead: 'What happens next',
  steps: ['We read your request and reply by email with a quote.', `${terms.samples.en}.`, `${terms.shipping.en}.`],
  collHead: 'Collection 2021',
  collLink: 'Download the 2021 collection', collMeta: 'PDF, 17 pages, 4.6 MB',
  contactLine: 'Rather write or call?',
  contactEmail: email, phone: phones[0],
};

// The Arabic quote page (v2 has it in Arabic). Draft for a native trade writer.
const QUOTE_AR = {
  title: 'اطلب عرض سعر للفوط والبرانس | أقطان مصر',
  desc: 'اطلب عرض سعر من أقطان مصر: أضف سطراً لكل صنف بالمنتج والمقاس والكمية. العينات خلال أقل من 7 أيام عمل.',
  h1: 'اطلب عرض سعر', formLabel: 'نموذج طلب عرض السعر',
  lede: 'سطر لكل صنف، ونرد عليك بعرض سعر عبر البريد الإلكتروني.',
  buyerLegend: 'تشتري لصالح',
  buyers: [['علامة تجارية أو متجر', 'brand'], ['مستورد أو موزع', 'importer'], ['فندق أو منتجع', 'hotel'], ['جهة أخرى', 'other']],
  itemsLegend: 'ما نصنعه لك',
  product: 'المنتج', size: 'المقاس', qty: 'الكمية بالقطعة',
  choose: 'اختر', otherSize: 'مقاس آخر (اذكره في الرسالة)',
  products: families.filter((f) => f.reference || f.garmentSizes || f.isNew).map((f) => [f.name.ar, f.key]),
  sizes: bath.sizes.map(([w, h]) => `${w} × ${h} سم`),
  robeSizes: ['M', 'L', 'XL', 'XXL'],
  remove: 'احذف الصنف', add: 'أضف صنفاً آخر',
  qtyHint: 'يبدأ الحد الأدنى من 500 قطعة للمقاسات الجامبو.',
  hotelLegend: 'فنادقك',
  props: 'عدد الفنادق', rooms: 'إجمالي عدد الغرف',
  aboutLegend: 'بياناتك',
  name: 'الاسم', company: 'الشركة', email: 'البريد الإلكتروني', country: 'بلد التسليم', when: 'موعد التسليم المطلوب',
  whenHint: 'اختياري. الشهر والسنة، مثل مارس 2027.',
  file: 'التصميم أو ورقة المواصفات', fileHint: 'اختياري. ملف PDF أو صورة أو جدول بيانات.', fileBtn: 'اختر ملفاً', fileNone: 'لم يُختر ملف',
  message: 'ملاحظات أخرى', messageHint: 'الأوزان والألوان والملصق والتغليف، أو مقاس غير مذكور.',
  send: 'أرسل الطلب',
  errEmail: 'أدخل بريداً إلكترونياً لنرد عليك، مثل name@company.com.',
  errQty: 'أدخل الكمية في السطر 1.',
  errProduct: 'اختر المنتج في السطر 1.',
  errSummary: 'راجع الحقول المحددة أدناه، ثم أرسل مرة أخرى.',
  notSent: `لم يُرسل شيء: نموذج العرض هذا غير متصل بعد. لطلب عرض سعر اليوم، راسلنا على ${email}.`,
  stepsHead: 'ما يحدث بعد ذلك',
  steps: ['نقرأ طلبك ونرد عليك بعرض سعر عبر البريد الإلكتروني.', `${terms.samples.ar}.`, `${terms.shipping.ar}.`],
  collHead: 'تشكيلة 2021',
  collLink: 'حمّل تشكيلة 2021', collMeta: 'ملف PDF، 17 صفحة، 4.6 ميجابايت',
  contactLine: 'تفضّل الكتابة أو الاتصال؟',
  contactEmail: email, phone: phones[0],
};
export const QUOTE = { en: QUOTE_EN, ar: QUOTE_AR };

export const COPY = { en: lang('en'), ar: lang('ar') };
