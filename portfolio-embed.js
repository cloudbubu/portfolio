(() => {
 if(new URLSearchParams(location.search).get('embed')!=='1')return;
 const style=document.createElement('style');
 style.textContent='.portfolio-link,.discovery-footer>.source-link{display:none!important}';document.head.append(style);
 document.addEventListener('click',e=>{const link=e.target.closest('a[href]');if(!link)return;const u=new URL(link.href);if(u.origin===location.origin&&(/\/(?:index\.html)?$/.test(u.pathname))&&u.pathname.split('/').filter(Boolean).length<location.pathname.split('/').filter(Boolean).length){e.preventDefault();}});
})();
