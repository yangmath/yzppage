(() => {
  document.querySelectorAll('[data-academic-gallery]').forEach(gallery => {
    const slides = [...gallery.querySelectorAll('[data-gallery-slide]')];
    const controls = gallery.querySelector('[data-gallery-controls]');
    if (slides.length < 2 || !controls) return;

    const stage = gallery.querySelector('.academic-gallery__stage');
    const previous = gallery.querySelector('[data-gallery-previous]');
    const next = gallery.querySelector('[data-gallery-next]');
    const toggle = gallery.querySelector('[data-gallery-toggle]');
    const counter = gallery.querySelector('[data-gallery-counter]');
    const status = gallery.querySelector('[data-gallery-status]');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const interval = Math.max(1000, Number(gallery.dataset.interval) || 6000);
    let current = 0;
    let userPaused = motion.matches;
    let hovered = gallery.matches(':hover');
    let focused = gallery.contains(document.activeElement);
    let playThroughHover = false;
    let playThroughFocus = false;
    let pending = false;
    let requestVersion = 0;
    let timer;

    function stopTimer() {
      window.clearTimeout(timer);
      timer = undefined;
    }
    function interactionPaused() {
      return (hovered && !playThroughHover) || (focused && !playThroughFocus);
    }
    function schedule() {
      stopTimer();
      if (!userPaused && !interactionPaused() && !pending && !document.hidden) {
        timer = window.setTimeout(() => show(current + 1, false), interval);
      }
    }
    function preloadNext() {
      slides[(current + 1) % slides.length].querySelector('img').loading = 'eager';
    }
    function updatePlayback() {
      toggle.textContent = userPaused ? 'Play' : 'Pause';
      toggle.setAttribute('aria-label', userPaused ? 'Play automatic slideshow' : 'Pause automatic slideshow');
      schedule();
    }
    async function show(index, announce) {
      stopTimer();
      const target = (index + slides.length) % slides.length;
      const version = ++requestVersion;
      const image = slides[target].querySelector('img');
      pending = true;
      stage.setAttribute('aria-busy', 'true');
      image.loading = 'eager';
      try {
        if (typeof image.decode === 'function') await image.decode();
      } catch {
        // The image's alternative text remains available if loading fails.
      }
      if (version !== requestVersion) return;
      if (!announce && (userPaused || interactionPaused() || document.hidden)) {
        pending = false;
        stage.removeAttribute('aria-busy');
        schedule();
        return;
      }
      slides.forEach((slide, position) => { slide.hidden = position !== target; });
      current = target;
      preloadNext();
      pending = false;
      stage.removeAttribute('aria-busy');
      counter.textContent = `${current + 1} / ${slides.length}`;
      counter.setAttribute('aria-label', `Photograph ${current + 1} of ${slides.length}`);
      if (announce) {
        status.textContent = `Photograph ${current + 1} of ${slides.length}: ${slides[current].querySelector('figcaption').textContent}`;
      }
      schedule();
    }

    previous.addEventListener('click', () => show(current - 1, true));
    next.addEventListener('click', () => show(current + 1, true));
    toggle.addEventListener('click', () => {
      userPaused = !userPaused;
      // An explicit Play request takes effect without moving keyboard focus.
      playThroughHover = !userPaused && hovered;
      playThroughFocus = !userPaused && focused;
      updatePlayback();
    });
    gallery.addEventListener('mouseenter', () => { hovered = true; playThroughHover = false; schedule(); });
    gallery.addEventListener('mouseleave', () => { hovered = false; playThroughHover = false; schedule(); });
    gallery.addEventListener('focusin', () => { focused = true; playThroughFocus = false; schedule(); });
    gallery.addEventListener('focusout', () => {
      queueMicrotask(() => {
        focused = gallery.contains(document.activeElement);
        if (!focused) playThroughFocus = false;
        schedule();
      });
    });
    document.addEventListener('visibilitychange', schedule);
    motion.addEventListener('change', () => {
      if (motion.matches) userPaused = true;
      updatePlayback();
    });
    controls.hidden = false;
    preloadNext();
    updatePlayback();
  });
})();
