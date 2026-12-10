// Demo copy, EN and AR, built from the ruled data in site/data. Arabic is a draft for a native trade writer.
// House rules: proof, not boasts; CO8 wording only ("One of Egypt's leading cotton-textile suppliers"); no dashes in copy.
import { company, capacity, departments, certificates } from '../../../data/company.mjs';
import { fibre, weaves, colouring, custom, packing, families, moq, terms } from '../../../data/products.mjs';
import { colourCopy, yarn } from '../../../data/colours.mjs';

const W = (keys, l) => keys.map((k) => weaves[k][l]).join(l === 'ar' ? '، ' : ', ');
const inch = (cm) => { const v = Math.round((cm / 2.54) * 10) / 10; return String(v).replace(/\.0$/, ''); };
const bath = families.find((f) => f.key === 'bath-towels');
const dash = (s) => s.replace(/(\d+)\s*[–-]\s*(\d+)/g, '$1 to $2');
const dashAr = (s) => s.replace(/(\d+)\s*[–-]\s*(\d+)/g, '$1 إلى $2');

// Photos fixed to facts (mill departments, product families); palette photos (p1..p3) come from each direction.
export const TILES = [
  { key: 'bath-towels', photo: 'C25', alts: ['C14', 'C18'], pos: '50% 50%', href: 'bath-towels.html' },
  { key: 'beach-towels', photo: 'B10', alts: ['C03', 'C01'], pos: '50% 60%' },
  { key: 'pareo', photo: 'C22', alts: ['B24'], pos: '50% 40%' },
  { key: 'kitchen-towels', photo: 'C19', alts: ['B52', 'C20'], pos: '50% 50%' },
  { key: 'hotel-towels', photo: 'B59', alts: ['C18'], pos: '50% 50%' },
  { key: 'bathrobes', photo: 'B76', alts: ['B78'], pos: '50% 30%' },
];
const CHAPTER_PHOTO = { dyeing: 'A09', warping: 'A12', weaving: 'A15', shearing: 'A18', confection: 'A24' };
const CHAPTER_STAT = {
  dyeing: { en: '15 t a day', ar: '15 طناً يومياً' },
  warping: { en: 'To your spec', ar: 'حسب مواصفاتك' },
  weaving: { en: '68 jacquard looms', ar: '68 نول جاكار' },
  shearing: { en: '15,000+ pieces a day', ar: 'أكثر من 15,000 قطعة يومياً' },
  confection: { en: 'Packed to your label', ar: 'تغليف باسم علامتك' },
};
const CHAPTER_LINE = {
  dyeing: { en: 'Yarn and fabric dyed in a 2,000 m² dye house, 200 kg to 1 ton a batch, checked in our own lab.',
            ar: 'صباغة الغزل والقماش في مصبغة مساحتها 2,000 م²، من 200 كجم إلى طن للدفعة، مع معمل خاص بنا.' },
  warping: { en: 'Yarns are set out for the loom to the fabric specification, so every beam is consistent.',
             ar: 'تُرتّب الخيوط للنول حسب مواصفات القماش، لتأتي كل مطواة متسقة.' },
  weaving: { en: 'Your own designs, drawn for the looms by our graphic department, at about 10 tons a day.',
             ar: 'تصاميمك يرسمها قسم التصميم لدينا لأنوال الجاكار، بطاقة نحو 10 أطنان يومياً.' },
  shearing: { en: 'Surface fibres are trimmed for a smooth, even pile.',
              ar: 'تُقص الألياف الزائدة على السطح لوبر ناعم ومتساوٍ.' },
  confection: { en: 'Sewn, hemmed and inspected, then packed with your hang tag, label or poly bag.',
                ar: 'خياطة وتشريج وفحص، ثم تغليف ببطاقتك أو ملصقك أو كيسك.' },
};
const COUNTRIES = [
  ['Italy', 'إيطاليا'], ['United Kingdom', 'المملكة المتحدة'], ['France', 'فرنسا'], ['Spain', 'إسبانيا'],
  ['Greece', 'اليونان'], ['USA', 'الولايات المتحدة'], ['Australia', 'أستراليا'],
];
// 24 shades spread across the 108-shade card, in card order.
const CHIPS = yarn.filter((_, i) => i % 4 === 1 || i === 107).slice(0, 24);

