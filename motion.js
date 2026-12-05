// Shared interactions. All essential content remains available without JavaScript.
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const bar = document.querySelector('.reading-progress');
  const topButton = document.querySelector('.back-to-top');
  let scheduled = false;

  const updateScrollUI = () => {
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    const progress = distance > 0 ? window.scrollY / distance : 0;
    if (bar) bar.style.transform = `scaleX(${Math.max(0, Math.min(1, progress))})`;
    if (topButton) topButton.hidden = window.scrollY < 600;
    scheduled = false;
  };
  const onScroll = () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateScrollUI); }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateScrollUI();
  topButton?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' }));

  // Replay only after a target has fully left an extended viewport.
  // The buffer starts the fade before the target reaches the visible edge.
  // With reduced motion, content remains static and fully visible.
  if ('IntersectionObserver' in window) {
    const targets = document.querySelectorAll('.hero-copy, .hero-visual, .card, .feature-copy, .watch-card, .closing, .guide-hero h1, .guide-hero p, .guide-item, .takeaway');
    const replay = new IntersectionObserver(entries => entries.forEach(entry => {
      if (reduceMotion.matches) { entry.target.classList.remove('is-replaying'); return; }
      if (entry.isIntersecting) entry.target.classList.add('is-replaying');
      else entry.target.classList.remove('is-replaying');
    }), { threshold: 0, rootMargin: '80px 0px 80px 0px' });
    targets.forEach(element => replay.observe(element));
    reduceMotion.addEventListener('change', event => {
      if (event.matches) targets.forEach(element => element.classList.remove('is-replaying'));
    });
  }

  // Gently tilt a resource card toward the pointer on fine-pointer devices only.
  // Touch and keyboard interaction stay unchanged; reduced motion disables tilt.
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.card').forEach(card => {
      card.addEventListener('pointermove', event => {
        if (reduceMotion.matches) return;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--tilt-x', `${(-y * 3).toFixed(2)}deg`);
        card.style.setProperty('--tilt-y', `${(x * 3).toFixed(2)}deg`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
      });
    });
  }
})();
