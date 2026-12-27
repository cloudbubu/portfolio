// Keep language on same-site prototype and portfolio navigation.
(() => {
  const valid = language => ['zh', 'en'].includes(language);
  const initial = new URL(location.href);
  if (!valid(initial.searchParams.get('lang'))) {
    let saved; try { saved = localStorage.getItem('portfolio-language'); } catch {}
    initial.searchParams.set('lang', valid(saved) ? saved : 'en');
    history.replaceState(null, '', initial.href);
  }
  document.documentElement.lang = initial.searchParams.get('lang') === 'zh' ? 'zh-CN' : 'en';
  const current = () => window.datareelLanguage || window.portfolioLanguage || (document.documentElement.lang.startsWith('zh') ? 'zh' : 'en');
  const eligible = url => url.origin === location.origin && !/\.(?:pdf|zip|csv|mp4|webm|png|jpe?g|webp|svg|woff2?)$/i.test(url.pathname);
  const urlFor = path => { const url = new URL(path, location.href); if (eligible(url)) url.searchParams.set('lang', valid(current()) ? current() : 'en'); return url.href; };
  function links() {
    document.querySelectorAll('a[href]').forEach(link => { const url = new URL(link.href, location.href); if (!eligible(url)) return; const href = urlFor(link.href); if (href !== link.href) link.href = href; });
  }
  function sync() {
    const url = new URL(location.href), language = current();
    if (valid(language) && url.searchParams.get('lang') !== language) { url.searchParams.set('lang', language); history.replaceState(null, '', url.href); }
    links();
  }
  document.addEventListener('click', event => { const link = event.target.closest('a[href]'); if (link && eligible(new URL(link.href, location.href))) link.href = urlFor(link.href); }, true);
  document.addEventListener('click', sync);
  document.addEventListener('portfolio-language-change', sync);
  new MutationObserver(links).observe(document.body, {childList:true, subtree:true});
  window.PrototypeLinks = {url:urlFor, sync};
  links();
})();
