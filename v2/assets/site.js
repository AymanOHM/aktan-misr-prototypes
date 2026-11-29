/* Aktan Misr site behaviour. Everything degrades: without script the menu is an open list
   and the quote form is a plain form. */
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* The mill chapter (assets/scroll.css). On wide, tall screens without reduced motion the band becomes a held stage.
     Scroll progress is eased toward its target every frame (a short glide, so a wheel notch never jolts the photo)
     and written out as custom properties. Progress s runs from -0.25 to steps - 0.75; step i is centred on s = i. */
  const chapter = document.querySelector('[data-chapter]');
  if (chapter && 'IntersectionObserver' in window) {
    const mq = matchMedia('(min-width: 60rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)');
    const steps = $$('.steps li', chapter), pics = $$('.chapter__pics > [data-photo]', chapter), rail = $$('.chapter__rail i', chapter);
    const bar = document.querySelector('.bar');
    const N = steps.length, SPAN = N - 0.5, UNIT = 70; // svh of scroll per unit of progress
    const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
    const ease = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
    let cur = null, raf = 0, last = 0, near = false;
    const target = () => {
      const r = chapter.getBoundingClientRect(), barH = bar ? bar.offsetHeight : 0, vh = innerHeight;
      const held = Math.max(1, r.height - (vh - barH));
      return { inn: clamp((vh - r.top) / (vh - barH)), s: -0.25 + clamp((barH - r.top) / held) * SPAN };
    };
    const paint = ({ inn, s }) => {
      chapter.style.setProperty('--in', inn.toFixed(4));
      steps.forEach((li, i) => {
        const d = s - i;
        li.style.setProperty('--v', (1 - ease(0.3, 0.56, Math.abs(d))).toFixed(4));
        li.style.setProperty('--d', clamp(-d * 2, -1, 1).toFixed(3));
        // each rail segment fills across its own step's stretch of scroll
        const lo = i ? i - 0.5 : -0.25, hi = i < N - 1 ? i + 0.5 : N - 0.75;
        if (rail[i]) rail[i].style.setProperty('--f', clamp((s - lo) / (hi - lo)).toFixed(4));
      });
      pics.forEach((el, i) => {
        if (i) el.style.setProperty('--w', ease(i - 0.8, i - 0.2, s).toFixed(4));
        el.style.setProperty('--k', clamp((s - i + 1) / 2.5).toFixed(4));
      });
    };
    const tick = (t) => {
      const goal = target(), dt = last ? Math.min(64, t - last) : 16; last = t;
      const a = 1 - Math.exp(-dt / 140);
      cur = cur ? { inn: cur.inn + (goal.inn - cur.inn) * a, s: cur.s + (goal.s - cur.s) * a } : goal;
      paint(cur);
      const settled = Math.abs(goal.s - cur.s) < 5e-4 && Math.abs(goal.inn - cur.inn) < 5e-4;
      // run only while gliding; a scroll near the section wakes the loop again
      raf = !settled && chapter.classList.contains('is-live') ? requestAnimationFrame(tick) : 0;
      if (!raf) last = 0;
    };
    const wake = () => { if (!raf && chapter.classList.contains('is-live')) raf = requestAnimationFrame(tick); };
    new IntersectionObserver(([e]) => { near = e.isIntersecting; wake(); }, { rootMargin: '50% 0px' }).observe(chapter);
    addEventListener('scroll', () => { if (near) wake(); }, { passive: true });
    const fit = () => { if (bar) chapter.style.setProperty('--bar-h', bar.offsetHeight + 'px'); };
    const setLive = () => {
      chapter.classList.toggle('is-live', mq.matches);
      chapter.style.setProperty('--track', SPAN * UNIT + 'svh');
      fit(); cur = null;
      if (mq.matches) {
        // scroll drives these now: drop any reveal added while the section was static
        $$('.reveal, .unveil', chapter).forEach((el) => { el.classList.remove('reveal', 'unveil', 'is-in'); el.style.removeProperty('--i'); });
        paint(target()); wake();
      }
    };
    setLive();
    mq.addEventListener('change', setLive);
    addEventListener('resize', fit, { passive: true });
  }

  /* Mobile menu */
  $$('[data-menu-toggle]').forEach((tog) => {
    const menu = document.getElementById(tog.getAttribute('aria-controls'));
    if (!menu) return;
    const set = (open) => { tog.setAttribute('aria-expanded', String(open)); menu.classList.toggle('is-open', open); };
    tog.addEventListener('click', () => set(tog.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && tog.getAttribute('aria-expanded') === 'true') { set(false); tog.focus(); }
    });
    matchMedia('(min-width: 75.01rem)').addEventListener('change', (m) => { if (m.matches) set(false); });
  });

  /* Unveil: motion is kept for the photographs that are meant to stop the reader, a lone large picture
     (split, the woven band, a manufacturing stage) or the two halves of a pair, which wipe open in reading
     direction like cloth unrolled across a table (phone.css). Everything a buyer scans, reads or compares
     (headings, text, card grids, tables, FAQ, the catalogue) is simply there: on a reference site motion
     there delays the content and turns the page into a show. A pair is one sweep, a single edge that
     crosses both photos at one eased pace, timed from the live layout (LTR and RTL). Skipped for reduced
     motion. */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const below = (el) => !el.closest('.chapter.is-live') && el.getBoundingClientRect().top > innerHeight * 0.9;
    const CARD = '.pair > *';
    const pics = $$('[data-photo], [data-slot]').filter((el) => below(el) && el.closest('.split, .bleed, .stage, .pair') && !el.closest('.chapter__pics, .hero, .families, .buyers'));
    const rowPics = pics.filter((el) => el.closest(CARD));
    const soloPics = pics.filter((el) => !rowPics.includes(el));
    const cardOf = (el) => el.closest(CARD);
    soloPics.forEach((el) => el.classList.add('unveil'));
    rowPics.forEach((el) => el.classList.add('unveil', 'unveil--row'));

    const SWEEP = 1700; // ms for the edge to cross a full row
    // The edge's path is a soft ease (pace 0.55 at the ends, 1.45 mid-row), so no card in the middle of a row
    // flashes by. at(x) inverts it: the time at which the edge reaches fraction x of the row.
    const K = 0.45, path = (t) => t - (K * Math.sin(2 * Math.PI * t)) / (2 * Math.PI);
    const at = (x) => { let lo = 0, hi = 1; for (let n = 0; n < 24; n++) { const m = (lo + hi) / 2; if (path(m) < x) lo = m; else hi = m; } return (lo + hi) / 2; };
    const done = new WeakSet();
    const sweep = (pic) => {
      const grid = cardOf(pic).parentElement, top = cardOf(pic).offsetTop;
      const row = rowPics.filter((p) => !done.has(p) && grid.contains(p) && Math.abs(cardOf(p).offsetTop - top) < 2);
      const rects = row.map((p) => p.getBoundingClientRect());
      const rtl = getComputedStyle(grid).direction === 'rtl';
      const lo = Math.min(...rects.map((r) => r.left)), w = Math.max(...rects.map((r) => r.right)) - lo || 1;
      row.forEach((p, k) => {
        let a = (rects[k].left - lo) / w, b = (rects[k].right - lo) / w;
        if (rtl) [a, b] = [1 - b, 1 - a];
        const t0 = at(a) * SWEEP, t1 = at(b) * SWEEP;
        p.style.setProperty('--wd', `${Math.round(t0)}ms`);
        p.style.setProperty('--wt', `${Math.round(t1 - t0)}ms`);
        done.add(p); io.unobserve(p); p.classList.add('is-in');
      });
    };
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      if (e.target.classList.contains('unveil--row')) { if (!done.has(e.target)) sweep(e.target); return; }
      e.target.classList.add('is-in'); io.unobserve(e.target);
    }), { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
    [...soloPics, ...rowPics].forEach((el) => io.observe(el));
  }

  /* Footer folds (phones; elsewhere the buttons are hidden and the groups are always open) */
  $$('[data-fold]').forEach((b) => b.addEventListener('click', () => b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true'))));

  /* Quote in the phone header: shown only while the hero's own button is above the screen, under the bar */
  const barQuote = document.querySelector('.bar__quote'), heroBtn = document.querySelector('.hero .btn');
  if (barQuote && heroBtn && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => barQuote.classList.toggle('is-on', !e.isIntersecting && e.boundingClientRect.top < innerHeight / 2),
      { rootMargin: '-64px 0px 0px 0px' }).observe(heroBtn);
  }

  /* Photos fade in over a quarter second as they finish loading, so none pops in. Only photos still loading
     are touched; one already decoded shows at once. Skipped for reduced motion. */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $$('img').filter((img) => !img.complete && !img.closest('.hero')).forEach((img) => {
      img.classList.add('is-loading');
      const done = () => { img.classList.remove('is-loading'); img.classList.add('is-loaded'); };
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    });
  }

  /* A row that scrolls sideways (the phone mill chapter) is reachable by keyboard only while it overflows. */
  const sideways = $$('.chapter .steps');
  const markScrollable = () => sideways.forEach((ol) => {
    if (ol.scrollWidth > ol.clientWidth + 1) { ol.tabIndex = 0; ol.setAttribute('aria-label', ol.closest('section').querySelector('h2').textContent); }
    else { ol.removeAttribute('tabindex'); ol.removeAttribute('aria-label'); }
  });
  markScrollable();
  addEventListener('resize', markScrollable, { passive: true });

  /* The phone mill chapter: a swipe carousel with a step rail. Position comes from the scroll itself, so the rail's
     thread, the photos and the words follow the finger; nothing advances on its own. The distance between cards is
     measured rather than derived from scrollWidth, and the scroll keeps its sign, so Safari's bounce past the first
     card reads as 0 and not as progress. */
  $$('.chapter').forEach((sec) => {
    const track = sec.querySelector('.steps'), nav = sec.querySelector('.chapter__nav');
    if (!track || !nav) return;
    const cards = $$('li', track), tabs = $$('[data-step]', nav), thread = nav.querySelector('.chapter__thread');
    const phone = matchMedia('(max-width: 40rem)'), still = matchMedia('(prefers-reduced-motion: reduce)');
    const last = cards.length - 1, clamp = (x, a, b) => Math.min(b, Math.max(a, x));
    let dir = 1, pitch = 1, marks = [], raf = 0;
    const progress = () => clamp((dir * track.scrollLeft) / pitch, 0, last);
    const paint = () => {
      raf = 0;
      if (!phone.matches || !marks.length) return;
      const p = progress(), now = Math.round(p), at = still.matches ? now : p;
      const i = Math.min(Math.floor(at), last - 1), f = at - i, mix = (k) => marks[i][k] + (marks[i + 1][k] - marks[i][k]) * f;
      thread.style.setProperty('--tx', `${mix('x').toFixed(2)}px`);
      thread.style.setProperty('--tw', mix('w').toFixed(2));
      tabs.forEach((b, n) => { if (n === now) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
      cards.forEach((li, n) => {
        const d = clamp(n - p, -1, 1), t = clamp((0.65 - Math.abs(d)) / 0.5, 0, 1); // words half in at 60% on screen
        li.style.setProperty('--cd', (d * dir).toFixed(4));
        li.style.setProperty('--cv', (t * t * (3 - 2 * t)).toFixed(4));
      });
    };
    const measure = () => {
      if (!phone.matches) return;
      dir = getComputedStyle(track).direction === 'rtl' ? -1 : 1;
      pitch = Math.abs(cards[1].offsetLeft - cards[0].offsetLeft) || 1;
      marks = tabs.map((b) => ({ x: b.offsetLeft, w: b.offsetWidth }));
      paint();
    };
    const go = (n) => track.scrollTo({ left: dir * clamp(n, 0, last) * pitch, behavior: still.matches ? 'auto' : 'smooth' });
    track.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(paint); }, { passive: true });
    tabs.forEach((b, n) => b.addEventListener('click', () => go(n)));
    track.addEventListener('keydown', (e) => {
      if (!phone.matches || e.target !== track || e.altKey || e.ctrlKey || e.metaKey || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
      e.preventDefault();
      go(Math.round(progress()) + (e.key === 'ArrowRight' ? dir : -dir));
    });
    measure();
    if (document.fonts) document.fonts.ready.then(measure);
    addEventListener('resize', measure, { passive: true });
    still.addEventListener('change', paint);
    // Fetch all four photos a screen early. Eager in the HTML would also download them on desktop, where they are hidden.
    if ('IntersectionObserver' in window) {
      const pre = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting || !phone.matches) return;
        $$('img', track).forEach((img) => { img.loading = 'eager'; });
        pre.disconnect();
      }, { rootMargin: '100% 0px' });
      pre.observe(sec);
    }
  });

  /* Photo-led swatch: each key photo's colour card slides out from behind it once, as it comes into view.
     Values are "hue chroma lightness" from the build (the dominant cloth colour, or a manual override). */
  $$('[data-tint]').forEach((el) => {
    const [h, c, l] = el.dataset.tint.split(' ').map(Number);
    el.style.setProperty('--bh', h); el.style.setProperty('--bc', c); el.style.setProperty('--bl', l);
  });
  // family cards show their swatch on hover only (styles.css), so they stay out of the on-scroll slide
  const hosts = $$('[data-tint]').filter((el) => !el.closest('.families'));
  if (hosts.length && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const tio = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-tinted'); tio.unobserve(e.target); }
    }), { rootMargin: '0px 0px -18% 0px', threshold: 0.35 });
    hosts.forEach((el) => tio.observe(el));
  } else hosts.forEach((el) => el.classList.add('is-tinted'));

  /* Quote form: prefill, live specification sheet, validation */
  const form = document.querySelector('form[data-quote]');
  if (!form) return;
  const sheet = document.querySelector('[data-sheet]');
  const status = form.querySelector('.form-status');
  const msg = form.dataset;

  const params = new URLSearchParams(location.search);
  ['buyer', 'product'].forEach((k) => {
    const v = params.get(k);
    if (!v) return;
    const input = form.querySelector(`input[name="${k}"][value="${CSS.escape(v)}"]`);
    if (input) input.checked = true;
  });

  const labelFor = (input) => { const l = form.querySelector(`label[for="${input.id}"]`); return l ? l.textContent.trim() : input.value; };
  const update = () => {
    if (!sheet) return;
    $$('dd[data-for]', sheet).forEach((dd) => {
      const name = dd.dataset.for;
      const checked = $$(`input[name="${name}"]:checked`, form);
      let text = '';
      if (checked.length) text = checked.map(labelFor).join(', ');
      else {
        const el = form.elements[name];
        if (el && el.tagName === 'SELECT') text = el.value ? el.options[el.selectedIndex].text : '';
        else if (el && 'value' in el) text = el.value.trim();
      }
      if (dd.textContent !== text) {
        dd.textContent = text;
        dd.classList.toggle('changed', false);
        void dd.offsetWidth; // restart the flash
        dd.classList.toggle('changed', Boolean(text));
      }
    });
  };
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  update();

  const setError = (target, errEl, text) => {
    if (target) target.setAttribute('aria-invalid', text ? 'true' : 'false');
    if (errEl) errEl.textContent = text || '';
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let first = null;
    // required chip groups
    $$('fieldset[data-required]', form).forEach((fs) => {
      const ok = $$('input:checked', fs).length > 0;
      setError(fs, fs.querySelector('.error'), ok ? '' : msg.msgRequired);
      if (!ok && !first) first = fs.querySelector('input');
    });
    // required fields, in document order
    $$('input[required], select[required], textarea[required]', form).forEach((el) => {
      let text = '';
      if (el.type === 'checkbox') text = el.checked ? '' : msg.msgRequired;
      else if (!el.value.trim()) text = msg.msgRequired;
      else if (el.type === 'email' && !el.validity.valid) text = msg.msgEmail;
      const err = document.getElementById(el.getAttribute('aria-describedby'));
      setError(el, err, text);
      if (text && !first) first = el;
    });
    if (first) {
      status.textContent = msg.msgFix;
      first.focus();
      return;
    }
    status.textContent = msg.msgNotsent;
  });
})();
