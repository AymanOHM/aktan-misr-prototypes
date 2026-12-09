// Shared site data (Phase 2). v2's _src imports it, and v3 will too.
// Every value comes from a ruled row in plans/facts-ledger.md or plans/photo-ledger.md.
import { readFileSync } from 'node:fs';

export * from './company.mjs';
export * from './products.mjs';
export * from './contacts.mjs';
export * from './colours.mjs';
export const photos = JSON.parse(readFileSync(new URL('./photos.json', import.meta.url))).photos;
export const photo = (id) => photos.find((p) => p.id === id);
