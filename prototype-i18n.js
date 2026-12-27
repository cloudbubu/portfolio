// Translate display text while retaining task state, identifiers and form values.
(() => {
  const glossary = window.PROTOTYPE_ZH || {};
  let language = new URL(location.href).searchParams.get('lang') === 'zh' ? 'zh' : 'en';
  const originals = new WeakMap(), attributes = new WeakMap();
  const skip = 'script,style,textarea,[contenteditable=true],pre,code,[data-prototype-language],[data-user-authored]';
  function chinese(value) {
    if (Object.hasOwn(glossary, value)) return glossary[value];
    const patterns = [
      [/^(\d+) comments?$/, m => m[1]+' 条评论'], [/^(\d+) insights?$/, m => m[1]+' 条洞察'],
      [/^(\d+) cells?$/, m => m[1]+' 个单元格'], [/^(\d+) members?$/, m => m[1]+' 位成员'],
      [/^(\d+) negative$/, m => m[1]+' 条负面评论'], [/^Show all (\d+)$/, m => '显示全部 '+m[1]+' 条'],
      [/^(\d+) units?$/, m => m[1]+' 件'], [/^\/ (\d+) units$/, m => '/ '+m[1]+' 件'],
      [/^(\d+) of (\d+) totes verified\. (\d+) units remain\.$/, m => '已核验 '+m[1]+'/'+m[2]+' 箱，剩余 '+m[3]+' 件。'],
      [/^Site fleet A meets the sample load, area and service requirements\. Warehouse release is still pending\.$/, () => '现场车队 A 符合示例的载荷、区域和服务要求，仍待仓库下达。'],
      [/^Reference changed to (T-\d+)\. The previous check and draft are invalidated; repeat the independent label check\.$/, m => '指认已改为 '+m[1]+'。原核验和草稿已失效，请重新独立核对标签。'],
      [/^Translated from (.+)$/, m => '译自 '+(glossary[m[1]]||m[1])],
      [/^Q([1-4]) (\d{4})$/, m => m[2]+' 年第 '+m[1]+' 季度'],
      [/^(\d{4})\.Q([1-4])$/, m => m[1]+' 年第 '+m[2]+' 季度'],
      [/^(\d+) days? ago$/, m => m[1]+' 天前'],
      [/^Sources: (\d+)$/, m => '来源：'+m[1]+' 项'],
      [/^(California|Nevada|Oregon) (.+%)$/, m => chinese(m[1])+' '+m[2]],
      [/^(\d+) units in task record · (.+)$/, m => '任务记录 '+m[1]+' 件 · '+m[2]],
      [/^Today (.+)$/, m => '今天 '+m[1]], [/^([A-Z][a-z]+) · (Negative|Neutral|Positive)$/, m => m[1]+' · '+chinese(m[2])]
    ];
    for (const [pattern, format] of patterns) { const match = value.match(pattern); if (match) return format(match); }
    if (/^\(.+\)$/.test(value)) return '('+chinese(value.slice(1,-1))+')';
    if (/^[→·] /.test(value)) return value.slice(0,2)+chinese(value.slice(2));
    if (value.includes(' · ')) return value.split(' · ').map(chinese).join(' · ');
    return value;
  }
  function nodeText(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (!node.textContent.trim() || node.parentElement?.closest(skip)) return;
      const previous = originals.get(node), source = previous && node.textContent === previous.rendered ? previous.source : node.textContent;
      const key = source.trim(), rendered = language === 'zh' ? source.replace(key, chinese(key)) : source;
      originals.set(node, {source, rendered}); if (node.textContent !== rendered) node.textContent = rendered;
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      if (node.matches(skip) && node.tagName !== 'TEXTAREA') return;
      const saved = attributes.get(node) || {};
      for (const key of ['aria-label', 'title', 'alt', 'placeholder']) {
        if (!node.hasAttribute(key)) continue;
        const value = node.getAttribute(key), previous = saved[key], source = previous && value === previous.rendered ? previous.source : value;
        const rendered = language === 'zh' ? chinese(source) : source;
        saved[key] = {source, rendered}; if (value !== rendered) node.setAttribute(key, rendered);
      }
      attributes.set(node, saved); if (node.tagName !== 'TEXTAREA') [...node.childNodes].forEach(nodeText);
    }
  }
  function toggleButton() {
    const host = document.querySelector('#demo-main .bar-actions') || document.querySelector('[role=toolbar]');
    if (!host) return;
    let button = host.querySelector('[data-prototype-language]');
    if (!button) { button = document.createElement('button'); button.type = 'button'; button.dataset.prototypeLanguage = ''; button.style.cssText = 'font:inherit;font-size:13px;min-height:32px;padding:5px 9px;border:1px solid #b5bcca;border-radius:8px;background:#fff;color:#24344e;cursor:pointer'; host.append(button); }
    button.textContent = language === 'zh' ? 'EN' : '中文'; button.setAttribute('aria-label', language === 'zh' ? '切换为英文' : 'Switch to Chinese');
  }
  function apply() { nodeText(document.documentElement); toggleButton(); window.PrototypeLinks?.sync(); }
  function setLanguage(next) {
    language = next; window.portfolioLanguage = next; document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
    const url = new URL(location.href); url.searchParams.set('lang', next); history.replaceState(null, '', url.href);
    apply(); document.dispatchEvent(new CustomEvent('prototype-language-change', {detail:{language:next}}));
  }
  let queued = false;
  const observer = new MutationObserver(() => { if (queued) return; queued = true; queueMicrotask(() => { queued = false; observer.disconnect(); apply(); observer.observe(document.documentElement, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:['aria-label','title','alt','placeholder']}); }); });
  document.addEventListener('click', event => { if (event.target.closest('[data-prototype-language]')) setLanguage(language === 'zh' ? 'en' : 'zh'); });
  window.PrototypeI18n = {text:value => language === 'zh' ? chinese(String(value)) : String(value), url:path => window.PrototypeLinks?.url(path) || path, setLanguage, get language(){return language;}};
  setLanguage(language); observer.observe(document.documentElement, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:['aria-label','title','alt','placeholder']});
})();
