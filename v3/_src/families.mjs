// Product families for v3 (Step 6b): one template, the Bath towels page's, filled from site/data (ruled facts) and the
// photo ledger (our photos only, chosen by beauty and fit). Proof, not boasts; "100% cotton" in product copy.
// Arabic exists for every family since Phase 4 Step 5; it is a draft for a native trade writer.
import { fibre, weaves, colouring, custom, packing, families, moq, terms } from '../../data/products.mjs';
import { capacity } from '../../data/company.mjs';
import { colourCopy } from '../../data/colours.mjs';
import { COPY } from './copy.mjs';

const fam = (key) => families.find((f) => f.key === key);
const inch = (cm) => String(Math.round((cm / 2.54) * 10) / 10).replace(/\.0$/, '');
const to = (s, l) => s.replace(/(\d+)\s*[–-]\s*(\d+)/g, l === 'ar' ? '$1 إلى $2' : '$1 to $2');
const W = (keys, l) => keys.map((k) => weaves[k][l]).join(l === 'ar' ? '، ' : ', ');
const pieces = (n) => n.toLocaleString('en-US');
const byWidth = (w) => moq.byWidth.rows.find((r) => r.width.en === w).pieces;

// Labels every family page shares.
export const FAM_UI = {
  en: { crumbProducts: 'Products', cm: 'cm', gsmL: 'GSM', weightL: 'Weight', g: 'g',
    colCm: 'Centimetres', colIn: 'Inches', colW: 'Piece weight', colWidth: 'Towel width', colPieces: 'Minimum, pieces',
    sizesCap: 'Standard sizes, in centimetres and inches',
    packHead: 'Label, packing and samples', packL: 'Packing options', samplesL: 'Samples, in working days', shipL: 'Shipping',
    galleryHead: 'From the range', faqHead: 'Buyer questions', otherHead: 'Other families', quoteFor: 'Request a quote' },
  ar: { crumbProducts: 'المنتجات', cm: 'سم', gsmL: 'GSM', weightL: 'الوزن', g: 'جم',
    colCm: 'سنتيمتر', colIn: 'بوصة', colW: 'وزن القطعة', colWidth: 'عرض الفوطة', colPieces: 'الحد الأدنى، قطعة',
    sizesCap: 'المقاسات القياسية بالسنتيمتر والبوصة',
    packHead: 'الملصق والتغليف والعينات', packL: 'خيارات التغليف', samplesL: 'العينات، بأيام العمل', shipL: 'الشحن',
    galleryHead: 'من التشكيلة', faqHead: 'أسئلة المشترين', otherHead: 'عائلات أخرى', quoteFor: 'اطلب عرض سعر' },
};

const refs = (f, l) => (f.reference || []).map((r) => ({ label: r.label[l], size: `${r.size[0]} × ${r.size[1]}`, gsm: r.gsm, g: r.grams }));
const sizeRows = (f, l) => (f.sizes || []).map(([w, h]) => {
  const ref = (f.reference || []).find((r) => r.size[0] === w && r.size[1] === h);
  return { cm: `${w} × ${h}`, inch: `${inch(w)} × ${inch(h)}`, ref: ref ? { g: ref.grams, gsm: ref.gsm } : null };
});
const moqRows = (l) => moq.byWidth.rows.map((r) => ({ w: to(r.width[l], l), p: pieces(r.pieces) }));
const packOpts = (l) => packing.map((p) => p[l]);

// The fields each page needs. `big` replaces the reference towels where a family has none (bathrobes, ponchos, ihram).
function build(key, l, o) {
  const f = fam(o.dataKey || key);
  return {
    key, dataKey: f.key, l, name: f.name[l], refs: refs(f, l), sizes: sizeRows(f, l),
    moqRows: f.moq.includes('byWidth') ? moqRows(l) : null, moqCap: moq.byWidth.label[l],
    pack: packOpts(l), samples: terms.samples[l], ship: terms.shipping[l], ...o,
  };
}

