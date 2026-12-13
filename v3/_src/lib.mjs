// Shared helpers for the v3 build: escaping, photos and paths.
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { alts } from './photos.mjs';

const here = dirname(fileURLToPath(import.meta.url));
export const SIZES = JSON.parse(readFileSync(resolve(here, 'sizes.json'), 'utf8'));
export const ALT = alts();
export const SITE = 'https://aymanohm.github.io/aktan-misr-prototypes/v3/';
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const up = (file) => '../'.repeat(file.split('/').length - 1);
export const dirOf = (file) => file.replace(/index\.html$/, '');

// One responsive <img> from the v3 web sizes (never upscaled). alt '' marks a photo that repeats a link's text.
export function img(id, c, { sizes = '(min-width: 60rem) 50vw, 100vw', pos, eager = false, cls = '', alt } = {}) {
  const s = SIZES[id]; if (!s) throw new Error('no photo ' + id);
  const src = (w) => `${c.base}assets/img/${id}-${w}.webp`;
  const big = Math.max(...s.widths); const h = Math.round((s.h * big) / s.w);
  const a = alt !== undefined ? alt : ALT[id][c.l];
  return `<img${cls ? ` class="${cls}"` : ''} src="${src(s.widths[0])}" srcset="${s.widths.map((w) => `${src(w)} ${w}w`).join(', ')}" sizes="${sizes}" width="${big}" height="${h}" alt="${esc(a)}"${pos ? ` style="object-position:${pos}"` : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}
