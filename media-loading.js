/* Warm visible films without autoplay or repeated source resets. */
(() => {
  const registered = new WeakSet();
  const reducedData = () => navigator.connection?.saveData || /(^|-)2g$/.test(navigator.connection?.effectiveType || '');
  const warm = video => {
    if (reducedData() || video.preload === 'auto') return;
    video.preload = 'auto';
  };
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      warm(entry.target);
      observer.unobserve(entry.target);
    }
  }, {rootMargin: '450px 0px'}) : null;
  const register = () => document.querySelectorAll('video').forEach(video => {
    if (registered.has(video)) return;
    registered.add(video);
    observer?.observe(video);
    video.addEventListener('pointerenter', () => warm(video), {once: true});
    video.addEventListener('focusin', () => warm(video), {once: true});
  });
  register();
  new MutationObserver(register).observe(document.body, {childList: true, subtree: true});
})();
