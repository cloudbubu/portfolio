const $ = id => document.getElementById(id);
const caseDialog=$('case-dialog');
let activeCase=null;
function renderCase(){
  if(!activeCase)return;
  const chinese=window.portfolioLanguage==='zh';
  const item=(chinese?CASES_ZH:CASES)[activeCase];
  const links=(item.links||[]).map(link=>'<a class="prototype-link" href="'+link.href+'" target="_blank" rel="noopener">'+link.label+' ↗</a>').join('');
  if(item.archive){
    $('case-content').innerHTML='<div class="case-top"><p class="section-kicker">'+item.category+' / '+item.status+'</p><h2 id="case-title">'+item.title+'</h2><p class="case-lead">'+item.lead+'</p></div>'+item.sections.map(([title,body])=>'<section class="case-section"><h3>'+title+'</h3>'+body+'</section>').join('');return;
  }
  const labels=chinese?['我的职责','项目范围','当前阶段']:['My role','Scope','Stage'];
  const top='<div class="case-top"><div class="project-meta"><span>'+item.category+'</span><span class="status">'+item.status+'</span></div><h2 id="case-title">'+item.title+'</h2><p class="case-lead">'+item.lead+'</p></div>';
  const verdict=item.takeaway?'<section class="case-verdict"><span>'+(chinese?'核心产品判断':'The product judgment')+'</span><h3>'+item.takeaway+'</h3><p>'+item.takeawayNote+'</p></section>':'';
  const facts='<div class="case-facts"><div><span>'+labels[0]+'</span><p>'+item.role+'</p></div><div><span>'+labels[1]+'</span><p>'+item.scope+'</p></div><div><span>'+labels[2]+'</span><p>'+item.stage+'</p></div></div>';
  const story='<div class="case-story">'+item.sections.map(([title,body],i)=>'<section class="case-section"><span class="story-step">'+String(i+1).padStart(2,'0')+'</span><h3>'+title+'</h3>'+body+'</section>').join('')+'</div>';
  $('case-content').innerHTML=top+verdict+'<div class="prototype-links">'+links+'</div>'+caseVisual(activeCase,chinese)+(item.takeaway?'':facts)+story+(item.takeaway?facts:'');
}
document.addEventListener('portfolio-language-change',()=>{const scroll=caseDialog.scrollTop;renderCase();caseDialog.scrollTop=scroll;});
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-case]');if(!button)return;
  activeCase=button.dataset.case;renderCase();
  if(!caseDialog.open)caseDialog.showModal();
  caseDialog.scrollTop=0;document.body.classList.add('modal-open');
});
$('close-case').addEventListener('click',()=>caseDialog.close());
caseDialog.addEventListener('close',()=>document.body.classList.remove('modal-open'));
caseDialog.addEventListener('click',event=>{if(event.target===caseDialog){const rect=caseDialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)caseDialog.close();}});
$('case-content').addEventListener('click',event=>{if(event.target.closest('[data-close-case]'))caseDialog.close();});
