// Photos the four demos use, with alt text. Alt text comes from data/photos.json; the three Phase 3 additions
// (ruled "use"/"lead" in the Phase 3 re-review of plans/photo-ledger.md) get theirs here.
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const json = JSON.parse(readFileSync(resolve(here, '../../../data/photos.json'), 'utf8'));
const EXTRA = {
  B52: { en: 'Check kitchen towels stacked on a table in warm light', ar: 'فوط مطبخ مربعات مكدسة على طاولة في ضوء دافئ' },
  B59: { en: 'White hotel towels stacked, with a woven jacquard band', ar: 'فوط فندقية بيضاء مكدسة بشريط جاكار منسوج' },
  B80: { en: 'Cotton bolls on white terry', ar: 'لوزات قطن على تيري أبيض' },
};

export const PHOTO_IDS = ('A09 A12 A14 A15 A18 A24 B02 B03 B10 B13 B14 B16 B24 B27 B30 B35 B42 B52 B59 B76 B78 B80 ' +
  'C01 C03 C13 C14 C16 C17 C18 C19 C20 C22 C23 C25 C27').split(' ');

export function alts() {
  const m = Object.fromEntries(json.photos.map((p) => [p.id, p.alt]));
  return Object.fromEntries(PHOTO_IDS.map((id) => [id, m[id] || EXTRA[id]]));
}
