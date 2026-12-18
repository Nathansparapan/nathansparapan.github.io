(() => {
  const screens = new Map(Array.from(document.querySelectorAll('[data-screen]'), el => [el.id, el]));
  if (!screens.size) return;
  const navLinks = Array.from(document.querySelectorAll('nav [data-route]'));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let current = '';
  let animation;
  const show = (key, interact) => {
    if (!screens.has(key)) key = 'inicio';
    if (key === current) return;
    animation?.cancel();
    for (const [id, screen] of screens) screen.hidden = id !== key;
    for (const link of navLinks) {
      if (link.hash === '#' + key) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    const next = screens.get(key);
    current = key;
    if (!reduce.matches && typeof next.animate === 'function') {
      animation = next.animate([
        { opacity: .25, transform: 'translateY(13px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 340, easing: 'cubic-bezier(.2,.75,.25,1)' });
    }
    if (interact) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      next.querySelector('h1, h2')?.focus({ preventScroll: true });
    }
  };
  const fromHash = () => location.hash.slice(1) || 'inicio';
  show(fromHash(), false);
  const restore = () => {
    const key = fromHash();
    if (location.hash && !screens.has(key)) return;
    show(key, true);
  };
  window.addEventListener('popstate', restore);
  window.addEventListener('hashchange', restore);
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest('a[data-route]');
    const key = link?.hash.slice(1);
    if (!key || !screens.has(key)) return;
    try {
      if (location.hash !== '#' + key) history.pushState(null, '', '#' + key);
    } catch { return; }
    event.preventDefault();
    show(key, true);
  });
})();
