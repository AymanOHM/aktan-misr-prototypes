// Photos the v3 demo uses (all ours: plans/photo-ledger.md, Phase 3 re-review), with EN and AR alt text from data/photos.json.
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const json = JSON.parse(readFileSync(resolve(here, '../../data/photos.json'), 'utf8'));

export const PHOTO_IDS = 'A07 A08 A09 A10 A11 A12 A14 A15 A17 A18 A20 A21 A24 B02 B03 B05 B06 B09 B10 B24 B27 B50 B67 B68 B69 B71 B72 B74 B76 B77 B78 B79 C03 C13 C14 C15 C16 C17 C18 C19 C20 C22 C23 C24 C25 C26 C28 C29'.split(' ');

export function alts() {
  const m = Object.fromEntries(json.photos.map((p) => [p.id, p.alt]));
  for (const id of PHOTO_IDS) if (!m[id] || !m[id].ar) throw new Error('no alt for ' + id);
  return Object.fromEntries(PHOTO_IDS.map((id) => [id, m[id]]));
}
