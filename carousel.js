// Homepage slideshow: edit the images in index.html; the controls adapt automatically.
(() => {
  const carousel = document.querySelector('.hero-media');
  if (!carousel) return;
  const slides = [...carousel.querySelectorAll('.carousel-image')];
  const controls = carousel.querySelector('.slideshow-controls');
  if (slides.length < 2 || !controls) return;
  const prev = controls.querySelector('.slide-previous');
  const next = controls.querySelector('.slide-next');
  const toggle = controls.querySelector('.slide-toggle');
  const counter = controls.querySelector('.slide-counter');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current = Math.max(0, slides.findIndex(slide => slide.classList.contains('is-current')));
  let playing = !reduced.matches;
  let hovering = false, focused = false, timer = null;
  controls.hidden = false;
  const update = () => {
    slides.forEach((slide, i) => { const active = i === current; slide.classList.toggle('is-current', active); slide.setAttribute('aria-hidden', String(!active)); });
    counter.textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    toggle.textContent = playing ? 'Pause' : 'Play';
    toggle.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
  };
  const restart = () => {
    clearInterval(timer); timer = null;
    if (playing && !hovering && !focused && !document.hidden) timer = setInterval(() => { current = (current + 1) % slides.length; update(); }, 6000);
  };
  const move = delta => { current = (current + delta + slides.length) % slides.length; update(); restart(); };
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  toggle.addEventListener('click', () => { playing = !playing; update(); restart(); });
  carousel.addEventListener('mouseenter', () => { hovering = true; restart(); });
  carousel.addEventListener('mouseleave', () => { hovering = false; restart(); });
  carousel.addEventListener('focusin', () => { focused = true; restart(); });
  carousel.addEventListener('focusout', event => { if (!carousel.contains(event.relatedTarget)) { focused = false; restart(); } });
  document.addEventListener('visibilitychange', restart);
  reduced.addEventListener('change', event => { if (event.matches) { playing = false; update(); restart(); } });
  update(); restart();
})();
