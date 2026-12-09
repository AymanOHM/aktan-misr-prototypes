// Cloth-detail crops from the mill's own photographs: node v2/_src/crops.mjs
// Reads the 1600 px files in www/img/s (the camera originals are not in the repo) and writes
// v2/img/<name>-800 and -1600 (AVIF and WebP) plus each crop's entry in v2/img/colors.json.
// Boxes are in pixels of the source's 1600 px file. A crop is never upscaled: its largest file is the
// crop's own width, so a slot wider than that must take a looser crop. Sharp 2x crops need the originals.
// Image work runs in Pillow (python3), which the build container already has; no npm dependency.
// node v2/_src/crops.mjs --intake  converts the ruled intake photos (photos-src/intake, git-ignored) the same way.
// node v2/_src/crops.mjs --swatch  re-samples the swatch colour (`cloth`) of every photo in colors.json.
// The swatch is the photo's dominant cloth colour, not its average: a manual `tint` ({hue, chroma, light})
// on an entry overrides it, and survives both re-crops and re-sampling.
import { readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const CROPS = {
  // the hero: one bright kitchen light
  'c-chef': { of: 'kitchen-orange-chef', box: [800, 380, 790, 1260], note: 'woven chef band on orange waffle, hanging' },
  'c-olive': { of: 'kitchen-brown-olive', box: [120, 820, 1280, 1100], note: 'brown olive-branch jacquard' },
  'c-teapot': { of: 'kitchen-hanging-trio', box: [215, 40, 520, 620], note: 'red teapot jacquard, hanging' },
  // woven bands and borders
  'c-citrus-band': { of: 'kitchen-orange-citrus', box: [0, 1560, 1600, 700], note: 'woven band of citrus slices on orange terry' },
  'c-palm': { of: 'kitchen-green-check', box: [0, 1250, 1200, 950], note: 'green jacquard with a palm and mushroom motif' },
  'c-teacup': { of: 'kitchen-teacup-waffle', box: [480, 1300, 1100, 800], note: 'pink teacup jacquard, rolled' },
  'c-aloe': { of: 'kitchen-aloe-set', box: [40, 330, 760, 500], note: 'aloe jacquard on a checked towel' },
  // stacks
  'c-colour-stack': { of: 'kitchen-hanging-trio', box: [330, 1480, 920, 690], note: 'folded stack in dyed colours' },
  'c-dye-stack': { of: 'kitchen-hanging-trio', box: [300, 1000, 980, 1100], note: 'dyed colour stack under hanging towels (loose, for the tall chapter slot)' },
  'c-banded-stack': { of: 'kitchen-aloe-set', box: [480, 150, 780, 900], note: 'banded, folded gift stack' },
  // the older shoot, without its props (looser: those files are small). The robes stay as they are:
  // a crop that drops the model's face leaves too few pixels for the product-page slot.
  'c-bath-squares': { of: 'bath-orange-squares', box: [700, 300, 840, 754], note: 'peach towel with a woven square border' },
  // family cards: the cloth at a similar scale, 4:5
  'c-bath-rail': { of: 'bath-navy-rust-rail', box: [120, 320, 600, 750], note: 'navy and rust damask jacquard bath towels on a rail' },
  'c-kitchen-check': { of: 'kitchen-green-check', box: [0, 600, 760, 950], note: 'green check kitchen towel with a woven mushroom border' },
  // beach
  'c-beach-ship': { of: 'beach-lime-ship', box: [250, 700, 1000, 1250], note: 'lime velour beach towel with a ship wheel' },
};

const PY = String.raw`
import sys, json, math
from PIL import Image, ImageOps
job = json.load(sys.stdin)
def oklch(rgb):
    def lin(c):
        c = c / 255
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = (lin(v) for v in rgb)
    l = 0.4122214708*r + 0.5363325363*g + 0.0514459929*b
    m = 0.2119034982*r + 0.6806995451*g + 0.1073969566*b
    s = 0.0883024619*r + 0.2817188376*g + 0.6299787005*b
    l, m, s = (x ** (1/3) for x in (l, m, s))
    L = 0.2104542553*l + 0.7936177850*m - 0.0040720468*s
    A = 1.9779984951*l - 2.4285922050*m + 0.4505937099*s
    B = 0.0259040371*l + 0.7827717662*m - 0.8086757660*s
    return L, math.hypot(A, B), math.degrees(math.atan2(B, A)) % 360
def cloth(im):
    # Dominant cloth colour: quantize to a few clusters and score each by share and colourfulness.
    # Greys and near-whites (walls, tiles, tables) only win when nothing in the photo is coloured, as with white hotel towels.
    small = im.copy(); small.thumbnail((120, 120))
    q = small.quantize(colors=8, method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()
    counts = sorted(q.getcolors(), reverse=True)
    total = sum(n for n, _ in counts)
    cand = []
    for n, i in counts:
        L, C, H = oklch(tuple(pal[i*3:i*3+3]))
        share = n / total
        if share < 0.06: continue
        cand.append((share * (C if C > 0.035 and 0.25 < L < 0.92 else 0.004), L, C, H))
    score, L, C, H = max(cand)
    return {'hue': round(H), 'chroma': round(C, 3), 'light': round(L, 3)}
out = {}
for name, path in job.get('swatch', {}).items():
    out[name] = {'cloth': cloth(Image.open(path).convert('RGB'))}
def save(name, im):
    w, h = im.size
    widths = [min(800, w), min(1600, w)]
    for slot, width in zip((800, 1600), widths):
        r = im if width == w else im.resize((width, round(h * width / w)), Image.LANCZOS)
        r.save(f"{job['out']}{name}-{slot}.webp", quality=84, method=6)
        r.save(f"{job['out']}{name}-{slot}.avif", quality=62, speed=4)
    small = im.resize((64, max(1, round(64 * h / w))))
    L, C, H = oklch(tuple(sum(p[i] for p in small.getdata()) / (small.width * small.height) for i in range(3)))
    return {'w': w, 'h': h, 'widths': widths, 'hue': round(H), 'chroma': round(C, 3), 'light': round(L, 3), 'cloth': cloth(im)}
for name, path in job.get('intake', {}).items():
    out[name] = save(name, ImageOps.exif_transpose(Image.open(path)).convert('RGB'))
for name, c in job.get('crops', {}).items():
    x, y, w, h = c['box']
    src = Image.open(job['src'] + c['of'] + '-1600.webp').convert('RGB')
    if x + w > src.width or y + h > src.height: raise SystemExit(f'{name}: box outside {c["of"]} ({src.width}x{src.height})')
    out[name] = save(name, src.crop((x, y, x + w, y + h)))
print(json.dumps(out))
`;

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = here('../img/colors.json');
  const colors = JSON.parse(readFileSync(file, 'utf8'));
  const run = (job) => {
    const r = spawnSync(process.env.PYTHON || 'python3', ['-I', '-c', PY], { input: JSON.stringify({ src: here('../../www/img/s/'), out: here('../img/'), ...job }), encoding: 'utf8', maxBuffer: 1 << 24 });
    if (r.status) { process.stderr.write(r.stderr || r.stdout); process.exit(1); }
    return JSON.parse(r.stdout);
  };
  if (process.argv[2] === '--swatch') {
    const swatch = Object.fromEntries(Object.entries(colors).map(([n, c]) => [n, c.v2 ? here(`../img/${n}-800.webp`) : here(`../../www/img/s/${n}-800.webp`)]));
    const made = run({ swatch });
    for (const [n, m] of Object.entries(made)) colors[n].cloth = m.cloth;
    console.log(`sampled ${Object.keys(made).length} swatch colours`);
  } else if (process.argv[2] === '--intake') {
    // The ruled intake photos (data/photos.json, use hero or card) at their own size: no crop, never upscaled.
    // Named by their ledger ID (A09, B71, ...). Thumbs, logos and dropped photos are not made.
    const ruled = JSON.parse(readFileSync(here('../../data/photos.json'), 'utf8')).photos.filter((p) => p.use === 'hero' || p.use === 'card');
    const made = run({ intake: Object.fromEntries(ruled.map((p) => [p.id, here('../../' + p.file)])) });
    for (const [n, m] of Object.entries(made)) colors[n] = { ...m, ...(colors[n]?.tint ? { tint: colors[n].tint } : {}), intake: true, v2: true };
    console.log(`converted ${Object.keys(made).length}: ${Object.entries(made).map(([n, m]) => `${n} ${m.widths.join('/')}`).join(', ')}`);
  } else {
    const only = process.argv.slice(2);
    const crops = Object.fromEntries(Object.entries(CROPS).filter(([n]) => !only.length || only.includes(n)));
    const made = run({ crops });
    for (const [n, m] of Object.entries(made)) {
      const prev = colors[n] || {};
      const [left, top, width, height] = CROPS[n].box;
      colors[n] = { ...m, ...(prev.tint ? { tint: prev.tint } : {}), crop: { of: CROPS[n].of, left, top, width, height, scale: '1600 px file' }, v2: true };
    }
    console.log(`cropped ${Object.keys(made).length}: ${Object.entries(made).map(([n, m]) => `${n} ${m.w}x${m.h}`).join(', ')}`);
  }
  writeFileSync(file, JSON.stringify(colors, null, 1) + '\n');
}