function lang(l) {
  const ar = l === 'ar';
  const t = (en, a) => (ar ? a : en);
  return {
    l, ar, dir: ar ? 'rtl' : 'ltr',
    name: company.name.short[l],
    legal: company.name.legal[l],
    former: company.formerLine[l],
    address: company.address[l],
    skip: t('Skip to content', 'انتقل إلى المحتوى'),
    menu: t('Menu', 'القائمة'), close: t('Close', 'إغلاق'),
    home: t('Home', 'الرئيسية'),
    nav: [
      [t('Customer label', 'علامة العميل'), 'index.html#label'],
      [t('Products', 'المنتجات'), 'bath-towels.html'],
      [t('Hotels', 'الفنادق'), 'index.html#products'],
      [t('Manufacturing', 'التصنيع'), 'index.html#mill'],
      [t('Quality', 'الجودة'), 'index.html#proof'],
      [t('About', 'من نحن'), 'index.html#since'],
    ],
    other: t('عربي', 'English'), otherLang: t('ar', 'en'),
    quoteBtn: t('Request a quote', 'اطلب عرض سعر'),
    seeMill: t('See the mill', 'شاهد المصنع'),
    lede: t("One of Egypt's leading cotton-textile suppliers: yarn to packed carton in one mill.",
            'من أبرز موردي المنسوجات القطنية في مصر: من الغزل إلى الكرتونة في مصنع واحد.'),
    figsHead: t('The mill in figures', 'المصنع بالأرقام'),
    figs: [
      { n: '68', u: '', label: t('jacquard looms', 'نول جاكار') },
      { n: '10', u: t('t', 'طن'), label: t('woven a day', 'نسيج يومياً') },
      { n: '15', u: t('t', 'طن'), label: t('dyed a day, own lab', 'صباغة يومياً، بمعمل خاص') },
      { n: '1956', u: '', label: t('weaving since', 'ننسج منذ') },
    ],
    site: t('A site of more than 30,000 m² in El‑Mahalla El-Kubra, the heart of Egyptian textiles.',
            'موقع تزيد مساحته على 30,000 م² في المحلة الكبرى، قلب صناعة النسيج في مصر.'),
    millHead: t('One mill, from yarn to packed carton', 'مصنع واحد، من الغزل إلى الكرتونة'),
    chapters: departments.filter((d) => CHAPTER_PHOTO[d.key]).map((d) => ({
      key: d.key, name: d.name[l], stat: CHAPTER_STAT[d.key][l], line: CHAPTER_LINE[d.key][l], photo: CHAPTER_PHOTO[d.key],
    })),
    rangeHead: t('Six towel families, each to your design', 'ست عائلات من الفوط، كلها بتصميمك'),
    rangeMore: t('Bath towel specifications', 'مواصفات فوط الحمام'),
    tiles: TILES.map((x) => {
      const f = families.find((y) => y.key === x.key);
      const sub = f.border ? f.border[l] : W(f.weaves, l);
      return { ...x, name: f.name[l], sub };
    }),
    labelHead: t('Your label, made in our mill', 'علامتك، تُصنع في مصنعنا'),
    labelRows: [
      [t('Design', 'التصميم'), capacity.graphics[l]],
      [t('Colour', 'اللون'), t('Matched in our own dye house and lab', 'يُطابق في مصبغتنا ومعملنا')],
      [t('Label and packing', 'الملصق والتغليف'), packing.map((p) => p[l]).join(ar ? '، ' : ', ')],
    ],
    colourHead: t('108 yarn shades, or your sample matched', '108 درجة لون للغزل، أو نطابق عينتك'),
    colourCopy: colourCopy[l],
    colourNote: t('Screen colours are approximate. Confirm against the physical card or a lab dip.',
                  'ألوان الشاشة تقريبية. يُعتمد الكارت الفعلي أو عينة المعمل.'),
    chipsLabel: t('A sample of the yarn colour card', 'عينة من كارت ألوان الغزل'),
    chips: CHIPS.map((c) => ({ code: c.code, hex: c.hex })),
    proofHead: t('Certified, and exported to Europe, the USA and Australia', 'شهادات معتمدة، وتصدير إلى أوروبا والولايات المتحدة وأستراليا'),
    certHead: t('Certificates', 'الشهادات'),
    certs: certificates.filter((c) => c.publish).map((c) => c.name[l]),
    exportHead: t('Export markets include', 'من أسواق التصدير'),
    countries: COUNTRIES.map((c) => c[ar ? 1 : 0]),
    sinceHead: t('Weaving in El‑Mahalla since 1956', 'ننسج في المحلة الكبرى منذ 1956'),
    sinceLine: t('Founded in 1956 by Mohamed Ali Sehely, and known for decades as Sehely Textile & Dyeing.',
                 'أسسها محمد علي سهيلي عام 1956، وعُرفت لعقود باسم سهيلي للنسيج والصباغة.'),
    // Quote
    quoteHead: t('Request a quote', 'اطلب عرض سعر'),
    quoteLine: t('Add one line per item and we reply with a quote.', 'أضف سطراً لكل منتج، ونرد بعرض سعر.'),
    buyer: t('Buyer type', 'نوع المشتري'),
    buyers: [[t('Brand or retailer', 'علامة تجارية أو متجر'), 'brand'], [t('Importer or distributor', 'مستورد أو موزع'), 'importer'], [t('Hotel', 'فندق'), 'hotel'], [t('Other', 'أخرى'), 'other']],
    items: t('Items', 'المنتجات'),
    product: t('Product', 'المنتج'), size: t('Size', 'المقاس'), qty: t('Quantity', 'الكمية'),
    pieces: t('pieces', 'قطعة'),
    remove: t('Remove item', 'حذف المنتج'), add: t('Add an item', 'أضف منتجاً'),
    otherSize: t('Other size', 'مقاس آخر'),
    products: families.filter((f) => f.reference || f.garmentSizes).map((f) => [f.name[l], f.key]),
    sizes: bath.sizes.map(([w, h]) => `${w} × ${h} cm`.replace('cm', ar ? 'سم' : 'cm')),
    hotelProps: t('Properties', 'عدد الفنادق'), hotelRooms: t('Rooms', 'عدد الغرف'),
    country: t('Delivery country', 'بلد التسليم'), email: t('Email', 'البريد الإلكتروني'), message: t('Message', 'رسالتك'),
    send: t('Send request', 'أرسل الطلب'),
    notSent: t('This demo form is not connected, so nothing was sent.', 'هذا نموذج تجريبي غير متصل، لذلك لم يُرسل شيء.'),
    needEmail: t('Add an email so we can reply.', 'أضف بريداً إلكترونياً لنرد عليك.'),
    collHead: t('Collection 2021', 'مجموعة 2021'),
    collLine: t('The collection catalogue (PDF) sits here at launch.', 'يتوفر هنا كتالوج المجموعة (PDF) عند الإطلاق.'),
    samples: terms.samples[l], ship: terms.shipping[l],
    footNote: t('Design demo for review, not the live site.', 'عرض تصميم للمراجعة، وليس الموقع الفعلي. النص العربي مسودة للمراجعة.'),
    // Bath towels page
    bath: {
      crumbProducts: t('Products', 'المنتجات'),
      name: bath.name[l],
      title: t('Bath and face towels', 'فوط حمام ووجه'),
      lede: t('Terry, velour and jacquard in 100% cotton, to your size, weight and label.',
              'تيري وقطيفة وجاكار من القطن 100%، بمقاسك ووزنك وعلامتك.'),
      moqLink: t('Minimum orders', 'الحد الأدنى للطلب'),
      specHead: t('The cloth, as specified', 'القماش ومواصفاته'),
      refs: bath.reference.map((r) => ({ label: r.label[l], size: `${r.size[0]} × ${r.size[1]}`, gsm: r.gsm, g: r.grams })),
      cm: t('cm', 'سم'), gsmL: 'GSM', weightL: t('Weight', 'الوزن'), g: t('g', 'جم'),
      facts: [
        [t('Fibre', 'الألياف'), fibre[l]],
        [t('Weaves', 'النسيج'), W(bath.weaves, l)],
        [t('Colour', 'اللون'), colouring[l]],
        [t('Design', 'التصميم'), capacity.graphics[l]],
        [t('Sizes and GSM', 'المقاسات والوزن'), custom[l]],
      ],
      sizesHead: t('Sizes and minimum orders', 'المقاسات والحد الأدنى للطلب'),
      sizesCap: t('Standard sizes, in centimetres and inches', 'المقاسات القياسية بالسنتيمتر والبوصة'),
      colCm: t('Centimetres', 'سنتيمتر'), colIn: t('Inches', 'بوصة'), colW: t('Piece weight', 'وزن القطعة'),
      sizes: bath.sizes.map(([w, h]) => {
        const ref = bath.reference.find((r) => r.size[0] === w && r.size[1] === h);
        return { cm: `${w} × ${h}`, inch: `${inch(w)} × ${inch(h)}`, w: ref ? t(`${ref.grams} g at ${ref.gsm} GSM`, `${ref.grams} جم بوزن ${ref.gsm} GSM`) : t('To confirm', 'قيد التأكيد') };
      }),
      handTowel: dash(bath.handTowel[l]),
      moqCap: moq.byWidth.label[l],
      colWidth: t('Towel width', 'عرض الفوطة'), colPieces: t('Minimum, pieces', 'الحد الأدنى، قطعة'),
      moqRows: moq.byWidth.rows.map((r) => ({ w: ar ? dashAr(r.width.ar) : dash(r.width.en), p: r.pieces.toLocaleString('en-US') })),
      pieceDyed: moq.pieceDyed[l],
      packHead: t('Label, packing and samples', 'الملصق والتغليف والعينات'),
      pack: packing.map((p) => p[l]),
      faqHead: t('Buyer questions', 'أسئلة المشترين'),
      faq: [
        [t('What are your bath towels made of?', 'مِمَّ تُصنع فوط الحمام لديكم؟'),
         t('100% cotton: terry, velour or jacquard, yarn-dyed or piece-dyed in our own dye house.', 'من القطن 100%: تيري أو قطيفة أو جاكار، بصباغة الغزل أو القماش في مصبغتنا.')],
        [t('What is the minimum order?', 'ما الحد الأدنى للطلب؟'),
         t('It depends on the towel width: 6,000 pieces at 30 to 33 cm, down to 500 for jumbo sizes. Piece-dyed colours start at 200 kg per colour.', 'يعتمد على عرض الفوطة: 6,000 قطعة لعرض 30 إلى 33 سم، وحتى 500 قطعة للمقاس الجامبو. وتبدأ صباغة القماش من 200 كجم لكل لون.')],
        [t('Can you weave our logo or design?', 'هل يمكنكم نسج شعارنا أو تصميمنا؟'), t(`Yes. ${capacity.graphics.en}.`, `نعم. ${capacity.graphics.ar}.`)],
        [t('Can you match our colour?', 'هل يمكنكم مطابقة لوننا؟'), colourCopy[l]],
        [t('How fast are samples?', 'متى تصل العينات؟'), t(`${terms.samples.en}.`, `${terms.samples.ar}.`)],
      ],
      quoteLine: t('Bath towels are already on the first line. Add more lines for other items.', 'فوط الحمام في السطر الأول. أضف سطوراً لمنتجات أخرى.'),
    },
  };
}

export const COPY = { en: lang('en'), ar: lang('ar') };
