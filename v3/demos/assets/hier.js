// Phase 4 Step 2: settings panel for the hierarchy demo (demos/hierarchy/). Loaded in <head>: sets the chosen variant on
// <html> before first paint, then builds the panel. Each control is a data attribute that demos/assets/hier.css keys on.
// Settings persist in localStorage and travel as a share code in the hash (#hier-...). Decode a code with HIER.dec(code)
// in the console or node, never by hand.
(() => {
  const root = document.documentElement;
  const cfg = JSON.parse(document.getElementById('hier-config').textContent);
  // Option 0 of each control is the default. The variant preset sets the other controls; each can then be changed alone.
  const CONTROLS = [
    { id: 'v', label: 'Hierarchy variant', options: [
      { value: 'anchor', label: 'A. Anchor: one loud section per page, heads in three tiers', sets: { scale: 'tiers', primary: 'one', figs: 'strip', close: 'deep', bar: 'on' } },
      { value: 'ledger', label: 'B. Spec sheet: a fact card up top, heads in a side rail', sets: { scale: 'rail', primary: 'one', figs: 'card', close: 'deep', bar: 'on' } },
      { value: 'stage', label: 'C. Stage: loud photo bands and quiet fact bands take turns', sets: { scale: 'stage', primary: 'one', figs: 'strip', close: 'deep', bar: 'on' } },
      { value: 'built', label: 'As built (live today)', sets: { scale: 'built', primary: 'built', figs: 'built', close: 'built', bar: 'off' } },
    ] },
    { id: 'scale', label: 'Section scale and layout', options: [
      { value: 'tiers', label: 'Three tiers' }, { value: 'rail', label: 'Side rail' }, { value: 'stage', label: 'Loud / quiet bands' }, { value: 'built', label: 'All huge (as built)' },
    ] },
    { id: 'primary', label: 'Red buttons', options: [
      { value: 'one', label: 'One per screen' }, { value: 'built', label: 'Header and hero (as built)' },
    ] },
    { id: 'figs', label: 'First-screen facts', options: [
      { value: 'strip', label: 'Strip under the buttons' }, { value: 'card', label: 'Fact card' }, { value: 'built', label: 'None (as built)' },
    ] },
    { id: 'close', label: 'Quote close', options: [
      { value: 'deep', label: 'Midnight band, large button' }, { value: 'built', label: 'Light band (as built)' },
    ] },
    { id: 'bar', label: 'Phone quote bar', options: [
      { value: 'on', label: 'Pinned at the foot' }, { value: 'off', label: 'None' },
    ] },
  ];
  const ctl = (id) => CONTROLS.find((c) => c.id === id);
  const KEY = 'aktan-hier';
  const defaults = () => { const v = CONTROLS[0].options[0]; return { v: v.value, ...v.sets }; };
  const valid = (s) => { const d = defaults(); for (const c of CONTROLS) if (!c.options.some((o) => o.value === s[c.id])) s[c.id] = d[c.id]; return s; };
  const enc = (s) => 'hier-' + CONTROLS.map((c) => c.options.findIndex((o) => o.value === s[c.id])).join('');
  const dec = (code) => {
    if (!/^hier-\d+$/.test(code) || code.length !== 5 + CONTROLS.length) return null;
    return Object.fromEntries(CONTROLS.map((c, i) => [c.id, (c.options[+code[5 + i]] || c.options[0]).value]));
  };
  window.HIER = { CONTROLS, enc, dec };
  const load = () => {
    const h = dec(location.hash.slice(1)); if (h) return valid(h);
    try { const raw = localStorage.getItem(KEY); if (raw) return valid({ ...defaults(), ...JSON.parse(raw) }); } catch (e) { /* storage blocked */ }
    return defaults();
  };
  let state = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* the share code still works */ } };
  const apply = () => { for (const c of CONTROLS) root.dataset['h' + c.id[0].toUpperCase() + c.id.slice(1)] = state[c.id]; };
  apply();
  addEventListener('message', (e) => { if (e.data && e.data.type === 'aktan-hier' && e.origin === location.origin) { state = valid(e.data.state); apply(); } });
  // The red-button watch (html.p-vis) lives in assets/site.js since the pick went live.
  if (window.name === 'aktan-phone') return;

  const h = (tag, attrs = {}, ...kids) => { const el = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === 'class') el.className = v; else if (k.startsWith('on')) el.addEventListener(k.slice(2), v); else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v); } el.append(...kids.flat().filter((x) => x != null)); return el; };
  let uid = 0;
  function build() {
    const toggle = h('button', { class: 'dp-toggle', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'dp' }, 'Hierarchy settings');
    const panel = h('aside', { class: 'dp', id: 'dp', hidden: true, lang: 'en', dir: 'ltr', 'aria-labelledby': 'dp-h' });
    const close = h('button', { class: 'dp-x', type: 'button', onclick: () => setOpen(false) }, 'Close');
    panel.append(h('div', { class: 'dp-top' }, h('h2', { id: 'dp-h' }, 'Hierarchy demo settings'), close));
    panel.append(h('nav', { class: 'dp-links', 'aria-label': 'Demo pages' },
      h('a', { href: 'index.html', 'aria-current': cfg.page === 'home' ? 'page' : false }, 'Home'),
      h('a', { href: 'bath-towels.html', 'aria-current': cfg.page === 'bath' ? 'page' : false }, 'Bath towels'),
      h('a', { href: cfg.other, hreflang: cfg.lang === 'ar' ? 'en' : 'ar' }, cfg.lang === 'ar' ? 'English' : 'Arabic (RTL)')));
    panel.append(h('button', { class: 'dp-btn', type: 'button', onclick: openPhone }, 'Phone view'));
    for (const c of CONTROLS) {
      const grid = h('div', { class: c.id === 'v' ? 'dp-sw dp-pre' : 'dp-seg' });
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
      if (t.dataset.c === 'v') Object.assign(state, ctl('v').options.find((o) => o.value === t.value).sets);
      changed();
    });
    function setOpen(open) { panel.hidden = !open; toggle.setAttribute('aria-expanded', String(open)); root.classList.toggle('dp-open', open); (open ? close : toggle).focus(); }
    toggle.addEventListener('click', () => setOpen(panel.hidden));
    panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    document.body.append(toggle, panel);
    window.__hierRefresh = () => { code.value = enc(state); panel.querySelectorAll('input[type=radio]').forEach((r) => { r.checked = state[r.dataset.c] === r.value; }); };
    refresh();
  }
  const refresh = () => window.__hierRefresh && window.__hierRefresh();
  const changed = () => { save(); apply(); refresh(); const fr = document.querySelector('.dp-phone iframe'); if (fr && fr.contentWindow) fr.contentWindow.postMessage({ type: 'aktan-hier', state }, location.origin); };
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
