// The Aktan Misr site, browser side. Every page reads and works without this file; it adds the phone menu, the contact
// button, the folding rows, the motion and the quote form. site.css hides moving parts only while html.js is there, and
// shows everything after four seconds if html.go never comes. Nothing here bounces, and reduced motion is respected.
{
  const root = document.documentElement;
  const $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phone = matchMedia('(max-width: 760px)');
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const late = performance.now() > 3500; // the stylesheet has already shown the page: leave it be

  // ---------- The screen's height, once ----------
  // Read when the page opens and again only when its width changes (the phone is turned), never as the address bar slides.
  const probe = document.createElement('i'); probe.style.cssText = 'position:fixed;top:0;visibility:hidden;pointer-events:none';
  let wide = 0;
  const measure = () => {
    if (innerWidth === wide) return; wide = innerWidth;
    if (!phone.matches) { root.style.removeProperty('--scr-s'); root.style.removeProperty('--scr-l'); return; }
    document.body.append(probe);
    const px = (h) => { probe.style.height = h; return probe.offsetHeight || innerHeight; };
    const s = px('100svh'), l = px('100lvh'); probe.remove();
    root.style.setProperty('--scr-s', `${s}px`); root.style.setProperty('--scr-l', `${l > s ? l : s + 84}px`); // room for a bar the browser does not report
  };
  measure(); addEventListener('resize', measure);

  // ---------- Phone menu ----------
  const burger = $('.burger'), menu = $('#menu');
  const setMenu = (on, back) => {
    root.classList.toggle('open-menu', on); burger.setAttribute('aria-expanded', on); menu.inert = !on;
    $('#main').inert = on; $('.ft').inert = on; $('.fab').classList.toggle('away', on);
    if (on) $('a', menu).focus({ preventScroll: true }); else if (back) burger.focus();
  };
  burger.addEventListener('click', () => setMenu(menu.inert, true));
  menu.addEventListener('click', (e) => { if (e.target.closest('a[href*="#"]')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!menu.inert) setMenu(false, true); else if (fab.classList.contains('on')) setFab(false, true);
  });
  // Keep the keyboard inside: menu and its button take turns.
  menu.addEventListener('keydown', (e) => {
    const l = $$('a', menu); if (e.key === 'Tab' && !e.shiftKey && document.activeElement === l.at(-1)) { e.preventDefault(); burger.focus(); }
  });
  matchMedia('(min-width: 901px)').addEventListener('change', (e) => { if (e.matches && !menu.inert) setMenu(false); });

  // ---------- Contact button ----------
  const fab = $('.fab'), fabIn = $('#fab'), fabB = $('.fab-b');
  const setFab = (on, back) => { fab.classList.toggle('on', on); fabB.setAttribute('aria-expanded', on); fabIn.inert = !on; if (back) fabB.focus(); };
  fabB.addEventListener('click', (e) => { setFab(fabIn.inert); if (!fabIn.inert && e.detail === 0) $('a', fabIn).focus(); }); // opened from the keyboard: go to the links, which come before the button
  fabIn.addEventListener('click', (e) => { if (e.target.closest('a')) setFab(false); });
  document.addEventListener('pointerdown', (e) => { if (!fabIn.inert && !fab.contains(e.target)) setFab(false); });

  // ---------- Folding rows: one open at a time ----------
  $$('[data-folds]').forEach((box) => box.addEventListener('click', (e) => {
    const b = e.target.closest('.hq'); if (!b) return;
    const row = b.closest('.qr'), on = !row.classList.contains('on');
    $$('.qr', box).forEach((r) => { const k = r === row && on; r.classList.toggle('on', k); $('.hq', r).setAttribute('aria-expanded', k); });
  }));
  $$('[data-more]').forEach((b) => {
    const box = document.getElementById(b.getAttribute('aria-controls')), was = b.textContent;
    b.addEventListener('click', () => { const on = box.classList.toggle('on'); b.setAttribute('aria-expanded', on); b.textContent = on ? b.dataset.more : was; });
  });

  // ---------- Things run only while they are on screen ----------
  const during = (el, start, stop) => {
    let on = false, seen = false;
    const set = () => { const want = seen && !document.hidden; if (want !== on) { on = want; (on ? start : stop)(); } };
    new IntersectionObserver((es) => { seen = es.at(-1).isIntersecting; set(); }, { threshold: 0.15 }).observe(el);
    document.addEventListener('visibilitychange', set);
  };
  const every = (el, ms, f) => { let t; during(el, () => { t = setInterval(f, ms); }, () => clearInterval(t)); };

  // Brands: a button stops the moving line.
  const pause = $('[data-pause]');
  if (pause) pause.addEventListener('click', () => pause.setAttribute('aria-pressed', $('.brands').classList.toggle('stop')));

  // Certificates on a phone: the five light in turn, with the name of each under them.
  const marks = $('[data-marks]');
  if (marks) {
    const li = $$('li', marks), name = $('.rib .nm'); let k = 0;
    const show = () => {
      li.forEach((x, i) => x.classList.toggle('on', i === k)); name.textContent = $('span:not(.d)', li[k]).textContent;
      name.classList.remove('go'); void name.offsetWidth; name.classList.add('go');
    };
    show(); if (!still) every(marks, 2200, () => { if (phone.matches) { k = (k + 1) % li.length; show(); } });
    li.forEach((x, i) => x.addEventListener('click', () => { k = i; show(); }));
  }

  // Customer label: the product in the heading and its photo change together.
  const lab = $('[data-words]');
  if (lab && !still) {
    const w = $$('.wr > span', lab), p = $$('.pz7 .im > .ph', lab); let k = 0;
    every(lab, 3800, () => {
      k = (k + 1) % w.length;
      const next = $('img', p[k]); next.loading = 'eager';
      next.decode().catch(() => {}).then(() => [w, p].forEach((l) => l.forEach((x, i) => x.classList.toggle('on', i === k))));
    });
  }

  // ---------- Numbers roll up; the true number stays in the page for screen readers and comes back as text ----------
  const roll = (box) => {
    const v = $('.v', box); if (!v || still || v.dataset.done) return; v.dataset.done = 1;
    const text = v.textContent; let i = 0;
    const cols = [...text].map((ch) => (/\d/.test(ch) ? `<span class="dg" style="--w:${i++ * 130}ms"><span data-to="${ch}">${[...'0123456789'].map((d) => `<b>${d}</b>`).join('')}</span></span>` : ch)).join('');
    v.innerHTML = `<span class="vh">${text}</span><span aria-hidden="true">${cols}</span>`;
    void v.offsetWidth;
    $$('[data-to]', v).forEach((s) => { s.style.transform = `translateY(${-1.3 * s.dataset.to}em)`; });
    setTimeout(() => { v.textContent = text; }, 1750 + i * 130);
  };

  // ---------- Arrivals ----------
  const items = $$('.r, [data-once], [data-draw], .dw, .lk:not(.btn)');
  const ready = (el) => {
    const im = el.matches('.ph') && $('img', el); if (!im || im.complete) return Promise.resolve();
    return Promise.race([im.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1500))]);
  };
  const arrive = (el) => ready(el).then(() => requestAnimationFrame(() => { el.classList.add('in'); if (el.matches('[data-roll]')) roll(el); }));
  if (still || late || !('IntersectionObserver' in window)) items.forEach((el) => el.classList.add('in'));
  else {
    const io = new IntersectionObserver((es) => {
      let i = 0;
      es.filter((e) => e.isIntersecting || e.boundingClientRect.bottom < 0)
        .sort((a, b) => (a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
        .forEach(({ target: el, isIntersecting }) => {
          io.unobserve(el);
          if (el.matches('.r') && !el.style.getPropertyValue('--i')) { el.style.setProperty('--i', isIntersecting ? Math.min(i, 5) : 0); i++; }
          arrive(el);
        });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
    items.forEach((el) => io.observe(el));
    // The foot of a page may never rise past the margin: at the very end, show what is left.
    addEventListener('scroll', () => { if (innerHeight + scrollY > root.scrollHeight - 80) items.forEach((el) => { if (!el.classList.contains('in')) arrive(el); }); }, { passive: true });
  }
  root.classList.add('go');
  // Pulling past the end of the page on a phone shows the colour behind it: burgundy under the footer, not paper.
  if ('IntersectionObserver' in window) new IntersectionObserver((es) => root.classList.toggle('foot', es.at(-1).isIntersecting)).observe($('.ft'));

  // ---------- Work tied to the scroll ----------
  // A phone's address bar slides away while you scroll and changes the height of the screen. Nothing here may depend on that
  // height, or the picture jumps: each job measures its own pinned block instead. Values then follow the finger gently.
  const jobs = [], ease = (set) => { let v = null; return (to) => { v = v === null || Math.abs(to - v) < 0.0006 ? to : v + (to - v) * pull; set(v); return v !== to; }; };
  let pull = 1;
  // Mill cards: each one shrinks a little as the next slides over it.
  const stack = $('[data-stack]');
  if (stack && !still) {
    const li = $$(':scope > li', stack), card = li.map((x) => $('.kc', x));
    const set = card.map((k) => ease((v) => k.style.setProperty('--c', v.toFixed(4))));
    jobs.push(() => {
      const top = li.map((x) => x.getBoundingClientRect().top), h = li[0].offsetHeight;
      return li.slice(1).map((_, i) => set[i](clamp((top[i] + h - top[i + 1]) / h))).some(Boolean);
    });
  }
  // The years: a line of dots, one a year; the year counts between the labels, and the last dot opens into today's photo.
  const years = $('[data-years]');
  if (years && still) years.classList.add('flat');
  if (years && !still) {
    const tk = $('.tk', years), dots = $$('.ds i', years), yl = $$('.yl', years), yn = $('.yn', years), fin = $('.fin', years), pin = $('.pin', years);
    const go = ease((f) => {
      const seg = (a, b, x, y) => x + (y - x) * clamp((f - a) / (b - a));
      const n = f < 0.32 ? seg(0, 0.32, 0, 42) : f < 0.6 ? seg(0.32, 0.6, 42, 52) : seg(0.6, 0.8, 52, 70);
      tk.style.setProperty('--x', (n / 70).toFixed(4));
      dots.forEach((d, i) => d.classList.toggle('on', i <= n + 0.01));
      yl.forEach((y) => { const at = +y.dataset.at; y.classList.toggle('on', n >= at && (at > 0 || n < 14)); });
      yn.textContent = 1956 + Math.round(n); yn.classList.toggle('on', f < 0.8 && ((n > 4 && n < 42) || n > 55));
      const p = clamp((f - 0.81) / 0.13); fin.style.setProperty('--p', p.toFixed(4)); years.classList.toggle('end', p > 0.85);
    });
    jobs.push(() => { const r = years.getBoundingClientRect(); return go(clamp((68 - r.top) / (r.height - pin.offsetHeight))); });
  }
  // The catalogue: a pile of photos dealt out by the scroll, or by itself on a phone. Press one to see it larger.
  const deal = $('[data-deal]');
  if (deal) {
    const grid = $('.gr9', deal), li = $$('li', grid), cards = $$('.cd9', grid);
    const place = () => { const g = grid.getBoundingClientRect(); li.forEach((x, i) => { cards[i].style.setProperty('--dx', `${g.width / 2 - x.offsetLeft - x.offsetWidth / 2 + grid.offsetLeft}px`); cards[i].style.setProperty('--dy', `${g.height / 2 - x.offsetTop - x.offsetHeight / 2 + grid.offsetTop}px`); }); };
    const q = (i, v) => cards[i].style.setProperty('--q', v);
    if (!still) {
      place(); addEventListener('resize', place);
      if (phone.matches) {
        cards.forEach((_, i) => q(i, 0)); void grid.offsetWidth; grid.classList.add('ok');
        new IntersectionObserver((es, io) => { if (!es[0].isIntersecting) return; io.disconnect(); cards.forEach((_, i) => setTimeout(() => q(i, 1), 500 + i * 170)); }, { threshold: 0.3 }).observe(grid);
      } else { const pin = $('.pin', deal), go = ease((f) => {
        cards.forEach((_, i) => { const t = clamp((f - i * 0.07) / 0.32); q(i, (1 - (1 - t) ** 3).toFixed(4)); });
        grid.classList.toggle('ok', f > 0.83);
      }); jobs.push(() => { const r = deal.getBoundingClientRect(); return go(clamp((68 - r.top) / (r.height - pin.offsetHeight))); });
        // The Tab key can reach a photo still in the pile: deal them all, so the one in focus can be seen and opened.
        grid.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible') && !grid.classList.contains('ok')) scrollTo({ top: deal.offsetTop + deal.offsetHeight - pin.offsetHeight - 68, behavior: 'smooth' }); }); }
    } else grid.classList.add('ok');
    const shut = () => { grid.classList.remove('has'); li.forEach((x) => x.classList.remove('big')); };
    grid.addEventListener('click', (e) => {
      const x = e.target.closest('li'); if (!x || !grid.classList.contains('ok')) return;
      const was = x.classList.contains('big'); shut(); if (was) return;
      const g = grid.getBoundingClientRect(), w = x.offsetWidth, h = x.offsetHeight, s = Math.min(g.width / w, (innerHeight - 110) / h, 2.1);
      const cx = x.getBoundingClientRect().left + w / 2, cy = x.getBoundingClientRect().top + h / 2;
      const mid = clamp(g.top + g.height / 2, 78 + (h * s) / 2, Math.max(78 + (h * s) / 2, innerHeight - (h * s) / 2 - 12));
      x.style.setProperty('--bx', `${g.left + g.width / 2 - cx}px`); x.style.setProperty('--by', `${mid - cy}px`); x.style.setProperty('--bs', s.toFixed(2));
      grid.classList.add('has'); x.classList.add('big');
    });
    document.addEventListener('click', (e) => { if (!grid.contains(e.target)) shut(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(); });
  }
  if (jobs.length) {
    let due = 0, was = 0;
    const run = (now) => { due = 0; pull = 1 - Math.exp(-Math.min(50, now - was || 16) / 70); was = now; if (jobs.map((j) => j()).some(Boolean)) ask(); };
    const ask = () => { if (!due) { if (performance.now() - was > 60) was = performance.now() - 16; due = requestAnimationFrame(run); } };
    addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); pull = 1; ask();
  }

  // ---------- On paper: everything is there, the years as a list. site.css does the rest ----------
  addEventListener('beforeprint', () => { items.forEach((el) => el.classList.add('in')); if (years) years.classList.add('flat'); });
  addEventListener('afterprint', () => { if (years && !still) years.classList.remove('flat'); });

  // ---------- Products: the choice moves the cards to their new places ----------
  const filter = $('[data-filter]');
  if (filter) {
    const li = $$('.pl > li');
    filter.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', filter).forEach((x) => x.setAttribute('aria-pressed', x === b));
      const from = new Map(li.map((x) => [x, x.hidden ? null : x.getBoundingClientRect()]));
      li.forEach((x) => { x.hidden = !!b.dataset.k && !x.dataset.c.split(' ').includes(b.dataset.k); if (!x.hidden) $$('.r', x).forEach((r) => r.classList.add('in')); });
      if (still) return;
      li.filter((x) => !x.hidden).forEach((x) => {
        const a = from.get(x), z = x.getBoundingClientRect(), o = { duration: 600, easing: 'cubic-bezier(.22,.61,.36,1)' };
        if (a) x.animate([{ transform: `translate(${a.left - z.left}px,${a.top - z.top}px)` }, { transform: 'none' }], o);
        else x.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], o);
      });
    });
  }

  // ---------- The globe loads when it is near ----------
  const globe = $('[data-globe]'), base = $('script[data-base]').dataset.base;
  if (globe && 'IntersectionObserver' in window) {
    const gio = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      gio.disconnect();
      import(new URL(`${base}assets/globe.b390ba0d38.js`, location.href).href).then((m) => m.mount(globe, base)).catch(() => {});
    }, { rootMargin: '600px 0px' });
    gio.observe(globe);
  }

  // ---------- The quote form ----------
  const form = $('.qf');
  if (form) {
    const T = JSON.parse($('#quote-copy').textContent);
    const list = $('.rows-q', form), tmpl = list.firstElementChild.cloneNode(true), sum = $('#q-sum'), status = $('#q-status');
    const key = (s) => s.replace(/[^\dx×]/g, '').replace('×', 'x');
    const renumber = () => [...list.children].forEach((r, i, all) => {
      const n = i + 1;
      $$('[id]', r).forEach((el) => { el.id = el.id.replace(/-\d+/, `-${n}`); });
      $$('label', r).forEach((el) => { el.htmlFor = el.htmlFor.replace(/-\d+/, `-${n}`); });
      $$('[aria-describedby]', r).forEach((el) => { el.setAttribute('aria-describedby', el.getAttribute('aria-describedby').replace(/-\d+/g, `-${n}`)); });
      const rm = $('.rm', r); rm.setAttribute('aria-label', `${T.remove} ${n}`); rm.disabled = all.length === 1;
    });
    const least = (row) => {
      const c = T.cat[$('[name="product"]', row).value] || {}, s = $('[name="size"]', row).value;
      const m = c.min || (c.sizes || []).find(([x]) => x === s)?.[1];
      $('.min', row).textContent = m ? T.min.replace('{n}', m.toLocaleString('en-US')) : '';
    };
    const fill = (row, want) => {
      const c = T.cat[$('[name="product"]', row).value] || {}, s = $('[name="size"]', row);
      s.replaceChildren(new Option(T.choose, ''), ...(c.all || (c.sizes || []).map(([x]) => x)).map((x) => new Option(x, x)), new Option(T.otherSize, 'other'));
      if (want) { const o = [...s.options].find((x) => key(x.value) === key(want)); if (o) s.value = o.value; }
      least(row);
    };
    list.addEventListener('change', (e) => { const row = e.target.closest('.row'); if (e.target.name === 'product') fill(row); else if (e.target.name === 'size') least(row); });
    $('.add', form).addEventListener('click', () => { const r = tmpl.cloneNode(true); list.append(r); renumber(); fill(r); $('select', r).focus(); });
    list.addEventListener('click', (e) => {
      const rm = e.target.closest('.rm'); if (!rm || rm.disabled) return;
      const row = rm.closest('.row'), next = row.nextElementSibling || row.previousElementSibling;
      row.remove(); renumber(); $('select', next).focus();
    });
    // Product and size from the link: ?product=bath-towels&size=70x140
    const ask = new URLSearchParams(location.search), sel = $('#p-1');
    if ([...sel.options].some((o) => o.value && o.value === ask.get('product'))) sel.value = ask.get('product');
    fill(list.firstElementChild, ask.get('size'));

    // Two steps on a phone; on a computer both blocks are on the page.
    const steps = $$('.bl8', form), tabs = $$('.sp5 button', form);
    const step = (k, focus) => {
      steps.forEach((s, i) => s.classList.toggle('on', i === k)); tabs.forEach((b, i) => b.setAttribute('aria-pressed', i === k));
      $('.sp5', form).classList.toggle('two', k === 1);
      if (focus) { form.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' }); $('input, select', steps[k]).focus({ preventScroll: true }); }
    };
    $$('[data-step]', form).forEach((b) => b.addEventListener('click', () => step(+b.dataset.step, b.matches('.next'))));

    // Check, then send to Web3Forms as JSON. With no key in the build, say plainly that nothing was sent.
    const mark = (el, msg) => { const err = document.getElementById(el.getAttribute('aria-describedby').split(' ')[0]); if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid'); err.textContent = msg; return !msg; };
    const count = (el) => Number(el.value.replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 1632).replace(/[^\d]/g, ''));
    form.addEventListener('submit', (e) => {
      e.preventDefault(); status.textContent = ''; status.classList.remove('is-err');
      const mail = $('#email'), p = $('#p-1'), q = $('#q-1');
      const okP = mark(p, p.value ? '' : T.errProduct), okQ = mark(q, count(q) > 0 ? '' : T.errQty), okE = mark(mail, mail.value.trim() && mail.checkValidity() ? '' : T.errEmail);
      sum.hidden = okP && okQ && okE;
      if (!sum.hidden) { sum.textContent = T.errSummary; const bad = $('[aria-invalid="true"]', form); step(steps.findIndex((s) => s.contains(bad))); bad.focus(); return; }
      if (!form.dataset.endpoint) { status.textContent = T.notSent; return; }
      send();
    });
    // One email to the export desk: the buyer's address is the Reply-To, and the subject names the company and the
    // products. Labels stay in English for the sales team, whatever the page language.
    let busy = false; const val = (s) => ($(s, form)?.value || '').trim();
    const send = async () => {
      if (busy) return;
      const btn = $('[type="submit"]', form), say = (msg, bad) => { status.textContent = msg; status.classList.toggle('is-err', !!bad); };
      if ($('[name="botcheck"]', form).checked) { say(T.sent); return; } // a filled honeypot is a bot: send nothing
      const rows = [...list.children].map((r) => ({ p: $('[name="product"]', r).value, s: $('[name="size"]', r).value, q: $('[name="qty"]', r).value.trim() })).filter((x) => x.p || x.q);
      const Items = rows.map((x, i) => `${i + 1}. ${T.productsEn[x.p] || '?'}, ${x.s === 'other' ? 'another size' : x.s || 'size not given'}${/\d/.test(x.s) ? ' cm' : ''}, ${x.q || '?'} pcs`).join('\n');
      const products = [...new Set(rows.map((x) => T.productsEn[x.p]).filter(Boolean))].join(', ');
      const data = {
        access_key: val('[name="access_key"]'), subject: `Quote request: ${val('#company') || val('#name') || val('#email')}${products ? ` | ${products}` : ''}`.slice(0, 180), from_name: 'sehely.com quote form',
        email: val('#email'), Name: val('#name'), Company: val('#company'), Items, 'Delivery country': val('#country'), Message: val('#msg'), Page: `${location.pathname} (${root.lang.toUpperCase()})`, botcheck: false,
      };
      busy = true; btn.disabled = true; say(T.sending);
      try {
        const res = await fetch(form.dataset.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        const out = await res.json().catch(() => ({})); if (!res.ok || !out.success) throw new Error(out.message || res.status);
        form.reset(); [...list.children].slice(1).forEach((r) => r.remove()); renumber(); fill(list.firstElementChild); say(T.sent);
      } catch { say(T.sendErr, true); } finally { busy = false; btn.disabled = false; }
    };
  }
}
