// Contacts: ruled facts CT1–CT4, MT7, MT8 (plans/facts-ledger.md, ruled 2026-12-09).
// null means missing: pages keep the dashed placeholder until the company answers (Q15, Q17).

// CT1: the general address serves export sales until department emails arrive.
export const email = 'sehely@sehely.com';

// CT3: still live by the user's ruling. E.164 for tel: links, display form for text.
export const phones = [
  { e164: '+20402441596', display: '+20 40 244 1596' },
  { e164: '+20402441597', display: '+20 40 244 1597' },
  { e164: '+20402441599', display: '+20 40 244 1599' },
];

// CT2, CT4: the department directory. Emails and WhatsApp numbers: Q17.
export const directory = [
  { key: 'export-sales', name: { en: 'Export sales', ar: 'مبيعات التصدير' }, email, whatsapp: null },
  { key: 'customer-service', name: { en: 'Customer service', ar: 'خدمة العملاء' }, email: null, whatsapp: null },
  { key: 'procurement', name: { en: 'Procurement (suppliers)', ar: 'المشتريات (الموردون)' }, email: null, whatsapp: null },
  { key: 'hr', name: { en: 'HR (jobs)', ar: 'الموارد البشرية (الوظائف)' }, email: null, whatsapp: null },
];

// MT8. Working days: Q15.
export const hours = {
  opens: '09:00', closes: '17:00', timeZone: 'Africa/Cairo', days: null,
  en: '9:00–17:00, Cairo time', ar: '9:00–17:00 بتوقيت القاهرة',
};

// MT7
export const visits = {
  en: 'Mill visits and samples are arranged directly by email or WhatsApp.',
  ar: 'تُرتّب زيارات المصنع والعينات مباشرة عبر البريد الإلكتروني أو واتساب.',
};
