// Phase 4 Step 3: settings panel for the motion demo (demos/motion/). Loaded in <head>: sets the chosen options on <html>
// as data-m-* (and the pace as --m-dur, --m-stag) before first paint, then builds the panel. The live site.css and
// site.js read the same attributes; none set is the default (option 0 of each control). A change reloads the page so
// the motion plays again from the top. Settings persist in localStorage and travel as a share code in the hash
// (#mo-...). Decode a code with MOTION.dec(code) in the console or node, never by hand.
(() => {
  const root = document.documentElement;
  const cfg = JSON.parse(document.getElementById('motion-config').textContent);
  // Option 0 of each control is the default. The variant preset sets the other controls; each can then be changed alone.
  const CONTROLS = [
    { id: 'reveal', label: 'Heads and blocks coming in', options: [
      { value: 'blur', label: 'Heads sharpen from a blur as they rise; blocks fade and rise' }, { value: 'rise', label: 'Fade and rise, no blur' }, { value: 'fade', label: 'Fade only' },
    ] },
    { id: 'photo', label: 'Photos coming in', options: [
      { value: 'scale', label: 'Fade in, easing down from a slight zoom' }, { value: 'wipe', label: 'Wipe up from the foot' }, { value: 'fade', label: 'Fade only' },
    ] },
    { id: 'count', label: 'Big figures', options: [
      { value: 'roll', label: 'Digits roll into place' }, { value: 'count', label: 'Count up' }, { value: 'still', label: 'Still' },
    ] },
    { id: 'story', label: 'Mill story photo change (Home, wide screens)', options: [
      { value: 'fade', label: 'Cross-fade' }, { value: 'wipe', label: 'Wipe up' },
    ] },
    { id: 'card', label: 'Product card hover', options: [
      { value: 'zoom', label: 'Photo eases in, name underlines' }, { value: 'rule', label: 'Red rule draws under the photo, name underlines' }, { value: 'still', label: 'Name underlines only' },
    ] },
    { id: 'btn', label: 'Button hover', options: [
      { value: 'sweep', label: 'Fill sweeps in' }, { value: 'fade', label: 'Colour fades (as built)' },
    ] },
    { id: 'pace', label: 'Pace', options: [
      { value: '1', label: '1 s' }, { value: '1.3', label: '1.3 s, slower' }, { value: '0.8', label: '0.8 s, quicker' },
    ] },
    { id: 'stag', label: 'Step between items in a group', options: [
      { value: '0.12', label: '0.12 s' }, { value: '0.2', label: '0.2 s' }, { value: '0.08', label: '0.08 s' },
    ] },
  ];
  const ctl = (id) => CONTROLS.find((c) => c.id === id);
  const KEY = 'aktan-motion';
  const defaults = () => Object.fromEntries(CONTROLS.map((c) => [c.id, c.options[0].value]));
  const valid = (s) => { const d = defaults(); for (const c of CONTROLS) if (!c.options.some((o) => o.value === s[c.id])) s[c.id] = d[c.id]; return s; };
  const enc = (s) => 'mo-' + CONTROLS.map((c) => c.options.findIndex((o) => o.value === s[c.id])).join('');
  const dec = (code) => {
    if (!/^mo-\d+$/.test(code) || code.length !== 3 + CONTROLS.length) return null;
    return Object.fromEntries(CONTROLS.map((c, i) => [c.id, (c.options[+code[3 + i]] || c.options[0]).value]));
  };
  window.MOTION = { CONTROLS, enc, dec };
  const load = () => {
    const h = dec(location.hash.slice(1)); if (h) return valid(h);
    try { const raw = localStorage.getItem(KEY); if (raw) return valid({ ...defaults(), ...JSON.parse(raw) }); } catch (e) { /* storage blocked */ }
    return defaults();
  };
  let state = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* the share code still works */ } };
  const apply = () => {
    for (const c of CONTROLS) if (c.id !== 'pace' && c.id !== 'stag') root.dataset['m' + c.id[0].toUpperCase() + c.id.slice(1)] = state[c.id];
    root.style.setProperty('--m-dur', state.pace + 's'); root.style.setProperty('--m-stag', state.stag + 's');
  };
  apply();
  addEventListener('message', (e) => { if (e.data && e.data.type === 'aktan-motion' && e.origin === location.origin) { state = valid(e.data.state); location.hash = enc(state); location.reload(); } });
  if (window.name === 'aktan-phone') return;

  const h = (tag, attrs = {}, ...kids) => { const el = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === 'class') el.className = v; else if (k.startsWith('on')) el.addEventListener(k.slice(2), v); else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v); } el.append(...kids.flat().filter((x) => x != null)); return el; };
  let uid = 0;
  function build() {
    const toggle = h('button', { class: 'dp-toggle', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'dp' }, 'Motion settings');
    const panel = h('aside', { class: 'dp', id: 'dp', hidden: true, lang: 'en', dir: 'ltr', 'aria-labelledby': 'dp-h' });
    const close = h('button', { class: 'dp-x', type: 'button', onclick: () => setOpen(false) }, 'Close');
    panel.append(h('div', { class: 'dp-top' }, h('h2', { id: 'dp-h' }, 'Motion demo settings'), close));
    panel.append(h('nav', { class: 'dp-links', 'aria-label': 'Demo pages' },
      ...cfg.links.map((x) => h('a', { href: x.href, 'aria-current': cfg.page === x.key ? 'page' : false }, x.label)),
      h('a', { href: cfg.other, hreflang: cfg.lang === 'ar' ? 'en' : 'ar' }, cfg.lang === 'ar' ? 'English' : 'Arabic (RTL)')));
    panel.append(h('div', { class: 'dp-row' },
      h('button', { class: 'dp-btn', type: 'button', onclick: openPhone }, 'Phone view'),
      h('button', { class: 'dp-btn', type: 'button', onclick: () => { sessionStorage.setItem('aktan-motion-open', '1'); scrollTo(0, 0); location.reload(); } }, 'Play again from the top')));
    for (const c of CONTROLS) {
      const grid = h('div', { class: 'dp-seg' });
      c.options.forEach((o, i) => {
        const id = 'dp' + ++uid;
        grid.append(h('span', { class: 'dp-opt' }, h('input', { type: 'radio', id, name: 'dp-' + c.id, value: o.value, 'data-c': c.id }),
          h('label', { for: id }, h('span', {}, o.label + (i === 0 ? ' (default)' : '')))));
      });
      panel.append(h('fieldset', { class: 'dp-g' }, h('legend', {}, c.label), grid));
    }
    const code = h('input', { class: 'dp-code', readonly: true, 'aria-label': 'Share code' });
    const msg = h('p', { class: 'dp-msg', role: 'status' });
    const copy = async (text) => { try { await navigator.clipboard.writeText(text); msg.textContent = 'Copied.'; } catch (e) { msg.textContent = 'Copy was blocked here. Select the code and copy it.'; } };
    panel.append(h('fieldset', { class: 'dp-g' }, h('legend', {}, 'Share this pick'), code,
      h('div', { class: 'dp-row' },
        h('button', { class: 'dp-btn dp-sm', type: 'button', onclick: () => { history.replaceState(null, '', '#' + enc(state)); copy(location.href); } }, 'Copy link'),
        h('button', { class: 'dp-btn dp-sm', type: 'button', onclick: () => copy(enc(state)) }, 'Copy code')), msg));
    panel.append(h('button', { class: 'dp-btn', type: 'button', onclick: () => { state = defaults(); history.replaceState(null, '', location.pathname); changed(); } }, 'Reset to the default'));
    panel.addEventListener('change', (e) => {
      const t = e.target; if (!t.dataset || !t.dataset.c) return;
      state[t.dataset.c] = t.value;
      changed();
    });
    function setOpen(open) { panel.hidden = !open; toggle.setAttribute('aria-expanded', String(open)); root.classList.toggle('dp-open', open); (open ? close : toggle).focus(); }
    toggle.addEventListener('click', () => setOpen(panel.hidden));
    panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    document.body.append(toggle, panel);
    if (sessionStorage.getItem('aktan-motion-open')) { sessionStorage.removeItem('aktan-motion-open'); setOpen(true); }
    window.__hierRefresh = () => { code.value = enc(state); panel.querySelectorAll('input[type=radio]').forEach((r) => { r.checked = state[r.dataset.c] === r.value; }); };
    refresh();
  }
  const refresh = () => window.__hierRefresh && window.__hierRefresh();
  // A change plays the page again from the top with the new pick, panel open.
  const changed = () => { save(); history.replaceState(null, '', location.pathname + '#' + enc(state)); sessionStorage.setItem('aktan-motion-open', '1'); scrollTo(0, 0); location.reload(); };
  function openPhone() {
    const file = location.pathname.split('/').pop() || 'index.html';
    const back = document.activeElement;
    const shut = h('button', { class: 'dp-btn', type: 'button' }, 'Close phone view');
    const frame = h('iframe', { src: file + '#' + enc(state), name: 'aktan-phone', title: 'Phone view of this page, 390 pixels wide' });
    const dlg = h('div', { class: 'dp-phone', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Phone view', lang: 'en', dir: 'ltr' }, h('div', { class: 'dp-phone-in' }, shut, frame));
    const off = () => { dlg.remove(); back && back.focus(); };
    shut.addEventListener('click', off);
    dlg.addEventListener('keydown', (e) => { if (e.key === 'Escape') off(); });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) off(); });
    document.body.append(dlg); shut.focus();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
