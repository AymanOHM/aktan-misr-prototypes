// Products, specs, MOQ and terms: ruled facts PR and MT (plans/facts-ledger.md, ruled 2026-12-09).
// Specs come from the 2026 proposal deck, MOQs from MOQ.xlsx (20 Oct 2026), as the company gives them.
// null means a fact is missing: pages keep their dashed placeholder (see plans/company-questions.md).
// Never publish prices (PR17).

// PR2: "100% cotton" in product and spec copy; the Egyptian Cotton licence stays in the certificates list only.
export const fibre = { en: '100% cotton', ar: 'قطن 100%' };

// PR18: "customer label" replaces "private label" (/customer-label/, redirect from /private-label/).
export const customerLabel = {
  name: { en: 'Customer label', ar: 'علامة العميل' },
  alsoCalled: { en: 'Also called private label.', ar: 'وتُعرف أيضاً بالعلامة الخاصة.' },
  path: { en: '/customer-label/', ar: '/ar/customer-label/' },
  oldPath: { en: '/private-label/', ar: '/ar/private-label/' },
};

// PR14: no dobby anywhere. PR15: yarn-dyed or piece-dyed.
export const weaves = {
  terry: { en: 'Terry', ar: 'تيري' },
  velour: { en: 'Velour', ar: 'قطيفة' },
  waffle: { en: 'Waffle', ar: 'وافل' },
  flat: { en: 'Flat', ar: 'سادة' },
  jacquard: { en: 'Jacquard', ar: 'جاكار' },
  pareoMix: { en: 'Pareo mix', ar: 'باريو ميكس' },
  pareoVelour: { en: 'Pareo velour', ar: 'باريو قطيفة' },
};
export const colouring = { en: 'Yarn-dyed or piece-dyed, in our own dye house', ar: 'صباغة الغزل أو القماش في مصبغتنا' };

// PR13
export const custom = { en: 'Sizes and GSM to your spec', ar: 'المقاسات والوزن حسب مواصفاتك' };

// PR16: the three options in the notes. Woven labels, bands, cartons and double-stitched hems wait for Q13.
export const packing = [
  { key: 'hang-tag', en: 'Hang tag', ar: 'بطاقة معلقة' },
  { key: 'printed-label', en: 'Printed label', ar: 'ملصق مطبوع' },
  { key: 'poly-bag', en: 'Poly bag', ar: 'كيس بلاستيك' },
];

// Sizes in cm, [width, length].
const TERRY_SIZES = [[30, 30], [30, 50], [50, 50], [50, 100], [70, 140], [86, 160], [100, 180]];

