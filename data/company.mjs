// Company, capacity, certificates and people: ruled facts CO, CA, CE and PE
// (plans/facts-ledger.md, ruled 2026-12-09). EN and AR sit side by side.
// Rule: a sourced fact is used even while a question about it is open (plans/company-questions.md);
// numbers that may have grown since 2015 are written as floors.

export const company = {
  // CO1, CO3. The Arabic short name is أقطان مصر (the old site spelling أكتان is wrong). Full Arabic legal form: Q1.
  name: {
    legal: { en: 'Aktan Misr Textile & Dyeing S.A.E.', ar: 'أقطان مصر للنسيج والصباغة ش.م.م' },
    short: { en: 'Aktan Misr', ar: 'أقطان مصر' },
    wordmark: { en: 'AKTAN MISR', ar: 'أقطان مصر' },
  },
  // CO2
  formerName: { en: 'Sehely Textile & Dyeing', ar: 'سهيلي للنسيج والصباغة' },
  formerLine: { en: 'Previously Sehely Textile & Dyeing', ar: 'سهيلي للنسيج والصباغة سابقاً' },
  // CO4, CO7: say "since 1956", never a year count.
  founded: 1956,
  since: { en: 'since 1956', ar: 'منذ 1956' },
  // CO5, PE5. Arabic spelling of the name: Q2/Q18.
  founder: { en: 'Mohamed Ali Sehely', ar: 'محمد علي سهيلي' },
  foundingLine: { en: 'Founded in 1956 by Mohamed Ali Sehely.', ar: 'أسسها محمد علي سهيلي عام 1956.' },
  // CO6: "third generation" waits for Q2.
  family: { en: 'Family-run since 1956', ar: 'شركة عائلية منذ 1956' },
  // CO8: use once, on About, next to the proof.
  standing: {
    en: 'One of the leading suppliers of 100% cotton textiles in Egypt and the Middle East',
    ar: 'من أبرز موردي المنسوجات القطنية 100% في مصر والشرق الأوسط',
  },
  // CO9
  integrated: {
    en: 'Weaving, dyeing, finishing and packing under one roof',
    ar: 'النسيج والصباغة والتجهيز والتغليف تحت سقف واحد',
  },
  // CO10, CO11. Full current list: Q3.
  markets: {
    en: 'Exporting to Europe and the USA, including Italy, the UK, France, Spain, Greece and Australia',
    ar: 'نصدّر إلى أوروبا والولايات المتحدة، ومنها إيطاليا والمملكة المتحدة وفرنسا وإسبانيا واليونان وأستراليا',
    list: ['IT', 'GB', 'FR', 'ES', 'GR', 'AU', 'US'],
  },
  // CO12: 2015 figure, still true by the user's ruling; a floor. Current figure: Q4.
  site: { areaM2: 30000, en: 'A site of more than 30,000 m²', ar: 'موقع تزيد مساحته على 30,000 م²' },
  // CO13. Street spelling: Q5.
  address: {
    en: 'Industrial Zone, Noaman El-Assar, El-Mahalla El-Kubra 31911, Egypt',
    ar: 'المنطقة الصناعية، نعمان العصار، المحلة الكبرى 31911، مصر',
    street: 'Noaman El-Assar', locality: 'El-Mahalla El-Kubra', postalCode: '31911', country: 'EG',
  },
  // CO14
  website: 'https://www.sehely.com',
  // CO16: the cotton-boll mark is photo A02 (data/photos.json); official status and vector file: Q6. Logo work is Phase 3.
  logo: { photo: 'A02', confirmed: false },
};

// Capacity and the mill: CA1–CA11. Each figure carries its own label (CA2: 10 t is weaving).
export const capacity = {
  looms: { value: 68, en: '68 jacquard looms', ar: '68 نول جاكار' },
  weaving: { tonsPerDay: 10, en: 'About 10 tons a day of weaving capacity', ar: 'طاقة نسيج تبلغ نحو 10 أطنان يومياً' },
  dyeHouse: {
    areaM2: 2000, tonsPerDay: 15,
    en: 'A 2,000 m² dye house dyeing 15 tons a day',
    ar: 'مصبغة مساحتها 2,000 م² بطاقة 15 طناً يومياً',
  },
  batches: { minKg: 200, maxKg: 1000, en: 'Dyeing machines from 200 kg to 1 ton a batch', ar: 'ماكينات صباغة من 200 كجم إلى طن واحد للدفعة' },
  lab: { en: 'Our own laboratory and colour control', ar: 'معمل خاص بنا ومراقبة للألوان' },
  dyeing: { en: 'Yarn and fabric dyeing', ar: 'صباغة الغزل والقماش' },
  // CA5: "In-house & External Production" = commission dyeing.
  commission: { en: 'We also dye for other mills', ar: 'نصبغ أيضاً لمصانع أخرى' },
  // CA9: 2015 figure as a floor; today's figure: Q8.
  shearing: { piecesPerDay: 15000, en: '15,000+ pieces a day through shearing', ar: 'أكثر من 15,000 قطعة يومياً في القص' },
  // CA11: confirmed by the user.
  graphics: { en: 'Our graphic department draws your design for the jacquard looms', ar: 'قسم التصميم لدينا يرسم تصميمك لأنوال الجاكار' },
};