const EN = {
  'bath-towels': () => {
    const b = COPY.en.bath;
    return build('bath-towels', 'en', {
      title: b.title, desc: b.desc, h1: b.h1, lede: b.lede, photos: [['C16'], ['C17', '40% 50%']],
      specHead: b.specHead, facts: b.facts, sizesHead: b.sizesHead, notes: [b.handTowel, b.pieceDyed],
      gallery: [['C14', '50% 40%'], ['C15', '50% 50%'], ['C13', '50% 50%']],
      faq: b.faq, closeHead: b.closeHead, closeLine: 'Send the size, weight and quantity. We reply by email with a quote.', closeBtn: b.closeBtn, sizesLink: b.sizesLink,
    });
  },
  hotels: () => build('hotels', 'en', {
    dataKey: 'hotel-towels', crumbs: 'hotels', q: '?buyer=hotel&product=hotel-towels',
    title: 'Hotel towels supplier in Egypt, 100% cotton | Aktan Misr',
    desc: 'Hotel towels and bathrobes in 100% cotton, white or dyed to your house colours, double stitched for laundering. Direct from a mill in El-Mahalla El-Kubra.',
    h1: 'Hotel towels from the mill', lede: 'White or house-colour towels and robes, double stitched for laundering.',
    photos: [['C13', '50% 50%'], ['C18', '72% 50%']],
    specHead: 'The reference hotel towel',
    facts: [['Fibre', fibre.en], ['Colour', 'White, or dyed to your house colours'], ['Make', `Double-stitched hems; ${fam('hotel-towels').border.en.toLowerCase()}`],
      ['Weaves', W(fam('hotel-towels').weaves, 'en')], ['Items', 'Towels and bathrobes'], ['Sizes and GSM', custom.en]],
    sizesHead: 'Seven sizes, minimums by width', notes: [],
    gallery: [['C25', '50% 62%']],
    faq: [
      ['Will a reorder match the first delivery?', 'Weaving, dyeing and finishing happen in one mill, with our own lab and colour control, so shade and construction are controlled in one place.'],
      ['Can you add our logo?', 'Yes, woven as a jacquard border.'],
      ['What is the minimum order?', `It depends on the towel width: from ${pieces(byWidth('30–33 cm'))} pieces at 30 to 33 cm down to ${pieces(byWidth('Jumbo'))} for jumbo sizes.`],
      ['Do you make bathrobes for hotels too?', `Yes: terry or velour, sizes M to XXL, ${moq.bathrobe.en}.`],
    ],
    closeHead: 'Quote hotel towels', closeLine: 'Send the items, sizes and room count. We reply by email with a quote.', closeBtn: 'Request a quote', sizesLink: 'Sizes and minimums',
  }),
  'beach-towels': () => build('beach-towels', 'en', {
    title: 'Beach towels in 100% cotton, velour and jacquard | Aktan Misr',
    desc: 'Velour, terry and jacquard beach towels in 100% cotton, woven and dyed to your artwork in El-Mahalla El-Kubra, Egypt. Sizes and minimum orders.',
    h1: 'Beach towels', lede: 'Velour, terry and jacquard in 100% cotton, woven to your artwork and colours.',
    photos: [['C03', '50% 45%'], ['B10', '50% 40%']],
    specHead: 'The reference beach towel',
    facts: [['Fibre', fibre.en], ['Weaves', W(fam('beach-towels').weaves, 'en')], ['Colour', colouring.en], ['Design', capacity.graphics.en], ['Sizes and GSM', custom.en]],
    sizesHead: 'Four sizes, minimums by width', notes: [],
    gallery: [['B05', '50% 50%'], ['B09', '50% 50%'], ['B06', '50% 50%']],
    faq: [
      ['What are your beach towels made of?', `${fibre.en}: velour, terry or jacquard, yarn-dyed or piece-dyed in our own dye house.`],
      ['What is the minimum order?', `It depends on the width: ${pieces(byWidth('70 cm'))} pieces at 70 cm, ${pieces(byWidth('86 cm'))} at 86 cm and ${pieces(byWidth('Jumbo'))} for jumbo sizes.`],
      ['Can you weave our artwork?', `Yes. ${capacity.graphics.en}.`],
      ['Can you match our colours?', colourCopy.en],
    ],
    closeHead: 'Quote beach towels', closeLine: 'Send the size, weight and quantity. We reply by email with a quote.', closeBtn: 'Request a quote', sizesLink: 'Sizes and minimums',
  }),
  pareo: () => build('pareo', 'en', {
    title: 'Pareo in 100% cotton: pareo velour, pareo mix, jacquard | Aktan Misr',
    desc: 'Pareo velour, pareo mix and jacquard pareo in 100% cotton, made to your size and colours by a mill in El-Mahalla El-Kubra, Egypt.',
    h1: 'Pareo', lede: 'Pareo velour, pareo mix and jacquard in 100% cotton, light enough to wear and to pack.',
    photos: [['C22', '50% 40%'], ['B24', '50% 50%']],
    specHead: 'The reference pareo',
    facts: [['Fibre', fibre.en], ['Weaves', W(fam('pareo').weaves, 'en')], ['Colour', colouring.en], ['Design', capacity.graphics.en], ['Sizes and GSM', custom.en]],
    sizesHead: 'Four sizes, minimums by width', notes: [],
    gallery: [],
    faq: [
      ['What are your pareos made of?', `${fibre.en}, woven as pareo velour, pareo mix or jacquard.`],
      ['What is the minimum order?', `It depends on the width: ${pieces(byWidth('70 cm'))} pieces at 70 cm, ${pieces(byWidth('86 cm'))} at 86 cm and ${pieces(byWidth('Jumbo'))} for jumbo sizes.`],
      ['Can you make our own size?', `Yes. ${custom.en}; the standard sizes run from 70 × 140 to 135 × 165 cm.`],
      ['Can you match our colours?', colourCopy.en],
    ],
    closeHead: 'Quote pareo', closeLine: 'Send the size, weight and quantity. We reply by email with a quote.', closeBtn: 'Request a quote', sizesLink: 'Sizes and minimums',
  }),
  'kitchen-towels': () => build('kitchen-towels', 'en', {
    title: 'Kitchen towels in 100% cotton: terry, waffle, flat | Aktan Misr',
    desc: 'Terry, waffle and flat-woven kitchen towels in 100% cotton, in your colours and jacquard design, from a mill in El-Mahalla El-Kubra, Egypt.',
    h1: 'Kitchen towels', lede: 'Terry, waffle and flat weaves in 100% cotton, in your colours and design.',
    photos: [['C19', '40% 50%'], ['C20', '50% 35%']],
    specHead: 'Two reference kitchen towels',
    facts: [['Fibre', fibre.en], ['Weaves', W(fam('kitchen-towels').weaves, 'en')], ['Colour', colouring.en], ['Design', capacity.graphics.en], ['Sizes and GSM', custom.en]],
    sizesHead: 'Two sizes, minimums by width', notes: [],
    gallery: [['C28', '50% 40%'], ['C29', '50% 40%'], ['B50', '50% 50%']],
    faq: [
      ['What are your kitchen towels made of?', `${fibre.en}: terry, waffle or flat-woven, yarn-dyed or piece-dyed in our own dye house.`],
      ['What is the minimum order?', `For the 50 cm width, ${pieces(byWidth('50 cm'))} pieces. Wider towels start lower: see the table above.`],
      ['Can you weave a motif or our logo?', `Yes. ${capacity.graphics.en}.`],
      ['Can you match our colours?', colourCopy.en],
    ],
    closeHead: 'Quote kitchen towels', closeLine: 'Send the size, weight and quantity. We reply by email with a quote.', closeBtn: 'Request a quote', sizesLink: 'Sizes and minimums',
  }),
  bathrobes: () => build('bathrobes', 'en', {
    title: 'Bathrobes in 100% cotton terry and velour | Aktan Misr',
    desc: 'Terry and velour bathrobes in 100% cotton, sizes M to XXL, made to your design and label in El-Mahalla El-Kubra, Egypt. 400 pieces per design.',
    h1: 'Bathrobes', lede: 'Terry and velour in 100% cotton, jacquard to your design, sizes M to XXL.',
    photos: [['B74', '50% 30%'], ['B76', '50% 30%']],
    specHead: 'Four sizes, one minimum',
    big: [{ n: 'M to XXL', u: '', label: 'Garment sizes: M, L, XL and XXL' }, { n: pieces(moq.bathrobe.value), u: '', label: 'Pieces per design, the minimum order' }],
    facts: [['Fibre', fibre.en], ['Weaves', W(fam('bathrobes').weaves, 'en')], ['Colour', colouring.en], ['Design', capacity.graphics.en], ['Weight', custom.en]],
    gallery: [['B77', '50% 30%'], ['B78', '50% 30%'], ['B79', '50% 30%']],
    faq: [
      ['What are your bathrobes made of?', `${fibre.en}, in terry or velour, yarn-dyed or piece-dyed in our own dye house.`],
      ['What is the minimum order?', `${moq.bathrobe.en}.`],
      ['Which sizes do you make?', 'M, L, XL and XXL as standard. Tell us your size chart if it differs.'],
      ['Can you weave our pattern into the robe?', `Yes. ${capacity.graphics.en}.`],
    ],
    closeHead: 'Quote bathrobes', closeLine: 'Send the design, sizes and quantity. We reply by email with a quote.', closeBtn: 'Request a quote',
  }),
  ponchos: () => build('ponchos', 'en', {
    dataKey: 'poncho',
    title: 'Ponchos in 100% cotton, made to order | Aktan Misr',
    desc: 'Hooded towel ponchos in 100% cotton, made to order in your design and colours by a mill in El-Mahalla El-Kubra, Egypt.',
    h1: 'Ponchos', lede: 'Hooded ponchos in 100% cotton, made to order in your stripes and colours.',
    photos: [], // every poncho photo we have is on a mannequin: off until the shoot (user, 2026-12-14)
    specHead: 'Made to your order',
    facts: [['Fibre', fibre.en], ['Made', fam('poncho').madeToOrder.en], ['Colour', colouring.en], ['Design', capacity.graphics.en], ['Sizes and GSM', custom.en]],
    gallery: [],
    faq: [
      ['What are your ponchos made of?', `${fibre.en}, dyed in our own dye house.`],
      ['Can you make our design?', `Yes, ponchos are made to order. ${capacity.graphics.en}.`],
      ['Can you match our colours?', colourCopy.en],
    ],
    closeHead: 'Quote ponchos', closeLine: 'Send the design, sizes and quantity. We reply by email with a quote.', closeBtn: 'Request a quote',
  }),
  ihram: () => build('ihram', 'en', {
    title: 'Ihram sets in 100% cotton for Hajj and Umrah | Aktan Misr',
    desc: 'Ihram sets in 100% cotton for Hajj and Umrah, made to your specification in El-Mahalla El-Kubra, Egypt. 500 sets per design.',
    h1: 'Ihram', lede: 'Ihram sets in 100% cotton for Hajj and Umrah, made to your specification.',
    photos: [],
    specHead: 'One minimum, your specification',
    big: [{ n: pieces(moq.ihram.value), u: '', label: 'Sets per design, the minimum order' }],
    facts: [['Fibre', fibre.en], ['Sizes and GSM', custom.en], ['Colour', colouring.en]],
    gallery: [],
    faq: [
      ['What are your Ihram sets made of?', `${fibre.en}, woven in our own mill.`],
      ['What is the minimum order?', `${moq.ihram.en}.`],
      ['Can you make our size and weight?', `Yes. ${custom.en}.`],
    ],
    closeHead: 'Quote Ihram sets', closeLine: 'Send the size, weight and quantity. We reply by email with a quote.', closeBtn: 'Request a quote',
  }),
};

