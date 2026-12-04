/* Prepare nearby prototype content before the reader expands it. */
(() => {
 const frames=document.querySelectorAll('iframe[data-src]');
 const limitedData=()=>navigator.connection?.saveData || /(^|-)2g$/.test(navigator.connection?.effectiveType||'');
 function load(frame){const url=new URL(frame.dataset.src,location.href);url.searchParams.set('lang',window.portfolioLanguage==='zh'?'zh':'en');url.searchParams.set('embed','1');frame.src=url.href;}
 const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){const frame=entry.target.querySelector('iframe');if(!limitedData()&&!frame.hasAttribute('src'))load(frame);observer.unobserve(entry.target);}});
 },{rootMargin:'600px 0px'}):null;
 frames.forEach(frame=>{
  const details=frame.closest('details');
  details.addEventListener('toggle',()=>{if(details.open&&!frame.hasAttribute('src'))load(frame);});
  observer?.observe(details);
 });
 document.addEventListener('portfolio-language-change',()=>frames.forEach(frame=>{if(frame.hasAttribute('src'))load(frame);}));
})();
