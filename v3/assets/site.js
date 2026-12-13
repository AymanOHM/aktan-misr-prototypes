// v3 page behaviour. Every page reads and works without it; this adds the phone menu, the midnight header on scroll,
// the mill chapters (one photo at a time, cross-faded over 1 s), the quote builder and the one slow reveal (1 s, 8 px).
{
  const root = document.documentElement;
  const me = document.currentScript || document.querySelector('script[data-base]');
  const base = me ? me.dataset.base : '';
  const phEl = document.getElementById('v3-photos');
  const PH = phEl ? JSON.parse(phEl.textContent) : {};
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

  // Mill chapters
  const millImg = document.querySelector('.mill-img');
  const chaps = [...document.querySelectorAll('.chap')];
  const attrs = (id) => { const p = PH[id]; const src = (w) => `${base}assets/img/${id}-${w}.webp`; return { src: src(p.widths[0]), srcset: p.widths.map((w) => `${src(w)} ${w}w`).join(', '), alt: p.alt }; };
  chaps.forEach((c) => c.addEventListener('click', () => {
    if (c.getAttribute('aria-pressed') === 'true') return;
    chaps.forEach((x) => x.setAttribute('aria-pressed', String(x === c)));
    if (!millImg) return;
    const a = attrs(c.dataset.photo);
    const swap = () => { millImg.srcset = a.srcset; millImg.src = a.src; millImg.alt = a.alt; millImg.style.opacity = '1'; };
    if (still()) return swap();
    millImg.style.opacity = '0';
    setTimeout(swap, 500);
  }));

  // Quote builder
  const form = document.querySelector('.qf');
  if (form) {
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
    // The file picker: show the chosen file's name in the page's language.
    const fileIn = form.querySelector('.file input'); const fileName = form.querySelector('.file-name');
    if (fileIn && fileName) fileIn.addEventListener('change', () => { fileName.textContent = fileIn.files[0] ? fileIn.files[0].name : fileName.dataset.none; });
    // Buyer from the link (?buyer=hotel); v2's names map onto v3's choices.
    const by = { 'customer-label': 'brand', distributor: 'importer' }[new URLSearchParams(location.search).get('buyer')] || new URLSearchParams(location.search).get('buyer');
    const radio = by && form.querySelector(`[name="buyer"][value="${CSS.escape(by)}"]`);
    if (radio) radio.checked = true;
    // Hotel questions only for hotel buyers
    const hotel = form.querySelector('[data-hotel]');
    const syncHotel = () => hotel.classList.toggle('on', form.querySelector('[name="buyer"]:checked').value === 'hotel');
    form.addEventListener('change', (e) => { if (e.target.name === 'buyer') syncHotel(); });
    syncHotel();
    // Validate, then say plainly that nothing was sent (no endpoint yet).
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
    });
  }

  // The one reveal: opacity and an 8 px rise over 1 s, once, as each block enters.
  const rise = document.querySelectorAll('[data-rise]');
  if (!still() && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    rise.forEach((el) => io.observe(el));
  } else rise.forEach((el) => el.classList.add('in'));
}
