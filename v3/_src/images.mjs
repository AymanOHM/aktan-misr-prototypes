// v3 web photos: WebP at 640, 828 (phones at 2x, Phase 4 Step 6), 1080 and 1600 px (never upscaled) from photos-src/intake, via headless Chrome's canvas.
// Frames baked into C23-C26 are cropped off (about 3.5% a side). Photos already sized get only their missing widths (FORCE=1 redoes all). The boll mark is copied from the Step 4 demos.
// Run: NODE_PATH=<dir with puppeteer-core> node v3/_src/images.mjs
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, existsSync, readFileSync, copyFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PHOTO_IDS } from './photos.mjs';

const require = createRequire(import.meta.url);
const puppeteer = require(process.env.PUPPETEER || 'puppeteer-core');
const here = dirname(fileURLToPath(import.meta.url));
const site = resolve(here, '../..');
const out = resolve(here, '../assets/img');
mkdirSync(out, { recursive: true });
const FRAMED = { C23: 0.035, C24: 0.035, C25: 0.035, C26: 0.035 };
const ext = (id) => (id === 'A08' ? 'png' : 'jpg');
const dataUrl = (f) => `data:image/${f.endsWith('png') ? 'png' : 'jpeg'};base64,${readFileSync(f).toString('base64')}`;

const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
const p = await b.newPage();
const sizes = {};
const OLD = existsSync(resolve(here, 'sizes.json')) ? JSON.parse(readFileSync(resolve(here, 'sizes.json'), 'utf8')) : {};
for (const id of PHOTO_IDS) {
  const file = resolve(site, 'photos-src/intake', `${id}.${ext(id)}`);
  if (!existsSync(file)) { console.error('missing', id); continue; }
  const WANT = [640, 828, 1080, 1600];
  const have = !process.env.FORCE && OLD[id] ? OLD[id].widths : [];
  if (OLD[id] && WANT.every((w0) => have.includes(Math.min(w0, OLD[id].w)))) { sizes[id] = OLD[id]; continue; }
  const r = await p.evaluate(async ({ src, crop, WANT, have }) => {
    const img = new Image(); img.src = src; await img.decode();
    const sx = img.naturalWidth * crop, sy = img.naturalHeight * crop, sw = img.naturalWidth - 2 * sx, sh = img.naturalHeight - 2 * sy;
    const res = [];
    for (const w0 of WANT) {
      const w = Math.min(w0, Math.round(sw)), h = Math.round(sh * w / sw);
      if (res.some((x) => x.w === w) || have.includes(w)) { if (!res.some((x) => x.w === w)) res.push({ w, kept: true }); continue; }
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
      res.push({ w, h, data: c.toDataURL('image/webp', 0.8).split(',')[1] });
    }
    return { nw: Math.round(sw), nh: Math.round(sh), res };
  }, { src: dataUrl(file), crop: FRAMED[id] || 0, WANT, have });
  for (const x of r.res) if (!x.kept) writeFileSync(resolve(out, `${id}-${x.w}.webp`), Buffer.from(x.data, 'base64'));
  sizes[id] = { w: r.nw, h: r.nh, widths: r.res.map((x) => x.w) };
  process.stdout.write(id + ' ');
}
copyFileSync(resolve(site, 'v3/demos/assets/img/boll.png'), resolve(out, 'boll.png'));
writeFileSync(resolve(here, 'sizes.json'), JSON.stringify(sizes, null, 1));
await b.close();
console.log('\ndone', Object.keys(sizes).length);
