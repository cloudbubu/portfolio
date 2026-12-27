(() => {
  const copy = {
    ...(typeof PORTFOLIO_ZH==='undefined'?{}:PORTFOLIO_ZH),
    ...(typeof ABOUT_ZH==='undefined'?{}:ABOUT_ZH),
    ...(typeof FIELD_FRAME_ZH==='undefined'?{}:FIELD_FRAME_ZH)
  };
  const languageKey='portfolio-language';
  const requestedLanguage=new URLSearchParams(location.search).get('lang');
  let savedLanguage;
  try{savedLanguage=localStorage.getItem(languageKey);}catch{}
  const initialLanguage=['en','zh'].includes(requestedLanguage)?requestedLanguage:(savedLanguage==='zh'?'zh':'en');
  const patterns = [
    [/^(\d+) events?$/, m => m[1]+' 条事件'],
    [/^(T-10[48]) · (old|sample) frame$/, m => m[1]+' · '+(m[2]==='old'?'旧':'样例')+'画面'],
    [/^Preset transcript: (.+)$/, m => '预设转写：'+(copy[m[1]]||m[1])],
    [/^Sample receipt recorded for (.+)\. No warehouse record was changed\.$/, m => '已记录 '+m[1]+' 的样例接收，未改变仓库记录。'],
    [/^Scenario loaded: (.+)\. Environment version (\d+)\.$/, m => '已加载场景：'+({blocked:'通道受阻',clear:'路径畅通',stale:'证据过期',trapped:'无安全路径'})[m[1]]+'。环境版本 '+m[2]+'。'],
    [/^Environment changed at row (\d+), column (\d+)\. Prior route authorization invalidated\.$/, m => '第 '+m[1]+' 行、第 '+m[2]+' 列环境改变，原路径授权已失效。'],
    [/^Safe route checked against environment version (\d+): (\d+) moves\.$/, m => '已核验环境版本 '+m[1]+' 的安全路径，共 '+m[2]+' 次移动。'],
    [/^A (\d+)-move route is clear\. Review the highlighted path, then authorize execution\.$/, m => m[1]+' 次移动的路径畅通。请复核高亮路径，再授权执行。'],
    [/^Human authorization recorded for environment version (\d+)\.$/, m => '已记录环境版本 '+m[1]+' 的人工授权。'],
    [/^Move (\d+): robot at row (\d+), column (\d+)\.$/, m => '移动 '+m[1]+'：机器人位于第 '+m[2]+' 行、第 '+m[3]+' 列。'],
    [/^Row (\d+), column (\d+): (robot|destination|obstacle|open cell)$/, m => '第 '+m[1]+' 行、第 '+m[2]+' 列：'+({robot:'机器人',destination:'目的地',obstacle:'障碍','open cell':'空格'})[m[3]]]
  ];
  function chinese(text){
    const key=text.trim();
    let translated=copy[key];
    if(translated===undefined){for(const [pattern,format] of patterns){const match=key.match(pattern);if(match){translated=format(match);break;}}}
    return translated===undefined?text:text.replace(key,translated);
  }
  // Store source and last render separately so repeated toggles preserve English.
  const originals=new WeakMap(), attributes=new WeakMap();
  window.portfolioLanguage='en';
  function carryLanguage(){
    const onFieldFrame=/\/fieldframe\/(?:index\.html)?$/.test(location.pathname);
    const home=onFieldFrame?new URL('../index.html',location.href):null;
    document.querySelectorAll('a[href]').forEach(link=>{
      const url=new URL(link.href,location.href);
      if(url.origin!==location.origin)return;
      if(link.getAttribute('href')?.startsWith('#'))return;
      const fieldPage=/\/fieldframe\/(?:index\.html)?$/.test(url.pathname);
      const portfolioPage=/(?:^|\/)(?:index|light|personal-preview)\.html$/.test(url.pathname);
      const prototypePage=/\/(?:fieldframe|etp-fieldframe-joule-work|insightloop|datareel)\/(?:[^/]+\.html)?$/.test(url.pathname);
      if(!fieldPage&&!portfolioPage&&!prototypePage&&url.pathname!==home?.pathname)return;
      url.searchParams.set('lang',window.portfolioLanguage);
      link.href=url.href;
    });
  }
  function localizeNode(node){
    if(node.nodeType===Node.TEXT_NODE){
      if(!node.textContent.trim()||node.parentElement?.closest('script,style,[data-language-toggle],#case-content'))return;
      const previous=originals.get(node);
      const source=previous&&node.textContent===previous.rendered?previous.source:node.textContent;
      const rendered=window.portfolioLanguage==='zh'?chinese(source):source;
      originals.set(node,{source,rendered});
      if(node.textContent!==rendered)node.textContent=rendered;
    }else if(node.nodeType===Node.ELEMENT_NODE){
      if(node.matches('script,style,[data-language-toggle],#case-content'))return;
      const saved=attributes.get(node)||{};
      for(const key of ['aria-label','title','alt']){
        if(!node.hasAttribute(key))continue;
        const value=node.getAttribute(key),previous=saved[key];
        const source=previous&&value===previous.rendered?previous.source:value;
        const rendered=window.portfolioLanguage==='zh'?chinese(source):source;
        saved[key]={source,rendered};
        if(value!==rendered)node.setAttribute(key,rendered);
      }
      attributes.set(node,saved);
      [...node.childNodes].forEach(localizeNode);
    }
  }
  function setLanguage(language){
    window.portfolioLanguage=language;
    try{localStorage.setItem(languageKey,language);}catch{}
    const currentUrl=new URL(location.href);
    if(currentUrl.searchParams.has('lang')){
      currentUrl.searchParams.set('lang',language);
      history.replaceState(null,'',currentUrl.href);
    }
    document.documentElement.lang=language==='zh'?'zh-CN':'en';
    document.querySelectorAll('[data-language-toggle]').forEach(button=>{
      button.innerHTML='<span class="'+(language==='en'?'language-active':'')+'">EN</span><span aria-hidden="true">/</span><span class="'+(language==='zh'?'language-active':'')+'">中文</span>';
      button.setAttribute('aria-label',language==='zh'?'切换为英文':'Switch to Chinese');
    });
    localizeNode(document.body);
    carryLanguage();
    document.dispatchEvent(new CustomEvent('portfolio-language-change',{detail:{language}}));
  }
  document.querySelectorAll('[data-language-toggle]').forEach(button=>button.addEventListener('click',()=>setLanguage(window.portfolioLanguage==='en'?'zh':'en')));
  // Translate dynamic preview output without resetting the underlying interaction.
  const observer=new MutationObserver(records=>{
    for(const record of records){
      if(record.type==='childList')record.addedNodes.forEach(localizeNode);
      else localizeNode(record.target);
    }
    carryLanguage();
  });
  setLanguage(initialLanguage);
  observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','title','alt']});
})();