const AR = {
  'bath-towels': () => {
    const b = COPY.ar.bath;
    return build('bath-towels', 'ar', {
      title: b.title, desc: b.desc, h1: b.h1, lede: b.lede, photos: [['C16'], ['C17', '40% 50%']],
      specHead: b.specHead, facts: b.facts, sizesHead: b.sizesHead, notes: [b.handTowel, b.pieceDyed],
      gallery: [['C14', '50% 40%'], ['C15', '50% 50%'], ['C13', '50% 50%']],
      faq: b.faq, closeHead: b.closeHead, closeLine: 'أرسل المقاس والوزن والكمية، ونرد عليك بعرض سعر عبر البريد الإلكتروني.', closeBtn: b.closeBtn, sizesLink: b.sizesLink,
    });
  },
  hotels: () => build('hotels', 'ar', {
    dataKey: 'hotel-towels', crumbs: 'hotels', q: '?buyer=hotel&product=hotel-towels',
    title: 'مورد فوط فنادق في مصر، قطن 100% | أقطان مصر',
    desc: 'فوط وبرانس فنادق من القطن 100%، بيضاء أو مصبوغة بألوان فندقك، بخياطة مزدوجة تتحمل الغسيل المتكرر. مباشرة من مصنع في المحلة الكبرى.',
    h1: 'فوط الفنادق من المصنع مباشرة', lede: 'فوط وبرانس بيضاء أو بألوان فندقك، بخياطة مزدوجة تتحمل الغسيل.',
    photos: [['C13', '50% 50%'], ['C18', '72% 50%']],
    specHead: 'فوطة الفنادق المرجعية',
    facts: [['الألياف', fibre.ar], ['اللون', 'أبيض، أو مصبوغ بألوان فندقك'], ['الصنعة', `حواف بخياطة مزدوجة؛ ${fam('hotel-towels').border.ar}`],
      ['النسيج', W(fam('hotel-towels').weaves, 'ar')], ['الأصناف', 'فوط وبرانس'], ['المقاسات والوزن', custom.ar]],
    sizesHead: 'سبعة مقاسات، والحد الأدنى حسب العرض', notes: [],
    gallery: [['C25', '50% 62%']],
    faq: [
      ['هل تطابق الطلبية الجديدة الطلبية الأولى؟', 'النسيج والصباغة والتجهيز في مصنع واحد، مع معمل خاص بنا ومراقبة للألوان، فيُضبط اللون والصنعة في مكان واحد.'],
      ['هل يمكنكم إضافة شعارنا؟', 'نعم، منسوجاً في حافة جاكار.'],
      ['ما الحد الأدنى للطلب؟', `يعتمد على عرض الفوطة: من ${pieces(byWidth('30–33 cm'))} قطعة لعرض 30 إلى 33 سم حتى ${pieces(byWidth('Jumbo'))} قطعة للمقاس الجامبو.`],
      ['هل تصنعون البرانس للفنادق أيضاً؟', `نعم: تيري أو قطيفة، بمقاسات من M إلى XXL، و${moq.bathrobe.ar}.`],
    ],
    closeHead: 'اطلب عرض سعر لفوط الفنادق', closeLine: 'أرسل الأصناف والمقاسات وعدد الغرف، ونرد عليك بعرض سعر عبر البريد الإلكتروني.', closeBtn: 'اطلب عرض سعر', sizesLink: 'المقاسات والحد الأدنى',
  }),
  'beach-towels': () => build('beach-towels', 'ar', {
    title: 'فوط شاطئ من القطن 100%، قطيفة وجاكار | أقطان مصر',
    desc: 'فوط شاطئ قطيفة وتيري وجاكار من القطن 100%، تُنسج وتُصبغ بتصميمك في المحلة الكبرى بمصر. المقاسات والحد الأدنى للطلب.',
    h1: 'فوط الشاطئ', lede: 'قطيفة وتيري وجاكار من القطن 100%، تُنسج بتصميمك وألوانك.',
    photos: [['C03', '50% 45%'], ['B10', '50% 40%']],
    specHead: 'فوطة الشاطئ المرجعية',
    facts: [['الألياف', fibre.ar], ['النسيج', W(fam('beach-towels').weaves, 'ar')], ['اللون', colouring.ar], ['التصميم', capacity.graphics.ar], ['المقاسات والوزن', custom.ar]],
    sizesHead: 'أربعة مقاسات، والحد الأدنى حسب العرض', notes: [],
    gallery: [['B05', '50% 50%'], ['B09', '50% 50%'], ['B06', '50% 50%']],
    faq: [
      ['مِمَّ تُصنع فوط الشاطئ لديكم؟', `من ${fibre.ar}: قطيفة أو تيري أو جاكار، بصباغة الغزل أو القماش في مصبغتنا.`],
      ['ما الحد الأدنى للطلب؟', `يعتمد على العرض: ${pieces(byWidth('70 cm'))} قطعة لعرض 70 سم، و${pieces(byWidth('86 cm'))} لعرض 86 سم، و${pieces(byWidth('Jumbo'))} للمقاس الجامبو.`],
      ['هل يمكنكم نسج تصميمنا؟', `نعم. ${capacity.graphics.ar}.`],
      ['هل يمكنكم مطابقة ألواننا؟', colourCopy.ar],
    ],
    closeHead: 'اطلب عرض سعر لفوط الشاطئ', closeLine: 'أرسل المقاس والوزن والكمية، ونرد عليك بعرض سعر عبر البريد الإلكتروني.', closeBtn: 'اطلب عرض سعر', sizesLink: 'المقاسات والحد الأدنى',
  }),
  pareo: () => build('pareo', 'ar', {
    title: 'باريو من القطن 100%: باريو قطيفة وباريو ميكس وجاكار | أقطان مصر',
    desc: 'باريو قطيفة وباريو ميكس وباريو جاكار من القطن 100%، بمقاسك وألوانك، من مصنع في المحلة الكبرى بمصر.',
    h1: 'الباريو', lede: 'باريو قطيفة وباريو ميكس وجاكار من القطن 100%، خفيف يُلبس ويُحمل في الحقيبة.',
    photos: [['C22', '50% 40%'], ['B24', '50% 50%']],
    specHead: 'الباريو المرجعي',
    facts: [['الألياف', fibre.ar], ['النسيج', W(fam('pareo').weaves, 'ar')], ['اللون', colouring.ar], ['التصميم', capacity.graphics.ar], ['المقاسات والوزن', custom.ar]],
    sizesHead: 'أربعة مقاسات، والحد الأدنى حسب العرض', notes: [],
    gallery: [],
    faq: [
      ['مِمَّ يُصنع الباريو لديكم؟', `من ${fibre.ar}، منسوجاً باريو قطيفة أو باريو ميكس أو جاكار.`],
      ['ما الحد الأدنى للطلب؟', `يعتمد على العرض: ${pieces(byWidth('70 cm'))} قطعة لعرض 70 سم، و${pieces(byWidth('86 cm'))} لعرض 86 سم، و${pieces(byWidth('Jumbo'))} للمقاس الجامبو.`],
      ['هل يمكنكم تصنيع مقاسنا الخاص؟', `نعم. ${custom.ar}؛ والمقاسات القياسية من 70 × 140 إلى 135 × 165 سم.`],
      ['هل يمكنكم مطابقة ألواننا؟', colourCopy.ar],
    ],
    closeHead: 'اطلب عرض سعر للباريو', closeLine: 'أرسل المقاس والوزن والكمية، ونرد عليك بعرض سعر عبر البريد الإلكتروني.', closeBtn: 'اطلب عرض سعر', sizesLink: 'المقاسات والحد الأدنى',
  }),
  'kitchen-towels': () => build('kitchen-towels', 'ar', {
    title: 'فوط مطبخ من القطن 100%: تيري ووافل وسادة | أقطان مصر',
    desc: 'فوط مطبخ تيري ووافل وسادة من القطن 100%، بألوانك وتصميم الجاكار الخاص بك، من مصنع في المحلة الكبرى بمصر.',
    h1: 'فوط المطبخ', lede: 'نسيج تيري ووافل وسادة من القطن 100%، بألوانك وتصميمك.',
    photos: [['C19', '40% 50%'], ['C20', '50% 35%']],
    specHead: 'فوطتا مطبخ مرجعيتان',
    facts: [['الألياف', fibre.ar], ['النسيج', W(fam('kitchen-towels').weaves, 'ar')], ['اللون', colouring.ar], ['التصميم', capacity.graphics.ar], ['المقاسات والوزن', custom.ar]],
    sizesHead: 'مقاسان، والحد الأدنى حسب العرض', notes: [],
    gallery: [['C28', '50% 40%'], ['C29', '50% 40%'], ['B50', '50% 50%']],
    faq: [
      ['مِمَّ تُصنع فوط المطبخ لديكم؟', `من ${fibre.ar}: تيري أو وافل أو سادة، بصباغة الغزل أو القماش في مصبغتنا.`],
      ['ما الحد الأدنى للطلب؟', `لعرض 50 سم، ${pieces(byWidth('50 cm'))} قطعة. ويبدأ الحد الأدنى أقل للفوط الأعرض: انظر الجدول أعلاه.`],
      ['هل يمكنكم نسج نقشة أو شعارنا؟', `نعم. ${capacity.graphics.ar}.`],
      ['هل يمكنكم مطابقة ألواننا؟', colourCopy.ar],
    ],
    closeHead: 'اطلب عرض سعر لفوط المطبخ', closeLine: 'أرسل المقاس والوزن والكمية، ونرد عليك بعرض سعر عبر البريد الإلكتروني.', closeBtn: 'اطلب عرض سعر', sizesLink: 'المقاسات والحد الأدنى',
  }),
  bathrobes: () => build('bathrobes', 'ar', {
    title: 'برانس من القطن 100%، تيري وقطيفة | أقطان مصر',
    desc: 'برانس تيري وقطيفة من القطن 100%، بمقاسات من M إلى XXL، بتصميمك وعلامتك في المحلة الكبرى بمصر. 400 قطعة لكل تصميم.',
    h1: 'البرانس', lede: 'تيري وقطيفة من القطن 100%، جاكار بتصميمك، بمقاسات من M إلى XXL.',
    photos: [['B74', '50% 30%'], ['B76', '50% 30%']],
    specHead: 'أربعة مقاسات، وحد أدنى واحد',
    big: [{ n: 'M إلى XXL', u: '', label: 'مقاسات البرنس: M و L و XL و XXL' }, { n: pieces(moq.bathrobe.value), u: '', label: 'قطعة لكل تصميم، الحد الأدنى للطلب' }],
    facts: [['الألياف', fibre.ar], ['النسيج', W(fam('bathrobes').weaves, 'ar')], ['اللون', colouring.ar], ['التصميم', capacity.graphics.ar], ['الوزن', custom.ar]],
    gallery: [['B77', '50% 30%'], ['B78', '50% 30%'], ['B79', '50% 30%']],
    faq: [
      ['مِمَّ تُصنع البرانس لديكم؟', `من ${fibre.ar}، تيري أو قطيفة، بصباغة الغزل أو القماش في مصبغتنا.`],
      ['ما الحد الأدنى للطلب؟', `${moq.bathrobe.ar}.`],
      ['ما المقاسات التي تصنعونها؟', 'M و L و XL و XXL كمقاسات قياسية. أرسل لنا جدول مقاساتك إن كان مختلفاً.'],
      ['هل يمكنكم نسج نقشتنا في البرنس؟', `نعم. ${capacity.graphics.ar}.`],
    ],
    closeHead: 'اطلب عرض سعر للبرانس', closeLine: 'أرسل التصميم والمقاسات والكمية، ونرد عليك بعرض سعر عبر البريد الإلكتروني.', closeBtn: 'اطلب عرض سعر',
  }),
  ponchos: () => build('ponchos', 'ar', {
    dataKey: 'poncho',
    title: 'بونشو من القطن 100%، حسب الطلب | أقطان مصر',
    desc: 'بونشو فوط بقلنسوة من القطن 100%، يُصنع حسب الطلب بتصميمك وألوانك في مصنع بالمحلة الكبرى بمصر.',
    h1: 'البونشو', lede: 'بونشو بقلنسوة من القطن 100%، يُصنع حسب الطلب بخطوطك وألوانك.',
    photos: [], // every poncho photo we have is on a mannequin: off until the shoot (user, 2026-12-14)
    specHead: 'يُصنع حسب طلبك',
    facts: [['الألياف', fibre.ar], ['التصنيع', fam('poncho').madeToOrder.ar], ['اللون', colouring.ar], ['التصميم', capacity.graphics.ar], ['المقاسات والوزن', custom.ar]],
    gallery: [],
    faq: [
      ['مِمَّ يُصنع البونشو لديكم؟', `من ${fibre.ar}، مصبوغاً في مصبغتنا.`],
      ['هل يمكنكم تصنيع تصميمنا؟', `نعم، البونشو يُصنع حسب الطلب. ${capacity.graphics.ar}.`],
      ['هل يمكنكم مطابقة ألواننا؟', colourCopy.ar],
    ],
    closeHead: 'اطلب عرض سعر للبونشو', closeLine: 'أرسل التصميم والمقاسات والكمية، ونرد عليك بعرض سعر عبر البريد الإلكتروني.', closeBtn: 'اطلب عرض سعر',
  }),
  ihram: () => build('ihram', 'ar', {
    title: 'ملابس الإحرام من القطن 100% | أقطان مصر',
    desc: 'أطقم إحرام من القطن 100% للحج والعمرة، تُصنع حسب مواصفاتك في المحلة الكبرى بمصر. الحد الأدنى 500 طقم لكل تصميم.',
    h1: 'ملابس الإحرام', lede: 'أطقم إحرام من القطن 100% للحج والعمرة، تُصنع حسب مواصفاتك.',
    photos: [],
    specHead: 'حد أدنى واحد، ومواصفاتك أنت',
    big: [{ n: pieces(moq.ihram.value), u: '', label: 'طقم لكل تصميم، الحد الأدنى للطلب' }],
    facts: [['الألياف', fibre.ar], ['المقاس والوزن', custom.ar], ['اللون', colouring.ar]],
    gallery: [],
    faq: [
      ['مِمَّ تُصنع أطقم الإحرام لديكم؟', 'من القطن 100%، وتُنسج في مصنعنا.'],
      ['ما الحد الأدنى للطلب؟', `${moq.ihram.ar}.`],
      ['هل يمكنكم تصنيع المقاس والوزن الذي نريده؟', `نعم. ${custom.ar}.`],
    ],
    closeHead: 'اطلب عرض سعر لأطقم الإحرام', closeLine: 'أرسل المقاس والوزن والكمية، ونرد عليك بعرض سعر عبر البريد الإلكتروني.', closeBtn: 'اطلب عرض سعر',
  }),
};

export const FAMILY_KEYS = ['bath-towels', 'bathrobes', 'beach-towels', 'kitchen-towels', 'pareo', 'ponchos', 'ihram'];
export const familyCopy = (key, l) => (l === 'ar' ? AR : EN)[key]();
export const hasFamily = (key, l) => !!(l === 'ar' ? AR : EN)[key];
export { AR as FAM_AR };
