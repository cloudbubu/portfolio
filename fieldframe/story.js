(() => {
 const frames=document.querySelectorAll('iframe[data-src]');
 function load(frame){const url=new URL(frame.dataset.src,location.href);url.searchParams.set('lang',window.portfolioLanguage==='zh'?'zh':'en');url.searchParams.set('embed','1');frame.src=url.href;}
 frames.forEach(frame=>frame.closest('details').addEventListener('toggle',()=>{if(frame.closest('details').open&&!frame.hasAttribute('src'))load(frame);}));
 document.addEventListener('portfolio-language-change',()=>frames.forEach(frame=>{if(frame.hasAttribute('src'))load(frame);}));
})();