// CA6: the mill's own order. One line each from the 2026 profile deck (s.6–s.11); CA10 adds the confection detail.
export const departments = [
  { key: 'dyeing', photo: ['A09', 'A08', 'A07'], // A09 first: A08 is the lab sample dyer, not the dye house
    name: { en: 'Dye house', ar: 'المصبغة' },
    line: { en: 'Yarn and fabric dyeing in a 2,000 m² dye house: 15 tons a day, 200 kg to 1 ton a batch, with our own lab and colour control.',
            ar: 'صباغة الغزل والقماش في مصبغة مساحتها 2,000 م²: 15 طناً يومياً، من 200 كجم إلى طن للدفعة، مع معمل خاص ومراقبة للألوان.' } },
  { key: 'warping', photo: ['A12', 'A11', 'A10'],
    name: { en: 'Warping', ar: 'التسدية' },
    line: { en: 'Yarns are prepared and arranged for the loom to the fabric specification, so every beam is consistent.',
            ar: 'تُجهّز الخيوط وتُرتّب للنول حسب مواصفات القماش، لتأتي كل مطواة متسقة.' } },
  { key: 'weaving', photo: ['A15', 'A14', 'A13', 'A05'], // A15 first: the brighter loom close-up
    name: { en: 'Weaving', ar: 'النسيج' },
    line: { en: '68 jacquard looms weave your own designs, with about 10 tons a day of weaving capacity.',
            ar: '68 نول جاكار تنسج تصاميمك الخاصة، بطاقة نسيج تبلغ نحو 10 أطنان يومياً.' } },
  { key: 'shearing', photo: ['A18', 'A17', 'A16'],
    name: { en: 'Shearing', ar: 'القص' },
    line: { en: 'Surface fibres are trimmed for a smooth, even finish: 15,000+ pieces a day.',
            ar: 'تُقص الألياف الزائدة على السطح لملمس ناعم ومتساوٍ: أكثر من 15,000 قطعة يومياً.' } },
  { key: 'prewash', photo: ['A20', 'A21', 'A19'],
    name: { en: 'Pre-washing', ar: 'الغسيل المبدئي' },
    line: { en: 'Washing removes impurities and processing residue, for a clean, stable fabric before finishing.',
            ar: 'يزيل الغسيل الشوائب وبقايا التصنيع، ليصبح القماش نظيفاً ومستقراً قبل التجهيز.' } },
  { key: 'confection', photo: ['A24', 'A23', 'A22'],
    name: { en: 'Confection and packing', ar: 'التجهيز والتغليف' },
    line: { en: 'Sewing, assembly and finishing to your specification, with automatic length-sewing and cross-hemming machines, then separate inspection, quality control and packing.',
            ar: 'الخياطة والتجميع والتشطيب حسب مواصفاتك، بماكينات خياطة طولية آلية وماكينة تشريج عرضي، ثم أقسام منفصلة للفحص ومراقبة الجودة والتغليف.' } },
];

// Certificates: CE1–CE11. Listed as text, no scans. Numbers and expiry dates: Q9.
export const certificates = [
  { key: 'egyptian-cotton', publish: true, name: { en: 'Egyptian Cotton licence', ar: 'ترخيص القطن المصري' }, since: '2003-10-01' },
  { key: 'iso-9001', publish: true, name: { en: 'ISO 9001', ar: 'ISO 9001' } },
  { key: 'iso-14001', publish: true, name: { en: 'ISO 14001', ar: 'ISO 14001' } },
  { key: 'oeko-tex', publish: true, name: { en: 'OEKO-TEX® Standard 100', ar: 'OEKO-TEX® Standard 100' } },
  { key: 'bsci', publish: true, name: { en: 'amfori BSCI', ar: 'amfori BSCI' } },
  // CE6: off until the company gives the licence number.
  { key: 'gots', publish: false, name: { en: 'GOTS', ar: 'GOTS' }, waitsFor: 'Q9 licence number' },
];
// CE7: a trade status, not a certificate; separate line once confirmed.
export const tradeStatus = [
  { key: 'qiz', publish: false, name: { en: 'QIZ-qualified', ar: 'مؤهلة ضمن المناطق الصناعية المؤهلة (QIZ)' }, waitsFor: 'Q9' },
];
// CE11: test standards stay a placeholder until Q10.
export const testStandards = null;

// People: PE1–PE4. Arabic spellings and the team's consent: Q18 (the Arabic below is provisional).
export const people = {
  board: [
    { role: { en: 'Chairman', ar: 'رئيس مجلس الإدارة' }, name: { en: 'Eng. Nasr El-Sehely', ar: 'م. نصر السهيلي' } },
    { role: { en: 'Vice chairman', ar: 'نائب رئيس مجلس الإدارة' }, name: { en: 'Eng. Hisham Nasr', ar: 'م. هشام نصر' } },
    { role: { en: 'Vice chairman', ar: 'نائب رئيس مجلس الإدارة' }, name: { en: 'Eng. Hazem Nasr', ar: 'م. حازم نصر' } },
  ],
  exportTeam: {
    name: { en: 'Customer service and export', ar: 'خدمة العملاء والتصدير' },
    manager: { en: 'Mr. Mohamed Khedr', ar: 'أ. محمد خضر' },
    members: [
      { en: 'Aml Soliman', ar: 'أمل سليمان' },
      { en: 'Mostafa Shahin', ar: 'مصطفى شاهين' },
      { en: 'Hasnaa Kamal', ar: 'حسناء كمال' },
    ],
    // The company named the team in its own profile deck (s.5); Q18 still asks for their consent.
  },
};