// A reference item: the deck's sample line for the family (size, GSM, piece weight in grams).
export const families = [
  { key: 'bath-towels', name: { en: 'Bath and face towels', ar: 'فوط حمام ووجه' },
    weaves: ['terry', 'velour', 'jacquard'],
    reference: [
      { label: { en: 'Terry, yarn-dyed', ar: 'تيري، غزل مصبوغ' }, size: [30, 30], gsm: 450, grams: 41 },      // PR5
      { label: { en: 'Terry, piece-dyed', ar: 'تيري، قماش مصبوغ' }, size: [50, 100], gsm: 500, grams: 250 },  // PR6
    ],
    sizes: TERRY_SIZES, // PR6 "80×160" read as 86×160 (Q11)
    handTowel: { size: [50, 100], en: 'Hand towels: 50×100 cm', ar: 'فوط اليد: 50×100 سم' }, // PR12 (Q11)
    moq: ['byWidth', 'pieceDyed'] },
  { key: 'beach-towels', name: { en: 'Beach towels', ar: 'فوط شاطئ' },
    weaves: ['velour', 'terry', 'jacquard'],
    reference: [{ label: { en: 'Velour', ar: 'قطيفة' }, size: [70, 140], gsm: 500, grams: 490 }], // PR3
    sizes: [[50, 100], [70, 140], [86, 160], [100, 180]],
    moq: ['byWidth'] },
  { key: 'pareo', name: { en: 'Pareo', ar: 'باريو' },
    weaves: ['pareoVelour', 'pareoMix', 'jacquard'],
    reference: [{ label: { en: 'Pareo velour', ar: 'باريو قطيفة' }, size: [86, 160], gsm: 320, grams: 440 }], // PR4
    sizes: [[70, 140], [86, 160], [100, 180], [135, 165]],
    moq: ['byWidth'] },
  { key: 'kitchen-towels', name: { en: 'Kitchen towels', ar: 'فوط مطبخ' },
    weaves: ['terry', 'waffle', 'flat'],
    reference: [ // PR7
      { label: { en: 'Terry', ar: 'تيري' }, size: [50, 50], gsm: 400, grams: 100 },
      { label: { en: 'Flat or waffle', ar: 'سادة أو وافل' }, size: [50, 70], gsm: 260, grams: 91 },
    ],
    sizes: [[50, 50], [50, 70]],
    moq: ['byWidth'] },
  { key: 'hotel-towels', name: { en: 'Hotel towels', ar: 'فوط فنادق' },
    weaves: ['terry', 'jacquard'],
    border: { en: 'Jacquard border with your logo', ar: 'حافة جاكار بشعارك' }, // PR14
    reference: [{ label: { en: 'Terry', ar: 'تيري' }, size: [50, 100], gsm: 500, grams: 250 }], // PR8
    sizes: TERRY_SIZES,
    moq: ['byWidth'] },
  { key: 'bathrobes', name: { en: 'Bathrobes', ar: 'برانس' },
    weaves: ['terry', 'velour'],
    reference: null, // GSM: Q11
    garmentSizes: ['M', 'L', 'XL', 'XXL'], // PR9
    moq: ['bathrobe'] },
  // PR10: new page (EN), photos B68/B71/B72, made to order; spec: Q11.
  { key: 'poncho', name: { en: 'Ponchos', ar: 'بونشو' }, isNew: true, langs: ['en'],
    madeToOrder: { en: 'Made to order', ar: 'حسب الطلب' },
    reference: null, photos: ['B68', 'B71', 'B72'], moq: [] },
  // PR11: new page (EN and AR); spec and photo: Q12.
  { key: 'ihram', name: { en: 'Ihram', ar: 'ملابس الإحرام' }, isNew: true, langs: ['en', 'ar'],
    reference: null, photos: [], moq: ['ihram'] },
];

// MT1–MT4. The basis (per design, colour or order) and the size of "jumbo" are asked (Q14).
export const moq = {
  byWidth: {
    label: { en: 'Minimum order by towel width', ar: 'الحد الأدنى للطلب حسب عرض الفوطة' },
    unit: { en: 'pieces', ar: 'قطعة' },
    rows: [
      { width: { en: '30–33 cm', ar: '30–33 سم' }, pieces: 6000 },
      { width: { en: '40 cm', ar: '40 سم' }, pieces: 5000 },
      { width: { en: '50 cm', ar: '50 سم' }, pieces: 4000 },
      { width: { en: '70 cm', ar: '70 سم' }, pieces: 2500 },
      { width: { en: '86 cm', ar: '86 سم' }, pieces: 1000 },
      { width: { en: 'Jumbo', ar: 'جامبو' }, pieces: 500 },
    ],
  },
  bathrobe: { value: 400, en: '400 pieces per design', ar: '400 قطعة لكل تصميم' },
  pieceDyed: { value: 200, en: '200 kg per colour (piece-dyed)', ar: '200 كجم لكل لون (صباغة القماش)' },
  ihram: { value: 500, en: '500 sets per design', ar: '500 طقم لكل تصميم' },
};

// MT5, MT6, MT9, MT10.
export const terms = {
  samples: { days: 7, en: 'Samples in under 7 working days', ar: 'العينات خلال أقل من 7 أيام عمل' },
  shipping: { en: 'We ship directly to you', ar: 'نشحن إليك مباشرة' },
  leadTime: null, // Q16
  payment: null, // Q16
  incoterms: null, // Q16 (the deck's empty "FOB price" fields suggest FOB)
};
