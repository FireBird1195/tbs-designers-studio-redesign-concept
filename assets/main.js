// TBS concept v6. No network requests, storage, cookies or analytics.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Header hairline once scrolled
  const gnav = $('.gnav');
  if (gnav) { const f = () => gnav.classList.toggle('scrolled', scrollY > 4); addEventListener('scroll', f, { passive: true }); f(); }

  // Mobile menu
  const toggle = $('.gnav-toggle');
  const menu = $('#gnav-menu');
  if (toggle && menu) {
    const set = open => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
      menu.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };
    toggle.addEventListener('click', () => set(toggle.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { set(false); toggle.focus(); } });
    matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) set(false); });
  }

  // Process scroller
  const track = $('#track');
  if (track) {
    const btns = $$('.sc-btn');
    const update = () => {
      const max = track.scrollWidth - track.clientWidth - 2;
      btns[0].disabled = track.scrollLeft <= 2;
      btns[1].disabled = track.scrollLeft >= max;
    };
    btns.forEach(b => b.addEventListener('click', () => {
      const step = track.querySelector('.step').getBoundingClientRect().width + 16;
      track.scrollBy({ left: +b.dataset.dir * step, behavior: reduce ? 'auto' : 'smooth' });
    }));
    track.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
  }

  // Testimonials
  const quotes = $$('.quote');
  const dots = $$('.dots button');
  if (quotes.length) {
    const show = i => {
      quotes.forEach((q, k) => q.classList.toggle('on', k === i));
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
    };
    dots.forEach((d, i) => d.addEventListener('click', () => show(i)));
  }

  // Tile links pre-select the project type
  $$('a[data-type]').forEach(a => a.addEventListener('click', () => {
    const sel = $('#type'); if (sel) sel.value = a.dataset.type;
  }));

  // Gallery lightbox
  const lb = $('#lightbox');
  if (lb && typeof lb.showModal === 'function') {
    const items = $$('.gallery button');
    const img = $('#lb-img'), cap = $('#lb-cap'), count = $('#lb-count');
    let i = 0, opener = null;
    const show = n => {
      i = (n + items.length) % items.length;
      const src = items[i].querySelector('img');
      img.src = src.src; img.alt = src.alt; cap.textContent = src.alt; count.textContent = `${i + 1} of ${items.length}`;
    };
    items.forEach((b, n) => b.addEventListener('click', () => { opener = b; show(n); lb.showModal(); $('#lb-close').focus(); }));
    $('#lb-close').addEventListener('click', () => lb.close());
    $('#lb-prev').addEventListener('click', () => show(i - 1));
    $('#lb-next').addEventListener('click', () => show(i + 1));
    lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); });
    lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-fig')) lb.close(); });
    lb.addEventListener('close', () => { if (opener) opener.focus(); });
    let x0 = null;
    lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); x0 = null; });
  }

  // Enquiry form (demonstration only)
  const form = $('#enquiry-form');
  if (!form) return;
  const rules = {
    name: v => v.trim().length >= 2 || 'Please enter your name.',
    contact: v => { const s = v.trim(); if (!s) return 'Please enter a phone number or email.'; return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) || /^\+?[\d\s-]{10,15}$/.test(s) || 'Enter a valid email, or a phone number with at least 10 digits.'; },
    type: v => !!v || 'Please choose what you’re planning.',
    location: v => v.trim().length >= 2 || 'Please enter the project location.',
    brief: v => v.trim().length >= 15 || 'Please add a sentence or two (at least 15 characters).'
  };
  const setErr = (el, msg) => { el.setAttribute('aria-invalid', msg ? 'true' : 'false'); $('#' + el.id + '-err').textContent = msg || ''; };
  Object.keys(rules).forEach(k => {
    const el = form.elements[k];
    el.addEventListener('blur', () => { if (el.value) { const r = rules[k](el.value); setErr(el, r === true ? '' : r); } });
    el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') { const r = rules[k](el.value); setErr(el, r === true ? '' : r); } });
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    let first = null;
    Object.keys(rules).forEach(k => { const el = form.elements[k]; const r = rules[k](el.value); setErr(el, r === true ? '' : r); if (r !== true && !first) first = el; });
    if (first) { first.focus(); return; }
    const label = form.elements.type.value.toLowerCase();
    form.reset();
    const box = $('#enquiry-confirm');
    box.querySelector('[data-type]').textContent = label;
    form.hidden = true; box.hidden = false; box.focus();
  });
  $('#enquiry-reset').addEventListener('click', () => { $('#enquiry-confirm').hidden = true; form.hidden = false; form.elements.name.focus(); });
})();
