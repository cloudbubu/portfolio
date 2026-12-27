const $ = id => document.getElementById(id);
const caseDialog=$('case-dialog');
let activeCase=null;
const artifactDialog=document.createElement('dialog');
artifactDialog.id='artifact-dialog';artifactDialog.setAttribute('aria-labelledby','artifact-title');
document.body.append(artifactDialog);
const artifactCopy={
 'field-task':{path:'etp-fieldframe-joule-work/index.html?walkthrough=task',title:['FieldFrame · Task','FieldFrame · 任务']},
 'field-capability':{path:'etp-fieldframe-joule-work/index.html?walkthrough=capability',title:['FieldFrame · Capability','FieldFrame · 能力']},
 'field-exception':{path:'etp-fieldframe-joule-work/index.html?walkthrough=exception',title:['FieldFrame · Exception','FieldFrame · 异常']},
 'field-receipt':{path:'etp-fieldframe-joule-work/index.html?walkthrough=receipt',title:['FieldFrame · Receipt','FieldFrame · 回执']},
 insight:{path:'insightloop/conversations.html',image:'assets/case-insight-review.jpg',title:['Review an explanation','审核一项解释'],caption:['Source inspection belongs in the same workflow as reviewing the explanation.','查看来源与审核解释，放在同一流程中完成。']},
 field:{path:'etp-fieldframe-joule-work/index.html',image:'assets/case-field-space-1280.webp',title:['Follow the replenishment task','查看补货流程'],caption:['The selected SKU and site evidence carry into plan approval, release and receipt.','所选 SKU 与现场证据，贯穿计划审核、任务下达和收货确认。']},
 'datareel-story':{path:'datareel/index.html',image:'assets/case-datareel-story.jpg',title:['Explore the data story','探索数据故事'],caption:['Pause the story to inspect the monthly and regional signal.','暂停故事，检查月度与区域经营信号。']},
 datareel:{path:'datareel/discovery.html',image:'assets/case-datareel-discovery.jpg',title:['Investigate the signal','调查经营信号'],caption:['Competing explanations remain open until observations change the evidence.','在现场观察改变证据之前，备选解释始终保留。']}
};
function caseArtifact(key,zh){
 const t=(en,cn)=>zh?cn:en;
 if(artifactCopy[key]){
  const a=artifactCopy[key],imageAttrs=key==='field'?' width="1280" height="800" srcset="assets/case-field-space-640.webp 640w, assets/case-field-space-1280.webp 1280w" sizes="(max-width: 700px) calc(100vw - 48px), min(100vw - 160px, 1056px)" loading="eager" decoding="async"':' loading="lazy" decoding="async"';return '<figure class="case-artifact"><img src="'+a.image+'" alt="'+a.title[zh?1:0]+'"'+imageAttrs+'><figcaption>'+a.caption[zh?1:0]+'</figcaption><button class="artifact-button" data-artifact="'+key+'">'+a.title[zh?1:0]+'</button></figure>';
 }
 if(key==='etp-film')return '<figure class="case-artifact case-film etp-case-film"><video class="etp-film" controls playsinline preload="metadata" poster="etp-film/poster.webp" aria-label="'+t('Earn the Price demo with Chinese narration','Earn the Price 演示视频，中文旁白')+'"><source src="etp-film/earn-the-price-mobile.mp4" type="video/mp4" media="(max-width:760px)"><source src="etp-film/earn-the-price-desktop.mp4" type="video/mp4"></video><figcaption>'+t('Channel performance, contribution drivers and brand-value evidence.','渠道表现、贡献利润与品牌价值依据。')+'</figcaption></figure>';
 if(key==='film')return '<figure class="case-artifact case-film"><video controls playsinline preload="metadata" poster="fieldframe-film/poster-web.webp"><source src="fieldframe-film/FieldFrame-Concept-v14-Web-720p.mp4" type="video/mp4" media="(max-width:760px)"><source src="fieldframe-film/FieldFrame-Concept-v14-Web-900p.mp4" type="video/mp4"></video><figcaption>'+t('The same task moves from Joule Work to the station and returns with verified progress.','同一个任务从 Joule Work 进入工位，再带回核验后的进度。')+'</figcaption></figure>';
 if(key==='strategy')return caseVisual('etp',zh);
 if(key==='migration'){
  const node=(name,detail)=>'<div class="diagram-node"><strong>'+name+'</strong><span>'+detail+'</span></div>';
  return '<figure class="case-diagram diagram-j4c"><h3>'+t('A shared migration journey','共同的迁移旅程')+'</h3><div class="diagram-flow">'+node('Joule for Consultants',t('Analysis, guidance and planning','分析、指导与规划'))+'<span class="diagram-arrow" aria-hidden="true">↔</span>'+node('SAP Cloud ALM',t('Project tasks and testing','项目任务与测试'))+'<span class="diagram-arrow" aria-hidden="true">↔</span>'+node('Joule for Developers',t('Code remediation and unit testing','代码处理与单元测试'))+'</div><figcaption>'+t('I helped these teams communicate and coordinate around an agent-led migration toolchain.','我推动三个团队围绕智能体驱动的迁移工具链展开沟通与协作。')+'</figcaption></figure>';
 }
 if(key==='shell')return '<figure class="shell-study"><div><h4>'+t('Starting point','起点')+'</h4><strong>'+t('Existing Joule shell','原有 Joule 界面框架')+'</strong><p>'+t('Product identity and entry points constrained by the shared shell.','共享界面框架限制了产品的独立呈现和入口设计。')+'</p></div><div><h4>'+t('Design direction','设计方向')+'</h4><strong>New Experience</strong><p>'+t('A distinct application shell, clearer information architecture and connected priority workflows.','独立的应用框架、清晰的信息架构和连贯的关键流程。')+'</p></div><figcaption>'+t('The consultant experience is my design focus within the wider migration journey.','在整体迁移流程中，我的设计重点是顾问体验。')+'</figcaption></figure>';
 if(key==='technology')return '<div class="task-comparison"><table><caption>'+t('Choose the automation from the task','从任务判断自动化方案')+'</caption><thead><tr><th>'+t('Task','任务')+'</th><th>'+t('Starting point','起点')+'</th><th>'+t('Question to test','待验证问题')+'</th></tr></thead><tbody><tr><th>'+t('Sealed tote transport','封闭料箱运输')+'</th><td>AMR / Fleet</td><td>'+t('Correct transfer, checking effort and recovery.','交接是否正确，核验需要多少投入，异常后能否恢复。')+'</td></tr><tr><th>'+t('Rigid packaged-item placement','硬质包装物品放置')+'</th><td>'+t('Dedicated gripper or scripted motion; compare VLA if variation warrants it.','先用专用夹具或预设动作；物品变化较多时再比较 VLA。')+'</td><td>'+t('Variation tolerance and verified placement cost.','对物品变化的适应能力，以及正确放置一次的成本。')+'</td></tr><tr><th>'+t('Loose garment picking','散装衣物拣选')+'</th><td>'+t('Human picking; bounded offline VLA/WAM research.','先由人拣选；在限定范围内离线研究 VLA／WAM。')+'</td><td>'+t('Grasp reliability, held-out garments and human takeover.','抓取可靠性、未用于训练的衣物表现，以及人工接管。')+'</td></tr></tbody></table><p>'+t('VLA links visual observations and language instructions to actions. WAM explores future visual states and actions jointly. Both remain research candidates here.','VLA 根据图像和语言指令生成动作；WAM 探索同时预测后续画面与动作。两者在这个项目中都属于待验证的研究方向。')+'</p><button class="artifact-button" data-artifact="technology">'+t('Compare task conditions','比较任务与技术方案')+'</button></div>';
 return '';
}
function caseMusicCredits(key,zh){
 const track={field:['Tears In Rain','tears-in-rain'],etp:['Electric Dreams','electric-dreams']}[key];
 if(!track)return '';
 return '<footer class="case-attribution"><details class="music-credits" id="case-music-credits"><summary>'+(zh?'音乐署名':'Music credits')+'</summary><p><a href="https://www.scottbuckley.com.au/library/'+track[1]+'/">'+track[0]+'</a> · <a href="https://www.scottbuckley.com.au/">Scott Buckley</a> · <a href="https://creativecommons.org/licenses/by/4.0/" rel="license">CC BY 4.0</a></p><p>'+(zh?'本片使用改编片段。':'Adapted for this film.')+'</p></details></footer>';
}
function renderCase(){
 if(!activeCase)return;
 const zh=window.portfolioLanguage==='zh',item=(zh?CASES_ZH:CASES)[activeCase];
 const top='<div class="case-top"><p class="case-category">'+item.category+'</p><h2 id="case-title">'+item.title+'</h2><p class="case-lead">'+item.lead+'</p><p class="case-context">'+(item.context||'')+'</p></div>';
 const story='<div class="case-story">'+item.sections.map(([title,body,artifact])=>'<section class="case-section"><h3>'+title+'</h3>'+body+(artifact&&!(activeCase==='insight'&&artifact==='insight')?caseArtifact(artifact,zh):'')+'</section>').join('')+'</div>';
 const opening=activeCase==='j4c'?'migration':activeCase==='insight'?'insight':activeCase==='etp'?'etp-film':null;
 const credits=caseMusicCredits(activeCase,zh);
 const walkthrough=activeCase==='field'?window.FieldFrameWalkthrough:activeCase==='etp'?window.ETPWalkthrough:null;
 const fullStory=(opening?caseArtifact(opening,zh):'')+story+credits;
 $('case-content').classList.toggle('case-fieldframe',activeCase==='field'&&!!walkthrough);
 $('case-content').classList.toggle('case-presentation',!!walkthrough);
 $('case-content').innerHTML=walkthrough?top+walkthrough.render(zh)+'<details class="ff-background"><summary>'+(zh?'项目背景与完整说明':'Project background and full story')+'</summary>'+fullStory+'</details>':top+fullStory;
 observeArtifact();
}
let artifactURL='', artifactObserver=null;
const limitedData=()=>navigator.connection?.saveData || /(^|-)2g$/.test(navigator.connection?.effectiveType||'');
function closeArtifact(){if(artifactDialog.open)artifactDialog.close();}
function prepareArtifact(key){
 const zh=window.portfolioLanguage==='zh',a=artifactCopy[key]||{path:'fieldframe/physical-ai-lab.html',title:['Compare task conditions','比较任务与技术方案']};
 const url=new URL(a.path,location.href);url.searchParams.set('lang',zh?'zh':'en');url.searchParams.set('embed','1');
 if(artifactURL===url.href)return;
 artifactURL=url.href;
 artifactDialog.innerHTML='<div class="artifact-toolbar"><h2 id="artifact-title">'+a.title[zh?1:0]+'</h2><button id="close-artifact">'+(zh?'返回案例':'Return to case')+' <span aria-hidden="true">×</span></button></div><div class="artifact-stage" aria-busy="true"><div class="artifact-loading" role="status"><span class="artifact-spinner" aria-hidden="true"></span>'+(zh?'正在打开…':'Opening…')+'</div><iframe loading="eager" title="'+a.title[zh?1:0]+'"></iframe></div>';
 const frame=artifactDialog.querySelector('iframe'),stage=artifactDialog.querySelector('.artifact-stage');
 frame.addEventListener('load',()=>{
  stage.setAttribute('aria-busy','false');
 });
 frame.src=url.href;
 $('close-artifact').addEventListener('click',closeArtifact);
}
function openArtifact(key){
 prepareArtifact(key);
 if(!artifactDialog.open)artifactDialog.showModal();
}
function observeArtifact(){
 artifactObserver?.disconnect();
 const button=$('case-content').querySelector('[data-artifact="field"]');
 if(!button)return;
 const warm=()=>{if(!limitedData()&&!artifactDialog.open)prepareArtifact('field');};
 button.addEventListener('pointerenter',warm,{once:true});
 button.addEventListener('focus',warm,{once:true});
 if('IntersectionObserver' in window){
  artifactObserver=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){warm();artifactObserver.disconnect();}
  },{root:caseDialog,rootMargin:'600px 0px'});
  artifactObserver.observe(button.closest('figure'));
 }
}
artifactDialog.addEventListener('click',e=>{if(e.target===artifactDialog)closeArtifact();});
document.addEventListener('portfolio-language-change',()=>{const scroll=caseDialog.scrollTop;renderCase();caseDialog.scrollTop=scroll;});
document.addEventListener('click',event=>{
 const artifact=event.target.closest('[data-artifact]');if(artifact){openArtifact(artifact.dataset.artifact);return;}
 const button=event.target.closest('[data-case]');if(!button)return;
 activeCase=button.dataset.case;
 if(activeCase==='field')window.FieldFrameWalkthrough?.reset();
 if(activeCase==='etp')window.ETPWalkthrough?.reset();
 renderCase();
 document.querySelectorAll('video').forEach(v=>v.pause());
 if(!caseDialog.open)caseDialog.showModal();caseDialog.scrollTop=0;document.body.classList.add('modal-open');
});
$('close-case').addEventListener('click',()=>caseDialog.close());
caseDialog.addEventListener('close',()=>{closeArtifact();artifactObserver?.disconnect();artifactDialog.innerHTML='';artifactURL='';$('case-content').innerHTML='';document.body.classList.remove('modal-open');});
caseDialog.addEventListener('click',event=>{if(event.target===caseDialog){const r=caseDialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)caseDialog.close();}});
$('case-content').addEventListener('click',event=>{if(event.target.closest('[data-close-case]'))caseDialog.close();});
