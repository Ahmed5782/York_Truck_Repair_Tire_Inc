// ===============================
// York Truck Repair & Tire Inc.
// Site JS (nav, sticky, slider, footer year)
// ===============================

(function () {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // ===== Mobile nav toggle
  const navToggle = $('#navToggle');
  const navMenu = $('#navMenu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
    // Close on link click (mobile)
    navMenu.addEventListener('click', (e) => {
      if (e.target.matches('a')) navMenu.classList.remove('open');
    });
  }

  // ===== Sticky header (optional polish)
  const header = $('.header');
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (!header) return;
    header.classList.toggle('is-sticky', y > 12);
    // simple hide-on-scroll-down
    if (y > lastY && y > 120) header.classList.add('is-hidden');
    else header.classList.remove('is-hidden');
    lastY = y;
  });

  // ===== Footer year
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ===== HERO slider
  const hero = $('#hero');
  if (hero) {
    const slidesWrap = $('.hero-slides', hero);
    const slides = $$('.hero-slide', slidesWrap);
    const prevBtn = $('.hero-prev', hero);
    const nextBtn = $('.hero-next', hero);
    const dotsWrap = $('.hero-dots', hero);

    if (slides.length) {
      // Build dots
      dotsWrap.innerHTML = '';
      slides.forEach((_, i) => {
        const b = document.createElement('button');
        b.className = 'hero-dot';
        b.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dotsWrap.appendChild(b);
      });
      const dots = $$('.hero-dot', dotsWrap);

      let index = 0;
      let timer = null;
      const INTERVAL = 5000;

      const show = (i) => {
        index = (i + slides.length) % slides.length;
        slides.forEach((s, n) => s.classList.toggle('active', n === index));
        dots.forEach((d, n) => d.classList.toggle('active', n === index));
      };
      const next = () => show(index + 1);
      const prev = () => show(index - 1);

      // Controls
      nextBtn && nextBtn.addEventListener('click', () => { next(); restart(); });
      prevBtn && prevBtn.addEventListener('click', () => { prev(); restart(); });
      dots.forEach((d, i) => d.addEventListener('click', () => { show(i); restart(); }));

      // Touch/drag swipe
      let startX = 0, deltaX = 0, down = false;
      slidesWrap.addEventListener('pointerdown', (e) => { down = true; startX = e.clientX; deltaX = 0; });
      window.addEventListener('pointermove', (e) => { if (down) deltaX = e.clientX - startX; });
      window.addEventListener('pointerup', () => {
        if (!down) return;
        down = false;
        if (Math.abs(deltaX) > 40) (deltaX < 0 ? next : prev)();
        restart();
      });

      const start = () => { stop(); timer = setInterval(next, INTERVAL); };
      const stop  = () => { if (timer) clearInterval(timer); timer = null; };
      const restart = () => { stop(); start(); };

      // Pause on hover + tab hidden
      hero.addEventListener('mouseenter', stop);
      hero.addEventListener('mouseleave', start);
      document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());

      // Init
      show(0);
      start();
    }
  }
})();
