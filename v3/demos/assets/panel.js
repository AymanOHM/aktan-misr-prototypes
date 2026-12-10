// Settings panel for the Step 4 demos. Loaded in <head>: applies saved settings before first paint, then builds
// the panel when the DOM is ready. Settings persist in localStorage (when the frame allows it) and travel as a
// share code in the hash (#look-...). Colour pickers measure WCAG contrast and refuse pairs that fail AA.
{
  const root = document.documentElement;
  const cfg = JSON.parse(document.getElementById('demo-config').textContent);
  window.DEMO = cfg;
  const KEY = 'aktan-demo-' + cfg.key;
  const inPhone = window.name === 'aktan-phone';
  const ctl = (id) => cfg.controls.find((c) => c.id === id);

  // ---------- colour maths ----------
  const hexRgb = (h) => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map((x) => x + x).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
  const rgbHex = (c) => '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  const lum = (h) => { const [r, g, b] = hexRgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const mix = (a, b, t) => { const A = hexRgb(a), B = hexRgb(b); return rgbHex(A.map((v, i) => v * t + B[i] * (1 - t))); };
  const best = (bg, inks) => inks.reduce((p, c) => (ratio(c, bg) > ratio(p, bg) ? c : p));
  const WHITE = '#ffffff', INK = '#16181c';
  // Resolve any CSS colour (color-mix, oklab, rgb) to hex through a probe element.
  let probe;
  const toHex = (val) => {
    if (/^#[0-9a-f]{6}$/i.test(val.trim())) return val.trim().toLowerCase();
    if (!probe) { probe = document.createElement('i'); probe.style.display = 'none'; document.body.append(probe); }
    probe.style.color = ''; probe.style.color = val;
    const s = getComputedStyle(probe).color;
    let m = s.match(/rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/);
    if (m) return rgbHex([+m[1], +m[2], +m[3]]);
    m = s.match(/color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)/);
    if (m) return rgbHex([+m[1] * 255, +m[2] * 255, +m[3] * 255]);
    m = s.match(/oklab\(([\d.e-]+)%? ([\d.e-]+) ([\d.e-]+)/);
    if (m) {
      let L = +m[1]; if (L > 1.5) L /= 100; const a = +m[2], b = +m[3];
      const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, mm = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s2 = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
      const lin = [4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * s2, -1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * s2, -0.0041960863 * l - 0.7034186147 * mm + 1.707614701 * s2];
      return rgbHex(lin.map((v) => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)));
    }
    return val;
  };

  // ---------- state ----------
  const defaults = () => Object.fromEntries(cfg.controls.map((c) => [c.id, c.type === 'colour' ? null : c.options[0].value]));
  const valid = (s) => { const d = defaults(); for (const c of cfg.controls) { if (c.type === 'colour') { if (s[c.id] && !/^#[0-9a-f]{6}$/i.test(s[c.id])) s[c.id] = null; } else if (!c.options.some((o) => o.value === s[c.id])) s[c.id] = d[c.id]; } return s; };
  const enc = (s) => 'look-' + cfg.controls.map((c) => {
    if (c.type === 'colour') { const v = s[c.id]; if (!v) return 'n'; const i = c.swatches.findIndex((w) => w.hex === v); return i >= 0 ? i.toString(36) : 'x' + v.slice(1); }
    return c.options.findIndex((o) => o.value === s[c.id]).toString(36);
  }).join('');
  const dec = (code) => {
    if (!/^look-[0-9a-z]+$/.test(code)) return null;
    let str = code.slice(5); const s = {};
    for (const c of cfg.controls) {
      if (!str) return null;
      const ch = str[0];
      if (c.type === 'colour') {
        if (ch === 'n') { s[c.id] = null; str = str.slice(1); }
        else if (ch === 'x') { s[c.id] = '#' + str.slice(1, 7); str = str.slice(7); }
        else { const w = c.swatches[parseInt(ch, 36)]; s[c.id] = w ? w.hex : null; str = str.slice(1); }
      } else { const o = c.options[parseInt(ch, 36)]; s[c.id] = o ? o.value : c.options[0].value; str = str.slice(1); }
    }
    return s;
  };
  const load = () => {
    const fromHash = dec(location.hash.slice(1));
    if (fromHash) return valid(fromHash);
    try { const raw = localStorage.getItem(KEY); if (raw) return valid({ ...defaults(), ...JSON.parse(raw) }); } catch (e) { /* storage blocked */ }
    return defaults();
  };
  let state = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage blocked: the share code still works */ } };

  // ---------- apply ----------
  const loadedFonts = new Set();
  const loadFont = (href) => { if (!href || loadedFonts.has(href)) return; loadedFonts.add(href); const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.append(l); };
  const setVars = (vars) => Object.entries(vars || {}).forEach(([k, v]) => root.style.setProperty(k, v));
  const presetOf = () => ctl('palette').options.find((o) => o.value === state.palette);
  const cssVar = (name) => toHex(getComputedStyle(root).getPropertyValue(name));

  // Derived inks: every coloured surface gets the ink that reads best on it.
  function derive() {
    const v = (n) => cssVar(n);
    if (cfg.key === 'flagship') {
      const accent = v('--color-accent'), deep = v('--color-deep');
      root.style.setProperty('--color-accent-ink', best(accent, [deep, WHITE, INK]));
    }
    if (cfg.key === 'colour-field') {
      root.style.setProperty('--color-on-field', best(v('--color-field'), [INK, WHITE]));
      root.style.setProperty('--color-on-deep', best(v('--color-deep'), [WHITE, INK]));
    }
  }
  const ROLE_VAR = { paper: '--color-paper', accent: '--color-accent', ink: '--color-ink', field: '--color-field', deep: '--color-deep' };

  function apply() {
    root.removeAttribute('style');
    for (const c of cfg.controls) {
      if (c.type === 'colour') continue;
      const o = c.options.find((x) => x.value === state[c.id]) || c.options[0];
      setVars(o.vars);
      if (c.attr) root.dataset[c.id] = o.value;
      if (c.type === 'font') loadFont(o.href);
    }
    for (const c of cfg.controls) if (c.type === 'colour' && state[c.id]) root.style.setProperty(ROLE_VAR[c.role], state[c.id]);
    if (document.body) { derive(); applyPhotos(); }
  }
  function applyPhotos() {
    const ph = presetOf().photos;
    document.querySelectorAll('img[data-ph]').forEach((img) => {
      const id = ph[img.dataset.ph]; const p = cfg.photos[id]; if (!p || img.dataset.cur === id) return;
      const src = (w) => `${cfg.base}img/${id}-${w}.webp`;
      img.srcset = p.widths.map((w) => `${src(w)} ${w}w`).join(', '); img.src = src(p.widths[0]); img.alt = p.alt[cfg.lang];
      const big = Math.max(...p.widths); img.width = big; img.height = Math.round((p.h * big) / p.w); img.dataset.cur = id;
    });
    // Product tiles never repeat a palette photo shown on the same page.
    const used = new Set([...document.querySelectorAll('img[data-ph]')].map((i) => ph[i.dataset.ph]));
    document.querySelectorAll('img[data-tile]').forEach((img) => {
      const id = img.dataset.tile.split(',').find((x) => !used.has(x)) || img.dataset.tile.split(',')[0];
      const p = cfg.photos[id]; if (!p || img.currentSrc.includes('/' + id + '-')) return;
      const src = (w) => `${cfg.base}img/${id}-${w}.webp`;
      img.srcset = p.widths.map((w) => `${src(w)} ${w}w`).join(', '); img.src = src(p.widths[0]); img.alt = p.alt[cfg.lang];
    });
  }
  apply();
  addEventListener('message', (e) => { if (e.data && e.data.type === 'aktan-demo' && e.origin === location.origin) { state = valid(e.data.state); apply(); } });

  // ---------- contrast checks per role ----------
  // Returns { ok, text } for a candidate colour, against the inks it must carry.
  function check(c, hex) {
    const cur = (n) => cssVar(n);
    const pairs = [];
    if (c.role === 'paper') {
      const ink = cur('--color-ink');
      pairs.push(['text', ratio(ink, hex), 4.5], ['muted', ratio(mix(ink, hex, 0.74), hex), 4.5]);
    } else if (c.role === 'ink') {
      const paper = cur('--color-paper');
      pairs.push(['text', ratio(hex, paper), 4.5], ['muted', ratio(mix(hex, paper, 0.74), paper), 4.5], ['white on band', ratio(WHITE, hex), 4.5]);
    } else if (c.role === 'accent') {
      const deep = cur('--color-deep');
      const ink = best(hex, [deep, WHITE, INK]);
      pairs.push(['label on fill', ratio(ink, hex), 4.5], ['on deep band', ratio(hex, deep), 3]);
    } else if (c.role === 'field' || c.role === 'deep') {
      const on = best(hex, [INK, WHITE]);
      pairs.push(['text', ratio(on, hex), 4.5], ['muted', ratio(mix(on, hex, 0.8), hex), 4.5]);
    }
    const fail = pairs.find(([, r, min]) => r < min);
    const main = pairs[0][1];
    return { ok: !fail, ratio: main, text: fail ? `Fails AA: ${fail[0]} ${fail[1].toFixed(1)}:1` : `AA ${main.toFixed(1)}:1` };
  }

  // ---------- panel UI ----------
  const h = (tag, attrs = {}, ...kids) => { const el = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === 'class') el.className = v; else if (k.startsWith('on')) el.addEventListener(k.slice(2), v); else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v); } el.append(...kids.flat().filter((x) => x != null)); return el; };
  let uid = 0;
  const changed = () => { save(); apply(); refresh(); const fr = document.querySelector('.dp-phone iframe'); if (fr && fr.contentWindow) fr.contentWindow.postMessage({ type: 'aktan-demo', state }, location.origin); };

  function build() {
    if (inPhone) return;
    const page = cfg.page === 'home' ? 'index.html' : 'bath-towels.html';
    const hub = cfg.lang === 'ar' ? '../../index.html' : '../index.html';
    const toggle = h('button', { class: 'dp-toggle', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'dp' }, 'Design settings');
    const panel = h('aside', { class: 'dp', id: 'dp', hidden: true, lang: 'en', dir: 'ltr', 'aria-labelledby': 'dp-h' });
    const close = h('button', { class: 'dp-x', type: 'button', onclick: () => setOpen(false) }, 'Close');
    panel.append(h('div', { class: 'dp-top' }, h('h2', { id: 'dp-h' }, `${cfg.name} demo settings`), close));
    panel.append(h('nav', { class: 'dp-links', 'aria-label': 'Demo pages' },
      h('a', { href: 'index.html', 'aria-current': cfg.page === 'home' ? 'page' : false }, 'Home'),
      h('a', { href: 'bath-towels.html', 'aria-current': cfg.page === 'bath' ? 'page' : false }, 'Bath towels'),
      h('a', { href: cfg.otherHref, hreflang: cfg.lang === 'ar' ? 'en' : 'ar' }, cfg.lang === 'ar' ? 'English' : 'Arabic (RTL)'),
      h('a', { href: hub }, 'All four demos')));
    panel.append(h('button', { class: 'dp-btn', type: 'button', onclick: openPhone }, 'Phone view'));

    for (const c of cfg.controls) {
      const fs = h('fieldset', { class: 'dp-g' }, h('legend', {}, c.label));
      if (c.type === 'colour') {
        const grid = h('div', { class: 'dp-sw' });
        const def = h('label', { class: 'dp-opt' }, h('input', { type: 'radio', name: 'dp-' + c.id, value: '', 'data-c': c.id }), h('span', {}, 'Preset'));
        grid.append(def);
        c.swatches.forEach((w) => {
          const id = 'dp' + ++uid;
          grid.append(h('span', { class: 'dp-chip' },
            h('input', { type: 'radio', id, name: 'dp-' + c.id, value: w.hex, 'data-c': c.id, 'aria-describedby': id + 'r' }),
            h('label', { for: id }, h('i', { style: `--sw:${w.hex}`, 'aria-hidden': 'true' }), h('span', {}, w.code)),
            h('small', { id: id + 'r', class: 'dp-r' })));
        });
        fs.append(grid);
        const pick = h('input', { type: 'color', value: state[c.id] || '#888888', 'aria-label': `Any colour for ${c.label.toLowerCase()}` });
        const msg = h('p', { class: 'dp-msg', role: 'status' });
        const use = h('button', { class: 'dp-btn dp-sm', type: 'button', onclick: () => {
          const r = check(c, pick.value);
          if (!r.ok) { msg.textContent = `Not applied. ${r.text}.`; return; }
          state[c.id] = pick.value.toLowerCase(); msg.textContent = `Applied. ${r.text}.`; changed();
        } }, 'Use this colour');
        fs.append(h('div', { class: 'dp-free' }, pick, use), msg);
      } else {
        const grid = h('div', { class: c.type === 'preset' ? 'dp-sw dp-pre' : 'dp-seg' });
        c.options.forEach((o, i) => {
          const id = 'dp' + ++uid;
          const sw = o.swatch ? h('i', { class: 'dp-dots', 'aria-hidden': 'true' }, o.swatch.map((x) => h('b', { style: `--sw:${x}` }))) : null;
          grid.append(h('span', { class: 'dp-opt' }, h('input', { type: 'radio', id, name: 'dp-' + c.id, value: o.value, 'data-c': c.id }),
            h('label', { for: id }, sw, h('span', {}, o.label + (i === 0 ? ' (default)' : '')))));
        });
        fs.append(grid);
      }
      panel.append(fs);
    }

    // Share and export
    const code = h('input', { class: 'dp-code', readonly: true, 'aria-label': 'Share code', value: enc(state) });
    const shareMsg = h('p', { class: 'dp-msg', role: 'status' });
    const paste = h('input', { class: 'dp-code', 'aria-label': 'Paste a share code', placeholder: 'look-...' });
    const tokens = h('textarea', { class: 'dp-tokens', readonly: true, rows: '12', 'aria-label': 'Design tokens' });
    const copy = async (text, out) => { try { await navigator.clipboard.writeText(text); out.textContent = 'Copied.'; } catch (e) { out.textContent = 'Copy was blocked here. Select the text and copy it.'; } };
    panel.append(h('fieldset', { class: 'dp-g' }, h('legend', {}, 'Share this look'),
      code,
      h('div', { class: 'dp-row' },
        h('button', { class: 'dp-btn dp-sm', type: 'button', onclick: () => { history.replaceState(null, '', '#' + enc(state)); copy(location.href, shareMsg); } }, 'Copy link'),
        h('button', { class: 'dp-btn dp-sm', type: 'button', onclick: () => copy(enc(state), shareMsg) }, 'Copy code')),
      h('div', { class: 'dp-row' }, paste, h('button', { class: 'dp-btn dp-sm', type: 'button', onclick: () => {
        const s = dec(paste.value.trim());
        if (!s) { shareMsg.textContent = 'That code is not a look for this demo.'; return; }
        state = valid(s); shareMsg.textContent = 'Look applied.'; changed();
      } }, 'Apply code')),
      shareMsg));
    const tokMsg = h('p', { class: 'dp-msg', role: 'status' });
    panel.append(h('fieldset', { class: 'dp-g' }, h('legend', {}, 'Export tokens'),
      h('p', { class: 'dp-help' }, 'The chosen look as CSS custom properties, for the design system.'), tokens,
      h('button', { class: 'dp-btn dp-sm', type: 'button', onclick: () => copy(tokens.value, tokMsg) }, 'Copy tokens'), tokMsg));
    panel.append(h('button', { class: 'dp-btn', type: 'button', onclick: () => { state = defaults(); history.replaceState(null, '', location.pathname); changed(); } }, 'Reset to the direction default'));

    panel.addEventListener('change', (e) => {
      const t = e.target; if (!t.dataset || !t.dataset.c) return;
      const c = ctl(t.dataset.c);
      if (c.type === 'colour') { if (t.value && !check(c, t.value).ok) { refresh(); return; } state[c.id] = t.value || null; }
      else { state[c.id] = t.value; if (c.type === 'preset') cfg.controls.filter((x) => x.type === 'colour').forEach((x) => { state[x.id] = null; }); }
      changed();
    });

    function setOpen(open) { panel.hidden = !open; toggle.setAttribute('aria-expanded', String(open)); root.classList.toggle('dp-open', open); (open ? close : toggle).focus(); }
    toggle.addEventListener('click', () => setOpen(panel.hidden));
    panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    document.body.append(toggle, panel);

    window.__dpRefresh = () => {
      code.value = enc(state);
      panel.querySelectorAll('input[type=radio]').forEach((r) => {
        const c = ctl(r.dataset.c);
        r.checked = c.type === 'colour' ? (state[c.id] || '') === r.value : state[c.id] === r.value;
        if (c.type === 'colour' && r.value) {
          const res = check(c, r.value); r.disabled = !res.ok;
          const out = document.getElementById(r.id + 'r'); if (out) { out.textContent = res.text; out.classList.toggle('bad', !res.ok); }
        }
      });
      tokens.value = exportTokens();
    };
    refresh();
  }
  const refresh = () => window.__dpRefresh && window.__dpRefresh();

  function exportTokens() {
    const cs = getComputedStyle(root);
    const names = ['--color-paper', '--color-paper-2', '--color-ink', '--color-muted', '--color-rule', '--color-deep', '--color-on-deep', '--color-on-deep-2', '--color-field', '--color-on-field', '--color-accent', '--color-accent-ink', '--color-focus',
      '--font-display', '--fw-display', '--fs-display', '--tr-display', '--font-body', '--font-ar-display', '--font-ar-body',
      '--k-type', '--k-fig', '--k-space', '--radius-btn', '--radius-box', '--radius-ph', '--line', '--btn-h', '--shadow', '--ease-soft', '--dur'];
    const used = names.filter((n) => cs.getPropertyValue(n).trim() !== '');
    const lines = used.map((n) => { let v = cs.getPropertyValue(n).trim(); if (n.startsWith('--color')) v = toHex(v); return `  ${n}: ${v};`; });
    const modes = cfg.controls.filter((c) => c.attr).map((c) => `${c.id}: ${state[c.id]}`).join(', ');
    const pal = presetOf();
    return `/* Aktan Misr v3, ${cfg.name} demo. Share code ${enc(state)}\n * Preset: ${pal.label}. Photos: ${Object.values(pal.photos).join(', ')}.\n * Modes: ${modes}. Type: ${state.type}. Scale: ${state.scale}, figures ${state.figs}, density ${state.density}. */\n:root {\n${lines.join('\n')}\n}\n`;
  }

  function openPhone() {
    const file = location.pathname.split('/').pop() || 'index.html';
    const back = document.activeElement;
    const close = h('button', { class: 'dp-btn', type: 'button' }, 'Close phone view');
    const frame = h('iframe', { src: file + '#' + enc(state), name: 'aktan-phone', title: 'Phone view of this page, 390 pixels wide' });
    const dlg = h('div', { class: 'dp-phone', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Phone view', lang: 'en', dir: 'ltr' }, h('div', { class: 'dp-phone-in' }, close, frame));
    const shut = () => { dlg.remove(); back && back.focus(); };
    close.addEventListener('click', shut);
    dlg.addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(); });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) shut(); });
    document.body.append(dlg); close.focus();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { apply(); build(); });
  else { apply(); build(); }
}
