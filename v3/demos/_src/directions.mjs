// The four Step 4 directions (plans/v3-ideas.md, "Round C redo"): presets, matched photos (plans/photo-ledger.md,
// "Phase 3 re-review"), pickers and taste toggles. In every list the default is first.
// Photo slots: p1 = home hero (not Flagship, whose hero has its own picker) and bath-towels hero;
// p2 = home label section and bath gallery; p3 = home proof section and bath gallery.

const gf = (...fams) => 'https://fonts.googleapis.com/css2?' + fams.map((f) => 'family=' + f).join('&') + '&display=swap';
const o = (value, label, vars = {}, extra = {}) => ({ value, label, vars, ...extra });
const first = (list, v) => [...list.filter((x) => x.value === v), ...list.filter((x) => x.value !== v)];

// Shared taste toggles. Each direction picks its default (moved first).
const SCALE = [o('generous', 'Generous', { '--k-type': '1.12' }), o('huge', 'Huge', { '--k-type': '1.26' }), o('standard', 'Standard', { '--k-type': '1' }), o('compact', 'Compact', { '--k-type': '0.9' })];
const FIGS = [o('huge', 'Huge', { '--k-fig': '1' }), o('colossal', 'Colossal', { '--k-fig': '1.3' }), o('large', 'Large', { '--k-fig': '0.76' })];
const DENSITY = [o('medium', 'Medium', { '--k-space': '1' }), o('airy', 'Airy', { '--k-space': '1.3' }), o('compact', 'Compact', { '--k-space': '0.72' })];
const SHAPE = [o('square', 'Square', { '--radius-btn': '0px' }), o('fine', '2 px', { '--radius-btn': '2px' }), o('soft', '4 px', { '--radius-btn': '4px' }), o('round', '8 px', { '--radius-btn': '8px' }), o('pill', 'Pill', { '--radius-btn': '999px' })];
const RADIUS = [o('r0', '0', { '--radius-box': '0px' }), o('r4', '4 px', { '--radius-box': '4px' }), o('r12', '12 px', { '--radius-box': '12px' }), o('r28', '28 px', { '--radius-box': '28px' })];
const SHADOW = [o('none', 'Flat'), o('soft', 'Soft', { '--shadow': '0 1px 2px rgb(10 20 30 / .06), 0 18px 40px -18px rgb(10 20 30 / .28)' }), o('strong', 'Strong', { '--shadow': '0 2px 4px rgb(10 20 30 / .1), 0 30px 60px -24px rgb(10 20 30 / .45)' })];
SHADOW[0].vars = { '--shadow': 'none' };
const CARDS = [o('open', 'Open'), o('cards', 'Cards')];
const BAND = [o('heavy', 'Heavy'), o('light', 'Light'), o('off', 'Off')];
const MOTION = [o('on', 'On'), o('off', 'Off')];

const common = (d) => [
  { id: 'scale', label: 'Type scale', type: 'choice', options: first(SCALE, d.scale || 'generous') },
  { id: 'figs', label: 'Figure size', type: 'choice', options: first(FIGS, d.figs || 'huge') },
  { id: 'density', label: 'Density', type: 'choice', options: first(DENSITY, d.density || 'medium') },
  { id: 'shape', label: 'Button shape', type: 'choice', options: first(SHAPE, d.shape) },
  { id: 'fill', label: 'Button fill', type: 'choice', attr: true, options: d.fill },
  { id: 'radius', label: 'Corner radius (boxes, fields)', type: 'choice', options: first(RADIUS, d.radius) },
  { id: 'shadow', label: 'Shadows', type: 'choice', options: SHADOW },
  { id: 'cards', label: 'Containers', type: 'choice', attr: true, options: CARDS },
  { id: 'photo', label: 'Photo treatment', type: 'choice', attr: true, options: d.photo },
  { id: 'header', label: 'Header', type: 'choice', attr: true, options: d.header },
  { id: 'band', label: 'Deep band', type: 'choice', attr: true, options: BAND },
  { id: 'motion', label: 'Motion', type: 'choice', attr: true, options: MOTION },
];

