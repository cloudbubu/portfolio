
// Browser-local, editable data-story animation prototype. No remote generation.
const sacVideo = (() => {
  const stories = [
    {id:'sales',name:'销售统计',desc:'区域排名 · 销售走势',title:'销售表现，一眼看懂',tag:'SALES IN MOTION'},
    {id:'overview',name:'总体概览',desc:'全局营收 · 增长脉络',title:'一眼看清业务全貌',tag:'THE BIG PICTURE'},
    {id:'highlights',name:'重要数据概览',desc:'领先区域 · 峰值时刻',title:'值得关注的三个数字',tag:'NUMBERS THAT MATTER'},
    {id:'anomaly',name:'异常数据故事',desc:'趋势转折 · 异常提示',title:'增长曲线里的转折点',tag:'BEHIND THE NUMBERS'}
  ];
  let saved;
  try { saved=JSON.parse(localStorage.getItem('datareel-public-video-v1')||'null'); } catch {}
  let config=saved?.config?.version===1?saved.config:null;
  let chosen=config?.story||'sales', currentData, playing=false, seconds=0, raf=0, last=0, busy=false;
  const story=()=>stories.find(s=>s.id===chosen)||stories[0];
  const persist=()=>{try{localStorage.setItem('datareel-public-video-v1',JSON.stringify({config}));}catch{}};
  const snapshot=d=>JSON.parse(JSON.stringify(d));
  const player=(large=false)=>`<div class="sv-player ${large?'sv-large':''}"><div class="sv-screen"><canvas width="960" height="540" data-video-canvas role="img" aria-label="${esc(config.title)}，数据短视频动画预览"></canvas><button type="button" class="sv-screen-play" data-action="video-play" aria-label="${DataReelI18n.display('Play or pause')}">${playing?'Ⅱ':'▶'}</button><span class="sv-duration">${config.duration}${DataReelI18n.text('s',' 秒')} · 16:9</span></div><div class="sv-controls"><button type="button" data-action="video-play" aria-label="播放或暂停" data-video-play>${playing?'Ⅱ':'▶'}</button><button type="button" data-action="video-restart" aria-label="重新播放">↺</button><input type="range" data-video-seek min="0" max="${config.duration}" step="0.05" value="${seconds}" aria-label="${DataReelI18n.display('Video progress')}"><span data-video-time>00:00 / 00:${config.duration}</span>${large?'':`<button type="button" data-action="video-preview" aria-label="全屏播放">${icon('expand')}</button>`}</div></div>`;
  function markup(d){currentData=snapshot(d);if(config)config.language=window.datareelLanguage||"en";if(!config){const s=story();config={version:1,story:chosen,title:s.title,tag:s.tag,color:'violet',duration:12,order:'region',ending:'从数据出发，让决策更清晰',revision:1,language:window.datareelLanguage||'en',data:snapshot(d)};}return `<section class="card sv-card" id="sac-video-module" aria-label="数据短视频"><div class="sv-heading"><span class="sv-module-icon">${icon('sparkles')}</span><div><h3>数据短视频</h3><p>让数据讲一个故事</p></div><span class="sv-demo">动画示意</span></div><div class="sv-story-label"><span>选择故事</span><span>标题 + 2 个动态图表</span></div><div class="sv-stories">${stories.map((s,i)=>`<button type="button" class="sv-story ${s.id===chosen?'selected':''}" data-action="video-story" data-id="${s.id}" aria-pressed="${s.id===chosen}"><span class="sv-story-icon">${icon(['bars','globe','sparkles','chart'][i])}</span><span><strong>${s.name}</strong><small>${s.desc}</small></span><span class="sv-radio"></span></button>`).join('')}</div><div class="sv-generate-row"><span>${esc(d.period)} · ${d.rows.length} 个区域</span><button type="button" class="sv-primary" data-action="video-generate" ${busy?'disabled':''}>${icon('sparkles')}${busy?'正在编排故事…':config?'生成新预览':'生成预览'}</button></div>${config?`<div class="sv-result"><div class="sv-result-head"><span class="sv-dot"></span><span>${config.story!==chosen?'上一次生成的预览':'预览已生成'}</span><small>${esc(stories.find(s=>s.id===config.story)?.name||'')} · v${config.revision}</small></div>${player()}<div class="sv-result-title"><strong>${esc(config.title)}</strong><span>${config.duration} 秒 · ${esc(config.data.period)}</span></div><div class="sv-result-actions"><button type="button" class="outline" data-action="video-preview">${icon('eye')}预览</button><button type="button" class="outline" data-action="video-edit">${icon('edit')}修改视频</button><button type="button" class="sv-share" data-action="video-share">${icon('link')}分享</button></div><p class="sv-footnote">基于生成时的数据快照 · 修改筛选后可重新生成</p></div>`:`<div class="sv-empty"><span class="sv-empty-play">▶</span><div><strong>你的数据故事，即将在这里呈现</strong><p>约 12 秒 · 数字动效 · 两张动态图表</p></div><div class="sv-mini-bars"><i></i><i></i><i></i><i></i><i></i></div></div>`}</section>`;}
  function refresh(){const el=document.getElementById('sac-video-module');if(el)el.outerHTML=markup(currentData);mount();}
  function generate(){if(busy)return;busy=true;playing=false;refresh();setTimeout(()=>{const s=story();config={version:1,story:chosen,title:s.title,tag:s.tag,color:'violet',duration:12,order:chosen==='anomaly'?'trend':'region',ending:chosen==='anomaly'?'识别变化，再做判断':'从数据出发，让决策更清晰',revision:(config?.revision||0)+1,data:snapshot(currentData),language:window.datareelLanguage||"en"};busy=false;seconds=0;playing=true;persist();refresh();toast('短视频预览已生成');},600);}
  function edit(){if(!config)return;playing=false;modal('修改数据短视频',`<div class="sv-edit"><label>视频标题<input name="title" maxlength="36" required value="${esc(uiText(config.title))}"></label><div class="sv-form-grid"><label>故事类型<select name="story">${stories.map(s=>`<option value="${s.id}" ${config.story===s.id?'selected':''}>${s.name}</option>`).join('')}</select></label><label>时长<select name="duration"><option value="12" ${config.duration===12?'selected':''}>12 秒 · 简洁</option><option value="16" ${config.duration===16?'selected':''}>16 秒 · 舒缓</option></select></label><label>视觉风格<select name="color"><option value="violet" ${config.color==='violet'?'selected':''}>Joule 紫</option><option value="blue" ${config.color==='blue'?'selected':''}>分析蓝</option><option value="green" ${config.color==='green'?'selected':''}>增长绿</option></select></label><label>图表顺序<select name="order"><option value="region" ${config.order==='region'?'selected':''}>区域对比 → 月度趋势</option><option value="trend" ${config.order==='trend'?'selected':''}>月度趋势 → 区域对比</option></select></label></div><label>结尾文案<input name="ending" maxlength="36" value="${esc(uiText(config.ending))}"></label><div class="sv-storyboard"><span>01 标题</span><span>02 动态数字</span><span>03 图表一</span><span>04 图表二</span></div><p>修改后保留原数据快照，重新编排动画预览。</p></div>`,f=>{config={...config,title:String(f.get('title')).trim()||story().title,story:f.get('story'),tag:stories.find(s=>s.id===f.get('story')).tag,duration:Number(f.get('duration')),color:f.get('color'),order:f.get('order'),ending:String(f.get('ending')),revision:config.revision+1};chosen=config.story;seconds=0;playing=true;persist();closeOverlay();refresh();toast('修改已应用，正在播放新版本');},'应用并预览');}
  let previewFocus=null;
  function preview(){
    if(!config)return;closeOverlay();previewFocus=document.activeElement;
    const tr=DataReelI18n.display;
    $('#overlay').innerHTML=`<section id="datareel-fullscreen" class="sv-fullscreen-view" role="dialog" aria-modal="true" aria-label="${tr('Expanded video')}"><header><h2>${esc(uiText(config.title))}</h2><button type="button" class="outline" data-action="close-overlay" aria-label="${tr('Exit full screen')}">${tr('Exit full screen')}</button></header><p class="sv-rotate-hint">${DataReelI18n.text('Rotate your phone for a wider view.','将手机横过来，观看更宽的画面。')}</p><div class="sv-fullscreen-content">${player(true)}</div></section>`;
    document.body.classList.add('video-expanded');document.documentElement.classList.add('video-expanded');$('#main').inert=true;
    const host=$('#datareel-fullscreen');host.querySelector('button').focus();
    if(seconds>=config.duration)seconds=0;playing=true;mount();translateText();
    // Native fullscreen when available; iPhone browsers still get an edge-to-edge player.
    if(host.requestFullscreen){try{const result=host.requestFullscreen();result?.then(()=>host.dataset.nativeFullscreen='true').catch(()=>{});}catch{}}
  }
  function closePreview(){
    if(!document.body.classList.contains('video-expanded'))return;
    if(document.fullscreenElement?.id==='datareel-fullscreen')document.exitFullscreen?.().catch(()=>{});
    document.body.classList.remove('video-expanded');document.documentElement.classList.remove('video-expanded');$('#main').inert=false;
    if(previewFocus?.isConnected)previewFocus.focus();previewFocus=null;
  }
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&$('#datareel-fullscreen')?.dataset.nativeFullscreen==='true')closeOverlay();});
  document.addEventListener('keydown',event=>{
    const host=$('#datareel-fullscreen');if(!host||event.key!=='Tab')return;
    const items=Array.from(host.querySelectorAll('button,input'));
    if(event.shiftKey&&document.activeElement===items[0]){event.preventDefault();items.at(-1).focus();}
    else if(!event.shiftKey&&document.activeElement===items.at(-1)){event.preventDefault();items[0].focus();}
  });
  function share(){if(!config)return;playing=false;modal('分享数据故事',`<div class="sv-share-dialog"><span class="sv-share-art">${icon('link')}</span><h3>${esc(config.title)}</h3><p>${config.duration} 秒 · ${esc(config.data.period)} · v${config.revision}</p><div class="sv-share-options"><button type="button" class="outline" data-action="video-download">${icon('download')}下载可播放预览</button><button type="button" class="outline" data-action="video-copy">${icon('copy')}复制故事摘要</button></div><p class="sv-share-note">示意分享：下载独立 HTML 动画文件，可发送给他人并在浏览器播放。包含当前视频的数据快照，无需登录。</p></div>`,null);}
  async function copy(){
    const d=config.data,tr=DataReelI18n.text;
    const text=[uiText(config.title),DataReelI18n.display(d.period)+' · '+tr('Total revenue','总营收')+' $'+d.total.toFixed(2)+'M · '+tr('Average growth','平均增长')+' '+d.growth.toFixed(2)+'%',uiText(config.ending),tr('Data story · illustrative snapshot','数据故事 · 示例快照')].join(String.fromCharCode(10));
    try{await navigator.clipboard.writeText(text);toast('故事摘要已复制');}
    catch{modal('故事摘要',`<textarea aria-label="${tr('Copyable story summary','可复制的故事摘要')}" readonly style="width:100%;height:150px">${esc(text)}</textarea>`,null);}
  }
  function download(){const safe=JSON.stringify(config).replace(/</g,'\\u003c');const html=`<!doctype html><html lang="${config.language==='zh'?'zh-CN':'en'}"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(uiText(config.title))}</title><style>body{margin:0;background:#101326;color:#eee;font:15px system-ui;display:grid;min-height:100vh;place-items:center}main{width:min(960px,94vw)}canvas{display:block;width:100%;aspect-ratio:16/9;border-radius:16px}main{box-sizing:border-box} @media(orientation:landscape) and (max-height:600px){main{width:min(94vw,calc((100dvh - 112px)*16/9))}h1{font-size:16px;margin:6px 0}footer{gap:8px}button{padding:8px 12px}p{margin:6px 0}canvas{border-radius:0}}h1{font-size:20px}footer{display:flex;align-items:center;gap:16px}button{padding:10px 20px;border:0;border-radius:8px;cursor:pointer;background:#8565ff;color:white}input{flex:1}p{color:#b2b5cb;font-size:12px}</style><main><h1>${esc(uiText(config.title))}</h1><canvas width="960" height="540" aria-label="数据故事动画"></canvas><footer><button id="play">${DataReelI18n.text('Play','播放')}</button><button id="reset">${DataReelI18n.text('Replay','重播')}</button><input id="seek" aria-label="播放进度" type="range" min="0" max="${config.duration}" step="0.05" value="0"><span id="time"></span></footer><p>${DataReelI18n.text('Sales review · animated data story · illustrative data','销售复核 · 数据短视频动画 · 示例数据')}</p></main><script>const cfg=${safe};const paint=${paint.toString()};let t=0,playing=false,last=0;const canvas=document.querySelector('canvas'),seek=document.getElementById('seek'),play=document.getElementById('play');play.onclick=()=>{if(t>=cfg.duration)t=0;playing=!playing;};document.getElementById('reset').onclick=()=>{t=0;playing=true;};seek.oninput=()=>{t=Number(seek.value);};function frame(now){if(playing)t=Math.min(cfg.duration,t+(now-last)/1000);if(t>=cfg.duration)playing=false;last=now;paint(canvas,t,cfg);seek.value=t;play.textContent=cfg.language==='zh'?(playing?'暂停':t>=cfg.duration?'重播':'播放'):(playing?'Pause':t>=cfg.duration?'Replay':'Play');document.getElementById('time').textContent=t.toFixed(1)+' / '+cfg.duration+'s';requestAnimationFrame(frame);}requestAnimationFrame(frame);<\/script></html>`;const a=document.createElement('a'),url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));a.href=url;a.download='SAC-数据故事-v'+config.revision+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);toast('可播放的故事文件已下载');}
  // A deterministic renderer is shared by inline, expanded and exported previews.
  function paint(canvas,time,cfg){
    const ctx=canvas.getContext('2d'),W=960,H=540,d=cfg.data;
    const accent=cfg.color==='blue'?'#59b4ff':cfg.color==='green'?'#54dec0':'#a98bff';
    const words={"销售表现，一眼看懂": "Sales performance, at a glance", "一眼看清业务全貌": "The big picture, in focus", "值得关注的三个数字": "Three numbers worth your attention", "增长曲线里的转折点": "The turning points in growth", "每一个数字，都有下一步的线索。": "Every number opens a next question.", "先看全局，再定位变化": "Start with the picture. Locate the change.", "三个数字，抓住关键表现": "Three numbers that frame performance", "整体表现，正在变得清晰": "The business picture comes into focus", "销售规模与增长，一起看": "Revenue and growth, seen together", "最大月度回落": "Largest monthly dip", "单月营收峰值": "Peak monthly revenue", "总营收": "Total revenue", "平均增长率": "Average growth", "营收最高区域": "Top revenue region", "谁在领跑销售增长？": "Who leads the revenue picture?", "区域对比，找到营收主力": "Compare regions. Find the revenue leaders.", "把变化放回时间轴": "Put the change back on the timeline", "峰值时刻，值得被看见": "See the moments that stand out", "月度趋势，看见增长节奏": "Follow the rhythm of monthly revenue", "从数据出发，让决策更清晰": "Start from the data. Prepare a clearer decision.", "识别变化，再做判断": "Understand the change before deciding.", "SAC 销售分析报表 · 模拟数据": "Sales review · illustrative data", "所选时段未出现月度回落": "No monthly decline in this period"};const english=str=>cfg.language==="zh"?str:(words[str]||String(str).replace(" 个区域的销售故事"," regions in this sales story").replace(" · 对比前一月"," · vs previous month").replace(" · 领先区域"," · leading region").replace(" · 峰值营收"," · peak revenue").replace(" 贡献 "," contributes ").replace("% 的营收","% of revenue").replace(" 回落 "," fell ").replace("%，值得进一步分析","% — inspect the contributing factors").replace(" 达到峰值 "," peaked at ").replace("，观察持续增长机会"," — review the growth opportunity"));
    const localize=str=>{
      const names={"Asia Pacific":"亚太","Europe":"欧洲","North America":"北美","Latin America":"拉丁美洲","Middle East & Africa":"中东与非洲","January":"一月","February":"二月","March":"三月","April":"四月","May":"五月","June":"六月","July":"七月","August":"八月","Jan":"一月","Feb":"二月","Mar":"三月","Apr":"四月","Jun":"六月","Jul":"七月","Aug":"八月","JOULE  /  DATA STORIES":"Joule / 数据故事","SAC SALES ANALYSIS":"销售分析","SALES IN MOTION":"销售动态","THE BIG PICTURE":"业务全貌","NUMBERS THAT MATTER":"关键数字","BEHIND THE NUMBERS":"数据里的转折","02  /  REVENUE BY REGION":"02  /  各区域营收","03  /  MONTHLY REVENUE":"03  /  月度营收","USD":"美元","MoM":"环比"};
      let value=String(str);
      if(cfg.language!=="zh")return english(value).replace(" 贡献 "," contributes ");
      const reverse=Object.fromEntries(Object.entries(words).map(([cn,en])=>[en,cn]));
      value=reverse[value]||value;
      if(names[value])return names[value];
      return value.replace(/Asia Pacific|North America|Latin America|Middle East & Africa|Europe|January|February|March|April|May|June|July|August|Jan|Feb|Mar|Apr|Jun|Jul|Aug|USD|MoM/g,word=>names[word]||word);
    };
    const t=time/cfg.duration*12,ease=x=>1-Math.pow(1-Math.max(0,Math.min(1,x)),3);
    const text=(str,x,y,size=20,color='#f6f5ff',weight=400)=>{ctx.fillStyle=color;ctx.font=`${weight} ${size}px Arial, "PingFang SC", sans-serif`;ctx.fillText(localize(str),x,y);};
    const fit=(str,x,y,size,max,color='#fff',weight=600)=>{str=localize(str);ctx.font=`${weight} ${size}px Arial, "PingFang SC", sans-serif`;while(ctx.measureText(str).width>max&&size>14){size--;ctx.font=`${weight} ${size}px Arial, "PingFang SC", sans-serif`;}ctx.fillStyle=color;ctx.fillText(localize(str),x,y);};
    const round=(x,y,w,h,r,fill)=>{ctx.fillStyle=fill;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();};
    const line=(x,y,x2,y2,color,width=1)=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke();};
    ctx.clearRect(0,0,W,H);const bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#151b35');bg.addColorStop(1,'#231536');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
    const glow=ctx.createRadialGradient(820,70,0,820,70,500);glow.addColorStop(0,accent+'30');glow.addColorStop(1,accent+'00');ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
    text('JOULE  /  DATA STORIES',42,38,12,'#b8bbd7',600);text(d.period+' · USD',735,38,12,'#b8bbd7');
    const scene=t<2?0:t<4?1:t<8?2:3,start=[0,2,4,8][scene],p=ease((t-start)/1.25);
    const top=[...d.rows].sort((a,b)=>b.value-a.value)[0],peak=d.series.reduce((a,b)=>a.value>b.value?a:b);
    let dip=null;for(let i=1;i<d.series.length;i++){const delta=(d.series[i].value/d.series[i-1].value-1)*100;if(!dip||delta<dip.delta)dip={...d.series[i],delta};}
    const anomaly=cfg.story==='anomaly',negative=dip&&dip.delta<0;
    const fade=scene===0?1:Math.min(1,(t-start)/.25);ctx.save();ctx.globalAlpha=Math.max(0,fade);ctx.translate(0,12*(1-p));
    if(scene===0){
      text(cfg.tag,64,142,16,accent,600);fit(cfg.title,64,225,48,820);text(d.period+'  ·  '+d.rows.length+' 个区域的销售故事',66,275,21,'#bfc2dc');
      round(64,331,4,68,2,accent);text('每一个数字，都有下一步的线索。',86,358,20,'#e0def2');text('SAC SALES ANALYSIS',86,389,12,'#8e94b6',600);
      for(let i=0;i<7;i++)round(671+i*28,420-(i%3+1)*25*p,16,(i%3+1)*25*p,4,accent+(i%2?'66':'aa'));
    }else if(scene===1){
      const title=anomaly?'先看全局，再定位变化':cfg.story==='highlights'?'三个数字，抓住关键表现':cfg.story==='overview'?'整体表现，正在变得清晰':'销售规模与增长，一起看';
      fit(title,52,110,30,850);text('01  /  THE KEY NUMBERS',52,145,12,accent,600);
      const highlight=cfg.story==='highlights',main=anomaly?(negative?dip.delta:0):highlight?peak.value:d.total;
      text(anomaly?'最大月度回落':highlight?'单月营收峰值':'总营收',60,226,18,'#b7bdd8');text((main*p).toFixed(2)+(anomaly?'%':' M'),54,320,82,anomaly?'#ffb980':accent,600);
      text(anomaly?(negative?dip.name+' · 对比前一月':'所选时段未出现月度回落'):highlight?peak.name+' · USD':'USD · '+d.period,60,356,17,'#aeb6d6');
      line(540,194,540,402,'#ffffff20');text('平均增长率',591,222,17,'#b7bdd8');text('+'+(d.growth*p).toFixed(2)+'%',590,277,42,'#66e0b3',600);text('营收最高区域',591,335,17,'#b7bdd8');text(top.name,591,377,27,'#fff',600);
    }else{
      const isRegion=scene===2?cfg.order==='region':cfg.order!=='region';
      if(isRegion){
        fit(cfg.story==='highlights'?'谁在领跑销售增长？':'区域对比，找到营收主力',52,102,30,850);text('02  /  REVENUE BY REGION',52,133,12,accent,600);
        text('$'+(top.value*p).toFixed(2)+'M',688,108,34,accent,600);text(top.name+' · 领先区域',688,135,13,'#bac1dc');
        const rows=[...d.rows].sort((a,b)=>b.value-a.value),max=top.value;
        rows.forEach((r,i)=>{const y=178+i*51,q=ease((t-start-.10*i)/1.45);text(r.name,54,y+21,15,'#c8cbe1');round(245,y,570,29,5,'#ffffff08');round(245,y,Math.max(0.1,480*(r.value/max)*q),29,5,i===0?accent:'#6487e9');text((r.value*q).toFixed(2)+' M',260+480*(r.value/max)*q,y+21,16,'#fff',600);});
        text(top.name+' 贡献 '+(top.value/d.total*100).toFixed(1)+'% 的营收',54,471,18,'#d4d7ea');
      }else{
        fit(anomaly?'把变化放回时间轴':cfg.story==='highlights'?'峰值时刻，值得被看见':'月度趋势，看见增长节奏',52,102,30,850);text('03  /  MONTHLY REVENUE',52,133,12,accent,600);
        text('$'+(peak.value*p).toFixed(2)+'M',719,108,34,accent,600);text(peak.name+' · 峰值营收',719,135,13,'#bac1dc');
        const left=90,right=865,topY=183,bottom=400,max=d.max*1.12,pts=d.series.map((v,i)=>({x:left+(right-left)*(d.series.length===1?.5:i/(d.series.length-1)),y:bottom-v.value/max*(bottom-topY),v}));
        for(let i=0;i<4;i++){const y=bottom-i*(bottom-topY)/3;line(left,y,right,y,'#ffffff13');text((max*i/3).toFixed(1)+'M',42,y+5,12,'#818eaf');}
        const reveal=ease((t-start)/2),n=(pts.length-1)*reveal;ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);for(let i=1;i<pts.length;i++){const q=Math.min(1,Math.max(0,n-(i-1)));if(q<=0)break;ctx.lineTo(pts[i-1].x+(pts[i].x-pts[i-1].x)*q,pts[i-1].y+(pts[i].y-pts[i-1].y)*q);}ctx.strokeStyle=accent;ctx.lineWidth=4;ctx.stroke();
        pts.forEach((pt,i)=>{text(pt.v.name.slice(0,3),pt.x-11,bottom+28,12,'#abb5d4');if(i<=n){const focus=anomaly&&negative&&pt.v.i===dip.i;ctx.beginPath();ctx.arc(pt.x,pt.y,focus?7:5,0,Math.PI*2);ctx.fillStyle=focus?'#ffb980':accent;ctx.fill();if(focus){round(pt.x-58,pt.y-54,116,32,8,'#68473b');text(dip.delta.toFixed(1)+'% MoM',pt.x-47,pt.y-32,15,'#ffd5aa',600);}}});
        fit(anomaly?(negative?dip.name+' 回落 '+Math.abs(dip.delta).toFixed(1)+'%，值得进一步分析':'当前所选时段未出现月度回落'):peak.name+' 达到峰值 $'+peak.value.toFixed(2)+'M，观察持续增长机会',54,471,19,850,'#d4d7ea',400);
      }
    }
    ctx.restore();line(40,500,920,500,'#ffffff15');text(t>=10.5?cfg.ending:'SAC 销售分析报表 · 模拟数据',42,526,12,'#b6b7cf');text('0'+(scene+1)+' / 04',866,526,12,'#aaaac9');round(0,536,Math.max(1,time/cfg.duration*960),4,0,accent);
  }
  function mount(){cancelAnimationFrame(raf);last=performance.now();let painted=-1;document.querySelectorAll('[data-video-seek]').forEach(input=>input.oninput=()=>{seconds=Number(input.value);if(seconds>=config.duration)playing=false;});function frame(now){const canvases=document.querySelectorAll('[data-video-canvas]');if(!canvases.length||!config){playing=false;return;}if(playing)seconds=Math.min(config.duration,seconds+Math.min(.1,(now-last)/1000));last=now;if(seconds>=config.duration)playing=false;if(painted!==seconds){canvases.forEach(c=>paint(c,seconds,config));painted=seconds;}document.querySelectorAll('[data-video-seek]').forEach(el=>el.value=seconds);document.querySelectorAll('[data-video-time]').forEach(el=>el.textContent='00:'+String(Math.floor(seconds)).padStart(2,'0')+' / 00:'+config.duration);document.querySelectorAll('[data-video-play],.sv-screen-play').forEach(el=>el.textContent=playing?'Ⅱ':seconds>=config.duration?'↺':'▶');raf=requestAnimationFrame(frame);}raf=requestAnimationFrame(frame);}
  return {render:markup,mount,refresh,closePreview,getConfig:()=>config,getSnapshot:()=>config?.data,actions:{'video-story':el=>{chosen=el.dataset.id;refresh();},'video-generate':generate,'video-play':()=>{if(seconds>=config.duration)seconds=0;playing=!playing;},'video-restart':()=>{seconds=0;playing=true;},'video-preview':preview,'video-edit':edit,'video-share':share,'video-download':download,'video-copy':copy}};
})();
