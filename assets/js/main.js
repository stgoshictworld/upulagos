// UPU Lagos Branch gallery interactions. Image sources stay in HTML <img> tags.
(function () {
  const sliders = document.querySelectorAll('[data-slider]');
  sliders.forEach((slider) => {
    const track = slider.querySelector('.card-track');
    const slides = track ? Array.from(track.children) : Array.from(slider.querySelectorAll('.hero-slide'));
    if (!slides.length) return;
    let index = Math.max(0, slides.findIndex(s => s.classList.contains('is-active')));
    const dotsWrap = slider.querySelector('.slider-dots');
    const prev = slider.querySelector('.prev');
    const next = slider.querySelector('.next');
    let timer = null;
    if (dotsWrap) {
      dotsWrap.innerHTML = '';
      slides.forEach((_, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Go to slide ' + (i + 1)); b.addEventListener('click', () => go(i)); dotsWrap.appendChild(b); });
    }
    function update() {
      if (track) { const gap = parseFloat(getComputedStyle(track).gap) || 0; const slide = slides[0]; const width = slide.getBoundingClientRect().width + gap; track.style.transform = `translateX(${-index * width}px)`; }
      else slides.forEach((s, i) => s.classList.toggle('is-active', i === index));
      if (dotsWrap) Array.from(dotsWrap.children).forEach((d, i) => d.classList.toggle('active', i === index));
    }
    function go(i) { index = (i + slides.length) % slides.length; update(); restart(); }
    function restart() { if (timer) clearInterval(timer); const ms = Number(slider.dataset.interval || 0); if (ms > 0 && slides.length > 1) timer = setInterval(() => { index = (index + 1) % slides.length; update(); }, ms); }
    prev?.addEventListener('click', () => go(index - 1)); next?.addEventListener('click', () => go(index + 1));
    slider.addEventListener('mouseenter', () => { if (timer) clearInterval(timer) }); slider.addEventListener('mouseleave', restart);
    let startX = 0; slider.addEventListener('touchstart', e => { startX = e.changedTouches[0].screenX }, { passive: true }); slider.addEventListener('touchend', e => { const dx = e.changedTouches[0].screenX - startX; if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1)); }, { passive: true });
    update(); restart();
  });
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target) } }), { threshold: .12 }); revealEls.forEach(el => io.observe(el)); } else revealEls.forEach(el => el.classList.add('visible'));
  const topBtn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => topBtn?.classList.toggle('show', window.scrollY > 500), { passive: true });
  topBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.getElementById('year').textContent = new Date().getFullYear();
  document.querySelectorAll('#mainNav .nav-link').forEach(link => link.addEventListener('click', () => { const nav = document.getElementById('mainNav'); if (nav.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(nav).hide() }));
})();
