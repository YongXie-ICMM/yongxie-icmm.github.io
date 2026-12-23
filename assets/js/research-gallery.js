(() => {
  const gallery = document.querySelector('.research-gallery');
  if (!gallery) return;
  const track = gallery.querySelector('.research-slides');
  const slides = Array.from(track.querySelectorAll('.research-slide'));
  if (slides.length < 2) return;
  const controls = gallery.querySelector('.research-controls');
  const toggle = controls.querySelector('.research-toggle');
  const count = controls.querySelector('.research-count');
  const zoom = controls.querySelector('.research-zoom');
  const viewer = gallery.querySelector('.research-viewer');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let playing = !motion.matches;
  let visible = true;
  let hovering = false;
  let timer;

  function schedule() {
    clearTimeout(timer);
    toggle.classList.toggle('is-paused', !playing);
    toggle.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
    track.setAttribute('aria-live', playing ? 'off' : 'polite');
    if (playing && !viewer.open && visible && !hovering && !document.hidden) {
      timer = setTimeout(() => show(1), 6500);
    }
  }

  function show(step, manual = false) {
    if (manual) playing = false;
    const moveFocus = track.contains(document.activeElement);
    index = (index + step + slides.length) % slides.length;
    const next = slides[index];
    if (moveFocus) document.activeElement.blur();
    slides.forEach(slide => {
      slide.setAttribute('aria-hidden', String(slide !== next));
      slide.tabIndex = slide === next ? 0 : -1;
    });
    count.textContent = (index + 1) + ' / ' + slides.length;
    if (viewer.open) showFigure();
    if (moveFocus) next.focus({preventScroll: true});
    schedule();
  }

  function showFigure() {
    const figure = slides[index].querySelector('img').cloneNode();
    figure.loading = 'eager';
    viewer.querySelector('.viewer-art').replaceChildren(figure);
  }

  if (typeof viewer.showModal === 'function') {
    zoom.hidden = false;
    zoom.addEventListener('click', () => {
      showFigure();
      viewer.showModal();
      schedule();
    });
    viewer.addEventListener('click', () => viewer.close());
    viewer.addEventListener('close', schedule);
  }

  controls.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => show(Number(button.dataset.step), true));
  });
  toggle.addEventListener('click', () => {
    playing = !playing;
    schedule();
  });
  gallery.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(event.key === 'ArrowRight' ? 1 : -1, true);
    }
  });
  track.addEventListener('focusin', () => { playing = false; schedule(); });
  track.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') { hovering = true; schedule(); }
  });
  track.addEventListener('pointerleave', () => { hovering = false; schedule(); });

  let start;
  track.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
    clearTimeout(timer);
  }, {passive: true});
  track.addEventListener('touchcancel', () => { start = null; schedule(); });
  track.addEventListener('touchend', event => {
    if (start) {
      const dx = event.changedTouches[0].clientX - start.clientX;
      const dy = event.changedTouches[0].clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
        event.preventDefault();
        show(dx < 0 ? 1 : -1, true);
        return;
      }
    }
    schedule();
  }, {passive: false});

  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', () => {
    if (motion.matches) { playing = false; schedule(); }
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .25;
      schedule();
    }, {threshold: .25}).observe(gallery);
  }
  controls.hidden = false;
  show(0);
})();
