// Shared page behaviour for the Step 4 demos. The pages read and work without it; this adds the phone menu,
// the solid-on-scroll header, the mill chapters, the quote builder and the slow reveal (1 s, 8 px).
{
  const root = document.documentElement;
  const cfg = window.DEMO || JSON.parse(document.getElementById('demo-config').textContent);

  // Phone menu
  const btn = document.querySelector('.menu-btn');
  const sheet = document.getElementById('sheet');
  const hd = document.querySelector('[data-hd]');
  const setMenu = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    sheet.hidden = !open;
    hd.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  if (btn && sheet) {
    btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
    sheet.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sheet.hidden) { setMenu(false); btn.focus(); } });
    matchMedia('(min-width: 75.01rem)').addEventListener('change', (m) => { if (m.matches) setMenu(false); });
  }

  // Header turns solid once the page scrolls (Flagship "over the photo")
  const onScroll = () => hd && hd.classList.toggle('is-solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Mill chapters: one photo at a time, cross-faded over 1 s
  const millImg = document.querySelector('.mill-img');
  const chaps = [...document.querySelectorAll('.chap')];
  const photoAttrs = (id) => {
    const p = cfg.photos[id]; const src = (w) => `${cfg.base}img/${id}-${w}.webp`;
    return { src: src(p.widths[0]), srcset: p.widths.map((w) => `${src(w)} ${w}w`).join(', '), alt: p.alt[cfg.lang] };
  };
  chaps.forEach((c) => c.addEventListener('click', () => {
    chaps.forEach((x) => x.setAttribute('aria-pressed', String(x === c)));
    if (!millImg) return;
    const a = photoAttrs(c.dataset.photo);
    const swap = () => { millImg.srcset = a.srcset; millImg.src = a.src; millImg.alt = a.alt; millImg.style.opacity = '1'; };
    if (root.dataset.motion === 'off' || matchMedia('(prefers-reduced-motion: reduce)').matches) return swap();
    millImg.style.opacity = '0';
    setTimeout(swap, 500);
  }));

  // Quote builder
  const form = document.querySelector('.qf');
  if (form) {
    const list = form.querySelector('.rows-q');
    const tmpl = list.firstElementChild.cloneNode(true);
    const renumber = () => {
      const rows = [...list.children];
      rows.forEach((r, i) => {
        const n = i + 1;
        r.querySelectorAll('[id]').forEach((el) => { const base = el.id.replace(/-\d+$/, ''); el.id = `${base}-${n}`; });
        r.querySelectorAll('label[for]').forEach((el) => { el.htmlFor = el.htmlFor.replace(/-\d+$/, `-${n}`); });
        const rm = r.querySelector('.rm');
        rm.setAttribute('aria-label', rm.getAttribute('aria-label').replace(/\d+$/, n));
        rm.disabled = rows.length === 1;
      });
    };
    form.querySelector('.add').addEventListener('click', () => {
      const r = tmpl.cloneNode(true);
      r.querySelectorAll('select').forEach((s) => { s.selectedIndex = 0; });
      r.querySelectorAll('input').forEach((i) => { i.value = ''; });
      list.append(r); renumber(); r.querySelector('select').focus();
    });
    list.addEventListener('click', (e) => {
      const rm = e.target.closest('.rm'); if (!rm || rm.disabled) return;
      const row = rm.closest('.row'); const next = row.nextElementSibling || row.previousElementSibling;
      row.remove(); renumber(); next && next.querySelector('select').focus();
    });
    renumber();
    const buyer = form.querySelector('#buyer'); const hotel = form.querySelector('[data-hotel]');
    const syncHotel = () => hotel.classList.toggle('on', buyer.value === 'hotel');
    buyer.addEventListener('change', syncHotel); syncHotel();
    // The form has no endpoint yet (data-endpoint is empty): say so, never pretend it was sent.
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('#email'); const status = form.querySelector('.status');
      const ok = /.+@.+\..+/.test(email.value.trim());
      email.setAttribute('aria-invalid', String(!ok));
      status.textContent = ok ? status.dataset.notSent : status.dataset.needEmail;
      if (!ok) email.focus();
    });
  }

  // Hero cross-fade (Flagship): pause on hover and focus, and a visible pause button
  const fadeBtn = document.querySelector('.fade-ctl');
  if (fadeBtn) {
    const hero = fadeBtn.closest('.hero');
    let held = false;
    const sync = () => root.classList.toggle('fade-paused', held || hero.matches(':hover, :focus-within'));
    fadeBtn.addEventListener('click', () => {
      held = !held; fadeBtn.setAttribute('aria-pressed', String(held));
      fadeBtn.textContent = held ? (cfg.lang === 'ar' ? 'تشغيل الصور' : 'Play photos') : (cfg.lang === 'ar' ? 'إيقاف الصور' : 'Pause photos');
      sync();
    });
    ['mouseenter', 'mouseleave', 'focusin', 'focusout'].forEach((ev) => hero.addEventListener(ev, () => setTimeout(sync)));
  }

  // Slow reveal, 8 px, 1 s. Hidden only under .js and motion on, so the page reads without scripts.
  const rise = document.querySelectorAll('[data-rise]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    rise.forEach((el) => io.observe(el));
  } else rise.forEach((el) => el.classList.add('in'));
}
