// Web sizes for the Step 4 demos: WebP from photos-src/intake via headless Chrome's canvas (sips cannot write WebP).
// Frames baked into C23-C26 are cropped off (about 3% a side, plans/photo-ledger.md). Logos become alpha masks so
// CSS can paint them in any ink (mask-image + background: currentColor).
// Run: NODE_PATH=<dir with puppeteer-core> node v3/demos/_src/images.mjs
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PHOTO_IDS } from './photos.mjs';

const require = createRequire(import.meta.url);
const puppeteer = require(process.env.PUPPETEER || 'puppeteer-core');
const here = dirname(fileURLToPath(import.meta.url));
const site = resolve(here, '../../..');
const out = resolve(here, '../assets/img');
mkdirSync(out, { recursive: true });

const FRAMED = { C23: 0.035, C24: 0.035, C25: 0.035, C26: 0.035 };
const ext = (id) => (id === 'A08' ? 'png' : 'jpg');

const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--allow-file-access-from-files'] });
const p = await b.newPage();
await p.goto('about:blank');
const sizes = {};

async function encode(src, { crop = 0, widths, mask = false, region = null }) {
  return p.evaluate(async ({ src, crop, widths, mask, region }) => {
    const img = new Image(); img.src = src; await img.decode();
    let sx = img.naturalWidth * crop, sy = img.naturalHeight * crop;
    let sw = img.naturalWidth - 2 * sx, sh = img.naturalHeight - 2 * sy;
    if (region) { [sx, sy, sw, sh] = region; }
    const res = [];
    for (const w0 of widths) {
      const w = Math.min(w0, Math.round(sw)); const h = Math.round(sh * w / sw);
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
      if (mask) { // dark ink on a light ground -> black with alpha from darkness
        const d = g.getImageData(0, 0, w, h); const a = d.data;
        for (let i = 0; i < a.length; i += 4) { const l = (a[i] * 0.299 + a[i + 1] * 0.587 + a[i + 2] * 0.114) / 255; const al = Math.max(0, Math.min(1, (0.92 - l) / 0.62)); a[i] = a[i + 1] = a[i + 2] = 0; a[i + 3] = Math.round(al * a[i + 3]); }
        g.putImageData(d, 0, 0);
      }
      const url = c.toDataURL(mask ? 'image/png' : 'image/webp', 0.8);
      res.push({ w, h, data: url.split(',')[1] });
    }
    return { nw: Math.round(sw), nh: Math.round(sh), res };
  }, { src, crop, widths, mask, region });
}

const dataUrl = (file) => {
  const fs = require('node:fs'); const buf = fs.readFileSync(file);
  return `data:image/${file.endsWith('png') ? 'png' : 'jpeg'};base64,${buf.toString('base64')}`;
};

for (const id of PHOTO_IDS) {
  const file = resolve(site, 'photos-src/intake', `${id}.${ext(id)}`);
  if (!existsSync(file)) { console.error('missing', id); continue; }
  const r = await encode(dataUrl(file), { crop: FRAMED[id] || 0, widths: [640, 1600] });
  const ws = [...new Set(r.res.map((x) => x.w))];
  for (const x of r.res) writeFileSync(resolve(out, `${id}-${x.w}.webp`), Buffer.from(x.data, 'base64'));
  sizes[id] = { w: r.nw, h: r.nh, widths: ws };
  process.stdout.write(id + ' ');
}

// Logos: the Aktan Misr boll (cropped from the profile-deck logo) and the old Sehely lockup, as alpha masks.
const rc = '/private/tmp/claude-501/s/301932015303/scratchpad/rc';
const boll = await encode(dataUrl(resolve(site, 'photos-src/intake/A02.jpg')), { widths: [240], mask: true, region: [428, 92, 318, 292] });
writeFileSync(resolve(out, 'boll.png'), Buffer.from(boll.res[0].data, 'base64'));
const seh = await encode(dataUrl(resolve(rc, 'sehely.png')), { widths: [600], mask: true });
writeFileSync(resolve(out, 'sehely.png'), Buffer.from(seh.res[0].data, 'base64'));
sizes._logos = { boll: [boll.res[0].w, boll.res[0].h], sehely: [seh.res[0].w, seh.res[0].h] };
writeFileSync(resolve(here, 'sizes.json'), JSON.stringify(sizes, null, 1));
await b.close();
console.log('\ndone', Object.keys(sizes).length);
