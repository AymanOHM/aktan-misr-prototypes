// v3 page behaviour. Every page reads and works without it; this adds the phone menu, the midnight header on scroll,
// the quote builder, the one-red-button watch and the motion (Phase 4 Step 3): staggered reveals, counting figures and
// the pinned mill story. The motion demo's panel sets data-m-* on <html>; none set is the live default.
{
  const root = document.documentElement;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Phone menu: a full-screen midnight sheet; Escape closes it and returns focus to the button.
  const btn = document.querySelector('.menu-btn');
  const sheet = document.getElementById('sheet');
  const hd = document.querySelector('[data-hd]');
  const setMenu = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    sheet.hidden = !open;
    hd.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) sheet.querySelector('a').focus();
  };
  if (btn && sheet) {
    btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
    sheet.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sheet.hidden) { setMenu(false); btn.focus(); } });
    matchMedia('(min-width: 75.01rem)').addEventListener('change', (m) => { if (m.matches && !sheet.hidden) setMenu(false); });
  }

  // Header: transparent over the photo or the deep head, midnight once the page scrolls.
  const onScroll = () => hd && hd.classList.toggle('is-solid', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Quote builder
  const form = document.querySelector('.qf');
  if (form && document.getElementById('quote-copy')) { // the system page shows the form as a sample, without its copy
    const T = JSON.parse(document.getElementById('quote-copy').textContent);
    const list = form.querySelector('.rows-q');
    const tmpl = list.firstElementChild.cloneNode(true);
    const status = document.getElementById('q-status');
    const sum = document.getElementById('q-sum');
    const renumber = () => {
      const rows = [...list.children];
      rows.forEach((r, i) => {
        const n = i + 1;
        r.querySelectorAll('[id]').forEach((el) => { el.id = el.id.replace(/-\d+(-e)?$/, (m, e) => `-${n}${e || ''}`); });
        r.querySelectorAll('label[for]').forEach((el) => { el.htmlFor = el.htmlFor.replace(/-\d+$/, `-${n}`); });
        r.querySelectorAll('[aria-describedby]').forEach((el) => { el.setAttribute('aria-describedby', el.getAttribute('aria-describedby').replace(/-\d+-e$/, `-${n}-e`)); });
        const rm = r.querySelector('.rm');
        rm.setAttribute('aria-label', `${T.remove} ${n}`);
        rm.disabled = rows.length === 1;
      });
    };
    // Bathrobes come in garment sizes; everything else in cm.
    const fillSizes = (row) => {
      const p = row.querySelector('[name="product"]').value; const s = row.querySelector('[name="size"]');
      const list = p === 'bathrobes' ? T.robeSizes : T.sizes;
      s.innerHTML = `<option value="">${T.choose}</option>` + list.map((x) => `<option>${x}</option>`).join('') + `<option value="other">${T.otherSize}</option>`;
    };
    list.addEventListener('change', (e) => { if (e.target.name === 'product') fillSizes(e.target.closest('.row')); });
    form.querySelector('.add').addEventListener('click', () => {
      const r = tmpl.cloneNode(true);
      r.querySelectorAll('input, select').forEach((x) => { x.value = ''; x.removeAttribute('aria-invalid'); });
      r.querySelectorAll('.err').forEach((x) => { x.textContent = ''; });
      list.append(r); renumber(); r.querySelector('select').focus();
    });
    list.addEventListener('click', (e) => {
      const rm = e.target.closest('.rm'); if (!rm || rm.disabled) return;
      const row = rm.closest('.row'); const next = row.nextElementSibling || row.previousElementSibling;
      row.remove(); renumber(); next.querySelector('select').focus();
    });
    // Product from the link (?product=bath-towels)
    const want = new URLSearchParams(location.search).get('product');
    if (want) { const sel = form.querySelector('#p-1'); if ([...sel.options].some((o) => o.value === want)) { sel.value = want; fillSizes(sel.closest('.row')); } }
    // Buyer from the link (?buyer=hotel); v2's names map onto v3's choices.
    const by = { 'customer-label': 'brand', distributor: 'importer' }[new URLSearchParams(location.search).get('buyer')] || new URLSearchParams(location.search).get('buyer');
    const radio = by && form.querySelector(`[name="buyer"][value="${CSS.escape(by)}"]`);
    if (radio) radio.checked = true;
    // Hotel questions only for hotel buyers
    const hotel = form.querySelector('[data-hotel]');
    const syncHotel = () => hotel.classList.toggle('on', form.querySelector('[name="buyer"]:checked').value === 'hotel');
    form.addEventListener('change', (e) => { if (e.target.name === 'buyer') syncHotel(); });
    syncHotel();
    // Validate, then send to Web3Forms as JSON (Phase 6). With no endpoint (no key in the build) say plainly that nothing was sent.
    const mark = (el, msg) => {
      const err = document.getElementById(el.getAttribute('aria-describedby').split(' ')[0]);
      if (msg) { el.setAttribute('aria-invalid', 'true'); if (err) err.textContent = msg; } else { el.removeAttribute('aria-invalid'); if (err) err.textContent = ''; }
      return !msg;
    };
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.textContent = ''; status.classList.remove('is-err');
      const email = form.querySelector('#email'), p1 = form.querySelector('#p-1'), q1 = form.querySelector('#q-1');
      const okP = mark(p1, p1.value ? '' : T.errProduct);
      const okQ = mark(q1, Number(q1.value) > 0 ? '' : T.errQty);
      const okE = mark(email, email.value.trim() && email.checkValidity() ? '' : T.errEmail);
      if (!(okP && okQ && okE)) {
        sum.textContent = T.errSummary; sum.hidden = false;
        form.querySelector('[aria-invalid="true"]').focus();
        return;
      }
      sum.hidden = true;
      if (!form.dataset.endpoint) { status.textContent = T.notSent; return; }
      send();
    });
    // One email to sehely@sehely.com: the buyer's address is the Reply-To (Web3Forms takes it from "email"), and the
    // subject names the company and the products. Labels stay in English for the sales team, whatever the page language.
    let busy = false;
    const val = (sel) => (form.querySelector(sel)?.value || '').trim();
    const send = async () => {
      if (busy) return;
      const btn = form.querySelector('[type="submit"]');
      const say = (msg, cls) => { status.textContent = msg; status.classList.remove('is-err', 'is-ok'); if (cls) status.classList.add(cls); };
      // The honeypot: a filled box means a bot. Show the thank-you and send nothing.
      if (form.querySelector('[name="botcheck"]').checked) { say(T.sent, 'is-ok'); return; }
      const rows = [...list.children].map((r) => ({ p: r.querySelector('[name="product"]').value, s: r.querySelector('[name="size"]').value, q: r.querySelector('[name="qty"]').value.trim() })).filter((x) => x.p || x.q);
      const items = rows.map((x, i) => `${i + 1}. ${T.productsEn[x.p] || x.p || '?'}, ${x.s === 'other' ? 'other size' : x.s.replace('سم', 'cm') || 'size not given'}, ${x.q || '?'} pcs`).join('\n');
      const products = [...new Set(rows.map((x) => T.productsEn[x.p]).filter(Boolean))].join(', ');
      const who = val('#company') || val('#name') || val('#email');
      const buyer = form.querySelector('[name="buyer"]:checked');
      const data = {
        access_key: val('[name="access_key"]'),
        subject: `Quote request: ${who}${products ? ` | ${products}` : ''}`.slice(0, 180),
        from_name: 'sehely.com quote form',
        email: val('#email'),
        'Name': val('#name'), 'Company': val('#company'), 'Buying for': buyer ? buyer.value : '',
        'Items': items,
        ...(buyer && buyer.value === 'hotel' ? { 'Properties': val('#props'), 'Rooms': val('#rooms') } : {}),
        'Delivery country': val('#country'), 'Delivery wanted by': val('#when'), 'Message': val('#msg'),
        'Page': `${location.pathname} (${document.documentElement.lang.toUpperCase()})`,
        botcheck: false,
      };
      busy = true; btn.disabled = true; say(T.sending);
      try {
        const res = await fetch(form.dataset.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || !out.success) throw new Error(out.message || res.status);
        form.reset(); [...list.children].slice(1).forEach((r) => r.remove()); renumber(); fillSizes(list.firstElementChild); syncHotel();
        say(T.sent, 'is-ok');
      } catch {
        say(T.sendErr, 'is-err');
      } finally { busy = false; btn.disabled = false; }
    };
  }

  // One red button per screen: html.p-vis while any red button in the page is on screen. The header's quote button
  // turns to an outline then (on phones too, where it sits beside Menu); with none on screen, it fills again (site.css).
  const reds = document.querySelectorAll('main .btn:not(.btn-s)');
  if (reds.length && 'IntersectionObserver' in window) {
    const seen = new Set(); const hq = document.querySelector('.hd-q');
    const vis = (el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
    root.classList.toggle('p-vis', [...reds].some(vis));
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      root.classList.toggle('p-vis', seen.size > 0);
      if (hq) requestAnimationFrame(() => hq.classList.add('is-calm')); // no fade on the first paint
    });
    reds.forEach((b) => io.observe(b));
  }

  // Motion. The same three lists as site.css: heads (blur to sharp), items (fade and rise), photos (fade, easing down
  // from a slight zoom). Blocks that enter together step --m-stag apart, in page order. With reduced motion or no
  // IntersectionObserver everything is simply shown.
  const HEAD = 'main :is(h1, h2:not(.vh)):not([data-rise] *)';
  const ITEM = 'main :is(.lede, .acts, .crumb, .band-note, .dept-figs):not([data-rise] *), [data-rise]:not(.ph)';
  const PHOTO = 'main :is(figure.ph, figure.bleed):not([data-rise] *)';
  // The page head plays its reveal in CSS from the first paint (site.css, "The page head"), so it is left out here; the
  // first blocks seen after it start where its stagger ends.
  const LEAD = ':is(.hero .wrap, .phead-grid > div) > :is(.crumb, h1, .lede, .acts), .phead-grid > figure.ph';
  const lead = [...document.querySelectorAll(LEAD)];
  const blocks = [...document.querySelectorAll(`${HEAD}, ${ITEM}, ${PHOTO}`)].filter((el) => !lead.includes(el));
  let after = lead.length ? Math.min(lead.length, 5) : 0;
  const ms = (v) => { v = String(v).trim(); return v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000; };
  const css = getComputedStyle(root);
  const DUR = ms(css.getPropertyValue('--m-dur') || '1s') || 1000;
  const STAG = ms(css.getPropertyValue('--m-stag') || '0.12s') || 120;
  const moving = !still() && 'IntersectionObserver' in window;

  // Big figures: a whole number (68, 2,000, 15,000+) or a decimal (4.6) rolls each digit into place (the default) or
  // counts up from zero (the demo's alternative); years (1956) and anything else (<7, 40 × 70) stay as they are.
  // Nothing shifts while they move, and screen readers get the final figure only.
  const NUM = /^(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?(\+?)$/;
  const countMode = root.dataset.mCount || 'roll'; // the user's pick, mo-00100000
  const counts = new Map();
  if (moving && countMode !== 'still') document.querySelectorAll('main .fig').forEach((fig) => {
    const tn = fig.firstChild; if (!tn || tn.nodeType !== 3) return;
    const raw = tn.textContent.trim(); const m = raw.match(NUM); if (!m) return;
    const val = parseFloat(raw.replace(/[,+]/g, ''));
    if (!m[2] && !m[1].includes(',') && val >= 1800 && val <= 2100) return; // a year
    const dec = m[2] ? m[2].length - 1 : 0;
    const fmt = (v) => (m[1].includes(',') ? v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) : v.toFixed(dec)) + m[3];
    const real = document.createElement('span'); real.className = 'vh'; real.textContent = raw;
    const vis = document.createElement('span'); vis.setAttribute('aria-hidden', 'true');
    let run;
    if (countMode === 'roll') {
      vis.className = 'rl';
      [...raw].forEach((ch, i) => {
        if (!/\d/.test(ch)) { const s = document.createElement('span'); s.textContent = ch; vis.append(s); return; }
        const d = document.createElement('span'); d.className = 'rd';
        const col = document.createElement('span'); col.className = 'rc'; col.style.setProperty('--to', ch); col.style.setProperty('--dd', `${i * 0.08}s`);
        for (let k = 0; k <= 9; k++) { const c = document.createElement('span'); c.textContent = k; col.append(c); }
        d.append(col); vis.append(d);
      });
      run = () => vis.classList.add('go');
    } else {
      vis.className = 'cu';
      const ghost = document.createElement('span'); ghost.className = 'cu-g'; ghost.textContent = raw;
      const live = document.createElement('span'); live.className = 'cu-n'; live.textContent = fmt(0);
      vis.append(ghost, live);
      // ease-out over ~2 s: quick at first, settling softly on the final figure
      run = () => { const span = DUR * 2; let t0; const f = (t) => { t0 ??= t; const k = Math.min(1, (t - t0) / span); const e = 1 - Math.pow(1 - k, 4); live.textContent = k < 1 ? fmt(dec ? Math.round(val * e * 10 ** dec) / 10 ** dec : Math.floor(val * e)) : raw; if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
    }
    fig.replaceChild(vis, tn); fig.insertBefore(real, vis);
    counts.set(fig, run);
  });
  const startCounts = (el, delay) => el.querySelectorAll('.fig').forEach((fig) => { const run = counts.get(fig); if (run) { counts.delete(fig); setTimeout(run, delay + DUR * 0.15); } });

  if (moving) {
    let painted = false; requestAnimationFrame(() => requestAnimationFrame(() => { painted = true; }));
    const io = new IntersectionObserver((es) => {
      const now = es.filter((e) => e.isIntersecting).map((e) => e.target)
        .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
      now.forEach((el, i) => {
        const d = Math.min(i + after, 8) * STAG;
        el.style.setProperty('--d', `${d}ms`); io.unobserve(el);
        // Wait until the page has been drawn once with the block hidden; otherwise a block already on screen at load
        // (the page title) can skip its fade when the files come from the cache.
        const go = () => { void getComputedStyle(el).opacity; el.classList.add('in'); startCounts(el, d); };
        if (painted) go(); else requestAnimationFrame(() => requestAnimationFrame(go));
      });
      after = 0;
    }, { rootMargin: '0px 0px -4% 0px' });
    blocks.forEach((el) => io.observe(el));
    // Figures outside a revealing block (none today) still count when seen.
    const rest = [...counts.keys()].filter((f) => !blocks.some((b) => b.contains(f)));
    if (rest.length) { const io2 = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { startCounts(e.target.parentElement, 0); io2.unobserve(e.target); } }), { threshold: 0.6 }); rest.forEach((f) => io2.observe(f)); }
  } else blocks.forEach((el) => el.classList.add('in'));

  // The mill story (Home). Wide screens with motion: the list pins under the header (site.css .is-pin) and the scroll
  // walks it: each step lights in turn and its photo comes in, and the red connector fills with the scroll. Phones,
  // reduced motion and no script get the still list, whose steps come in as they are reached.
  const story = document.querySelector('.story');
  if (story) {
    const sts = [...story.querySelectorAll('.st')]; const n = sts.length;
    const wide = matchMedia('(min-width: 60.01rem) and (min-height: 34rem)');
    let active = -1; let raf = 0;
    const light = (i) => {
      if (i === active) return; const prev = active; active = i;
      sts.forEach((s, k) => { s.classList.toggle('on', k === i); s.classList.toggle('done', k < i); s.classList.toggle('was', k === prev); });
    };
    const tick = () => {
      raf = 0;
      const hd = parseFloat(css.getPropertyValue('--hd-h')) || 76;
      const r = story.getBoundingClientRect(); const span = r.height - (innerHeight - hd);
      const p = Math.min(1, Math.max(0, (hd - r.top) / span));
      const q = Math.min(n - 1, p * (n - 0.4)); // the last step holds for the final stretch
      sts.forEach((s, k) => s.style.setProperty('--f', Math.min(1, Math.max(0, q - k)).toFixed(4)));
      light(Math.floor(q));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const mode = () => {
      const pin = wide.matches && !still();
      story.classList.toggle('is-pin', pin);
      if (pin) { addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); active = -1; tick(); }
      else { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); sts.forEach((s) => s.classList.remove('on', 'done', 'was')); }
    };
    wide.addEventListener('change', mode); mode();
  }

  // The export globe (Phase 4): assets/globe.28974e620b.js and its data load only when the globe nears the viewport. Without
  // script or IntersectionObserver the still globe and the visible country list stay.
  const globe = document.querySelector('[data-globe]');
  if (globe && 'IntersectionObserver' in window) {
    const base = document.currentScript?.dataset.base ?? document.querySelector('script[data-base]')?.dataset.base ?? '';
    const gio = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      gio.disconnect();
      import(new URL(`${base}assets/globe.28974e620b.js`, location.href).href).then((m) => m.mount(globe, base)).catch(() => {});
    }, { rootMargin: '600px 0px' });
    gio.observe(globe);
  }
}