// Yarn-card swatches offered in the free pickers (code, hex). No creams (house rule).
const Y = (code, hex) => ({ code, hex });
const LIGHTS = [Y('white', '#ffffff'), Y('pale grey', '#f2f3f4'), Y('mist', '#eef1f5'), Y('6/85', '#e2d6d9')];
const DEEPS = [Y('BLACK 1150', '#121212'), Y('1/133', '#292a24'), Y('3933', '#262a4b'), Y('2101', '#2c2761'), Y('1180', '#232b90'), Y('1183', '#0741a1'), Y('89', '#08513e'), Y('9500', '#6f142c'), Y('45', '#931128'), Y('9090', '#5f192b'), Y('18306', '#504a4c'), Y('7000', '#566173')];

export const DIRECTIONS = [
  {
    key: 'flagship', name: 'Flagship', n: 6,
    idea: 'The mill at full scale: a full-bleed showroom photo, heavy condensed type and the figures huge on a deep band.',
    heroType: 'bleed', logo: 'mark', bandPhoto: false,
    fonts: { en: gf('Archivo:wdth,wght@62..125,400..900'), ar: gf('Archivo:wdth,wght@62..125,400..900', 'Cairo:wght@400;700;800') },
    controls: [
      { id: 'palette', label: 'Deep colour', type: 'preset', options: [
        o('midnight', 'Midnight', { '--color-deep': '#0c1a2c' }, { swatch: ['#0c1a2c', '#fbce14'], photos: { p1: 'A09', p2: 'A12', p3: 'C03', pb: 'C25' } }),
        o('black', 'Black', { '--color-deep': '#121212' }, { swatch: ['#121212', '#fbce14'], photos: { p1: 'A15', p2: 'B10', p3: 'B02', pb: 'C17' } }),
        o('green', 'Deep green', { '--color-deep': '#08513e' }, { swatch: ['#08513e', '#fbce14'], photos: { p1: 'C19', p2: 'A24', p3: 'B52', pb: 'C18' } }),
        o('oxblood', 'Oxblood', { '--color-deep': '#6f142c' }, { swatch: ['#6f142c', '#fbce14'], photos: { p1: 'C17', p2: 'B76', p3: 'A15', pb: 'C13' } }),
      ] },
      { id: 'bg', label: 'Background', type: 'colour', role: 'paper', swatches: LIGHTS.slice(0, 3) },
      { id: 'hi', label: 'Accent (fills only, never text on white)', type: 'colour', role: 'accent', swatches: [Y('140760 saffron', '#fbce14'), Y('white', '#ffffff'), Y('1559 red', '#cf2530'), Y('7', '#fddb05'), Y('18', '#fcb113'), Y('161343', '#fd6d20'), Y('181660', '#d21735'), Y('8/53', '#87ce5d')] },
      { id: 'hero', label: 'Hero photo', type: 'choice', attr: true, options: [o('b03', 'Showroom (B03)'), o('b02', 'Fair stand (B02)'), o('fade', 'Cross-fade both')] },
      { id: 'type', label: 'Display type', type: 'font', options: [
        o('archivo62', 'Archivo Condensed 800', { '--font-display': '"Archivo"', '--fw-display': '800', '--fs-display': '62%' }),
        o('barlow', 'Barlow Condensed 700', { '--font-display': '"Barlow Condensed"', '--fw-display': '700', '--fs-display': '100%' }, { href: gf('Barlow+Condensed:wght@700') }),
        o('bigshoulders', 'Big Shoulders Display 800', { '--font-display': '"Big Shoulders Display"', '--fw-display': '800', '--fs-display': '100%' }, { href: gf('Big+Shoulders+Display:wght@800') }),
        o('oswald', 'Oswald 600', { '--font-display': '"Oswald"', '--fw-display': '600', '--fs-display': '100%' }, { href: gf('Oswald:wght@600') }),
        o('anton', 'Anton', { '--font-display': '"Anton"', '--fw-display': '400', '--fs-display': '100%' }, { href: gf('Anton') }),
        o('archivo75', 'Archivo, width 75', { '--font-display': '"Archivo"', '--fw-display': '800', '--fs-display': '75%' }),
        o('archivo100', 'Archivo, width 100', { '--font-display': '"Archivo"', '--fw-display': '800', '--fs-display': '100%' }),
      ] },
      ...common({ shape: 'square', radius: 'r0', scale: 'generous',
        fill: [o('solid', 'Solid'), o('outline', 'Outline')],
        photo: [o('full', 'Full bleed'), o('framed', 'Framed'), o('rounded', 'Rounded')],
        header: [o('over', 'Over the photo'), o('solid', 'Solid'), o('sticky', 'Sticky')] }),
    ],
  },
  {
    key: 'sehely', name: 'Heritage, Sehely', n: 5,
    idea: 'The old Sehely mark as is: one ink on white, stadium pills, 2 px lines with round ends, wide Saira figures.',
    heroType: 'split', logo: 'sehely', bandPhoto: false,
    fonts: { en: gf('Saira:wdth,wght@125,500', 'Albert+Sans:wght@400;500;600'), ar: gf('Saira:wdth,wght@125,500', 'Albert+Sans:wght@400;500;600', 'Changa:wght@500;600', 'Noto+Kufi+Arabic:wght@400;500') },
    controls: [
      { id: 'palette', label: 'Ink', type: 'preset', options: [
        o('black', 'Black', { '--color-ink': '#161616' }, { swatch: ['#161616'], photos: { p1: 'A15', p2: 'B10', p3: 'B03', pb: 'C17' } }),
        o('indigo', 'Indigo', { '--color-ink': '#262f6b' }, { swatch: ['#262f6b'], photos: { p1: 'A09', p2: 'C03', p3: 'B14', pb: 'B35' } }),
        o('aubergine', 'Aubergine', { '--color-ink': '#4a1f44' }, { swatch: ['#4a1f44'], photos: { p1: 'A18', p2: 'C14', p3: 'C23', pb: 'C23' } }),
        o('graphite', 'Graphite', { '--color-ink': '#3b3f45' }, { swatch: ['#3b3f45'], photos: { p1: 'B02', p2: 'C25', p3: 'B78', pb: 'C18' } }),
        o('petrol', 'Petrol', { '--color-ink': '#0e4a56' }, { swatch: ['#0e4a56'], photos: { p1: 'A24', p2: 'A12', p3: 'B27', pb: 'C18' } }),
      ] },
      { id: 'bg', label: 'Background', type: 'colour', role: 'paper', swatches: LIGHTS.slice(0, 2) },
      { id: 'hi', label: 'Ink (free pick)', type: 'colour', role: 'ink', swatches: [Y('Black', '#161616'), Y('Indigo', '#262f6b'), Y('Aubergine', '#4a1f44'), Y('Graphite', '#3b3f45'), Y('Petrol', '#0e4a56'), ...DEEPS.slice(1, 10)] },
      { id: 'type', label: 'Type pairing', type: 'font', options: [
        o('saira', 'Saira wide + Albert Sans', { '--font-display': '"Saira"', '--fw-display': '500', '--fs-display': '125%', '--tr-display': '0.01em' }),
        o('michroma', 'Michroma + Albert Sans', { '--font-display': '"Michroma"', '--fw-display': '400', '--fs-display': '100%', '--tr-display': '0em' }, { href: gf('Michroma') }),
        o('krona', 'Krona One + Albert Sans', { '--font-display': '"Krona One"', '--fw-display': '400', '--fs-display': '100%', '--tr-display': '-0.01em' }, { href: gf('Krona+One') }),
      ] },
      ...common({ shape: 'pill', radius: 'r28', scale: 'generous',
        fill: [o('solid', 'Solid'), o('outline', 'Outline'), o('text', 'Text link')],
        photo: [o('rounded', 'Rounded 28 px'), o('square', 'Square'), o('bleed', 'Full bleed')],
        header: [o('solid', 'Solid'), o('sticky', 'Sticky')] }),
    ],
  },
  {
    key: 'colour-field', name: 'Colour Field', n: 2,
    idea: 'Every section a flat field in a yarn-card shade, the photo filling the other half; square, no lines, no shadows.',
    heroType: 'field', logo: 'word', bandPhoto: true,
    fonts: { en: gf('Lexend:wght@400;500;600'), ar: gf('Lexend:wght@400;500;600', 'Alexandria:wght@400;500;600') },
    controls: [
      { id: 'palette', label: 'Palette', type: 'preset', options: [
        o('sky', 'Sky 299 + slate 7000', { '--color-field': '#a0bade', '--color-deep': '#566173' }, { swatch: ['#a0bade', '#566173'], photos: { p1: 'A12', p2: 'C25', p3: 'B14', pb: 'B35', p4: 'B03' } }),
        o('sand', 'Sand 703 + olive 406', { '--color-field': '#e3cdb3', '--color-deep': '#a99e5e' }, { swatch: ['#e3cdb3', '#a99e5e'], photos: { p1: 'B03', p2: 'B10', p3: 'C20', pb: 'C18', p4: 'B30' } }),
        o('rose', 'Rose 208 + plum 3533', { '--color-field': '#ebb8b9', '--color-deep': '#873584' }, { swatch: ['#ebb8b9', '#873584'], photos: { p1: 'C17', p2: 'C14', p3: 'B16', pb: 'C13', p4: 'A18' } }),
        o('mint', 'Mint 702 + teal 21/48', { '--color-field': '#a9daab', '--color-deep': '#31a1c1' }, { swatch: ['#a9daab', '#31a1c1'], photos: { p1: 'A24', p2: 'C27', p3: 'B13', pb: 'C25', p4: 'B27' } }),
        o('yellow', 'Pale yellow 110620 + navy 2101', { '--color-field': '#fbf068', '--color-deep': '#2c2761' }, { swatch: ['#fbf068', '#2c2761'], photos: { p1: 'A15', p2: 'C16', p3: 'C01', pb: 'C18', p4: 'B03' } }),
      ] },
      { id: 'bg', label: 'Light field', type: 'colour', role: 'field', swatches: [Y('299', '#a0bade'), Y('703', '#e3cdb3'), Y('208', '#ebb8b9'), Y('702', '#a9daab'), Y('110620', '#fbf068'), Y('505', '#7daddd'), Y('203', '#fabbde'), Y('6/85', '#e2d6d9'), Y('155718', '#78d29f'), Y('7109', '#41b6db'), Y('66/85', '#f2a62a')] },
      { id: 'hi', label: 'Deep field', type: 'colour', role: 'deep', swatches: [Y('7000', '#566173'), Y('406', '#a99e5e'), Y('3533', '#873584'), Y('21/48', '#31a1c1'), Y('2101', '#2c2761'), Y('89', '#08513e'), Y('9500', '#6f142c'), Y('1180', '#232b90'), Y('18306', '#504a4c'), Y('29/48', '#687441'), Y('930/53', '#0778ad')] },
      { id: 'type', label: 'Type pairing', type: 'font', options: [
        o('lexend', 'Lexend + Alexandria', { '--font-display': '"Lexend"', '--font-body': '"Lexend"', '--fw-display': '500', '--font-ar-display': '"Alexandria"', '--font-ar-body': '"Alexandria"' }),
        o('outfit', 'Outfit + Readex Pro', { '--font-display': '"Outfit"', '--font-body': '"Outfit"', '--fw-display': '500', '--font-ar-display': '"Readex Pro"', '--font-ar-body': '"Readex Pro"' }, { href: gf('Outfit:wght@400;500;600', 'Readex+Pro:wght@400;500;600') }),
        o('manrope', 'Manrope + Almarai', { '--font-display': '"Manrope"', '--font-body': '"Manrope"', '--fw-display': '600', '--font-ar-display': '"Almarai"', '--font-ar-body': '"Almarai"' }, { href: gf('Manrope:wght@400;500;600', 'Almarai:wght@400;700') }),
      ] },
      ...common({ shape: 'square', radius: 'r0', scale: 'generous',
        fill: [o('solid', 'Solid'), o('text', 'Underlined text'), o('outline', 'Outline')],
        photo: [o('fill', 'Fills its half'), o('framed', 'Framed in the field'), o('rounded', 'Rounded')],
        header: [o('solid', 'On the field'), o('sticky', 'Sticky')] }),
    ],
  },
  {
    key: 'heritage', name: 'Heritage, Aktan Misr', n: 4,
    idea: 'The Aktan Misr mark as the only ornament: navy ink on pure white, Marcellus in sentence case, arch-topped photos.',
    heroType: 'arch', logo: 'boll', bandPhoto: false,
    fonts: { en: gf('Marcellus', 'Red+Hat+Text:wght@400;500;600'), ar: gf('Marcellus', 'Red+Hat+Text:wght@400;500;600', 'Reem+Kufi:wght@500;600', 'Noto+Sans+Arabic:wght@400;500') },
    controls: [
      { id: 'palette', label: 'Ink', type: 'preset', options: [
        o('navy', 'Navy', { '--color-ink': '#1f2a4d' }, { swatch: ['#1f2a4d'], photos: { p1: 'A12', p2: 'C03', p3: 'B10', pb: 'C18' } }),
        o('green', 'Deep green', { '--color-ink': '#1c4632' }, { swatch: ['#1c4632'], photos: { p1: 'A14', p2: 'C19', p3: 'B52', pb: 'C25' } }),
        o('oxblood', 'Oxblood', { '--color-ink': '#6a1a2a' }, { swatch: ['#6a1a2a'], photos: { p1: 'C17', p2: 'B76', p3: 'C13', pb: 'C13' } }),
      ] },
      { id: 'bg', label: 'Background', type: 'colour', role: 'paper', swatches: LIGHTS.slice(0, 3) },
      { id: 'hi', label: 'Ink (free pick)', type: 'colour', role: 'ink', swatches: [Y('Navy', '#1f2a4d'), Y('Deep green', '#1c4632'), Y('Oxblood', '#6a1a2a'), Y('2101', '#2c2761'), Y('3933', '#262a4b'), Y('9090', '#5f192b'), Y('1/133', '#292a24'), Y('89', '#08513e'), Y('45', '#931128')] },
      { id: 'type', label: 'Display type', type: 'font', options: [
        o('marcellus', 'Marcellus + Reem Kufi', { '--font-display': '"Marcellus"', '--fw-display': '400', '--font-ar-display': '"Reem Kufi"' }),
        o('cinzel', 'Cinzel + El Messiri', { '--font-display': '"Cinzel"', '--fw-display': '500', '--font-ar-display': '"El Messiri"' }, { href: gf('Cinzel:wght@500', 'El+Messiri:wght@500') }),
        o('cormorant', 'Cormorant SC + Kufam', { '--font-display': '"Cormorant SC"', '--fw-display': '600', '--font-ar-display': '"Kufam"' }, { href: gf('Cormorant+SC:wght@600', 'Kufam:wght@500') }),
      ] },
      ...common({ shape: 'fine', radius: 'r0', scale: 'generous',
        fill: [o('solid', 'Solid'), o('outline', 'Outline'), o('text', 'Text link')],
        photo: [o('arch', 'Arch-topped'), o('rounded', 'Rounded'), o('square', 'Square')],
        header: [o('solid', 'Solid, double rule'), o('sticky', 'Sticky')] }),
    ],
  },
];
