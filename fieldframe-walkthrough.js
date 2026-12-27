// Four views of the same illustrative task, shared by the portfolio editions.
(() => {
  const steps = ['task', 'capability', 'exception', 'receipt'];
  let current = 0;
  const render = zh => {
    const t = (en, cn) => zh ? cn : en;
    const labels = [t('Task', '任务'), t('Capability', '能力'), t('Exception', '异常'), t('Receipt', '回执')];
    const titles = [
      t('Turn replenishment intent into a task.', '把补货目标变成可执行的任务。'),
      t('Check the service before releasing the task.', '先匹配搬运能力，再下达任务。'),
      t('Arrival still needs a verified handoff.', '机器人到站，还要核验交接。'),
      t('Retain the receipt while SAP is unavailable.', '写回中断时，保留已发生的收货。')
    ];
    const judgments = [
      t('Business approval, warehouse release and receipt belong to different owners.', '业务批准、仓库下达、现场收货，分别由对应角色确认。'),
      t('Start with AMR / Fleet for tote transport; people pick individual garments.', '固定工位的料箱运输先用 AMR／Fleet，单件服装由人拣选。'),
      t('A wrong reference blocks receipt. Correct it, then independently check the goods.', '指认错误就暂停交接；纠正后，仍要独立核对实物。'),
      t('Retry the receipt event with the same ID; keep the completed transfer recorded.', '用同一个事件 ID 重试写回，保留已完成的搬运记录。')
    ];
    const cues = [
      t('“The original request is 240 units. The first wave is 180, with 60 deferred. I use the first 10-unit tote to explain the warehouse handoff.”', '“原计划 240 件，依据现场运力确认首批 180 件、60 件延期。我用首箱 10 件说明仓库交接。”'),
      t('“The tote weighs 18 kg. I check load, area and service first; Fleet later selects and schedules the robot.”', '“这箱重 18 kg。我先检查载荷、区域和服务是否匹配；具体车辆与路线由 Fleet 决定。”'),
      t('“The task expects T-104, but the operator selected T-108. Arrival cannot establish that the correct goods were delivered.”', '“任务要求 T-104，现场却选中了 T-108。车到了，不能证明正确的货已经交付。”'),
      t('“The operator has received the tote, but SAP has not acknowledged it. I preserve the local fact and retry only the business update.”', '“现场已经收了这箱，但 SAP 尚未确认。我保留收货事实，只重试业务写回。”')
    ].map(text => text.replace(/[“”]/g, ''));
    const task = `<div class="ff-task-visual">
      <div class="ff-request"><span class="ff-small">SAP-REQ-240</span><strong class="ff-big">180 <small>${t('units', '件')}</small></strong><span>${t('Approved first wave · 60 units deferred', '已批准首批 · 60 件延期')}</span><div class="ff-tote-dots" aria-label="${t('First tote: 10 units; remaining: 170 units', '首箱 10 件，剩余 170 件')}"><b>10</b><span>${t('First tote · remaining 170 units', '首箱 · 剩余 170 件')}</span></div></div>
      <span class="ff-flow-arrow" aria-hidden="true">→</span>
      <div class="ff-transfer"><span class="ff-small">WT-4821 · ${t('First tote', '首箱任务')}</span><strong>T-104 <span>10 ${t('units', '件')}</span></strong><div class="ff-route"><span>Zone A</span><span aria-hidden="true">→</span><b>P-01</b></div><div class="ff-task-meta"><span>SKU · DJ-NAVY-M</span><span>${t('Cutoff', '截止')} · 16:00</span></div></div>
    </div><div class="ff-owner-chain"><span>${t('Business owner · approve', '业务负责人 · 批准')}</span><span>→</span><span>${t('Warehouse · release', '仓库协调员 · 下达')}</span><span>→</span><span>${t('Operator · verify', '操作员 · 核验')}</span></div>`;
    const capability = `<div class="ff-capability-visual"><div class="ff-requirement"><span class="ff-small">${t('Required', '任务要求')}</span><strong>18 kg</strong><span>Zone A · Move tote</span></div><div class="ff-service-list" role="list" aria-label="${t('Sample service comparison', '示例搬运服务比较')}">
      <div class="ff-service ff-eligible" role="listitem"><b>Fleet A</b><span>50 kg · Zone A</span><strong>✓ ${t('Matches', '匹配')}</strong></div>
      <div class="ff-service" role="listitem"><b>${t('Small carrier', '小型搬运车')}</b><span>10 kg · Zone A</span><strong>× ${t('Load limit', '载荷不足')}</strong></div>
      <div class="ff-service" role="listitem"><b>Fleet B</b><span>80 kg · Zone B</span><strong>× ${t('Wrong area', '区域不符')}</strong></div>
    </div></div><div class="ff-owner-chain"><span>${t('Warehouse checks the service', '仓库检查搬运服务')}</span><span>→</span><span>${t('Fleet assigns the robot', 'Fleet 分配车辆')}</span></div>`;
    const exception = `<div class="ff-exception-visual"><figure class="ff-site"><img src="etp-fieldframe-joule-work/assets/warehouse-handoff-640.webp" alt="${t('Illustrated AMR and tote at station P-01', 'AMR、料箱和 P-01 工位的场景示意')}" width="640" height="360"><figcaption>P-01 · ${t('Arrival reported', '已报告到站')}</figcaption></figure><div class="ff-reference"><div><span>${t('Task expects', '任务要求')}</span><strong>T-104</strong></div><div class="ff-wrong"><span>${t('Operator selected', '现场选中')}</span><strong>T-108</strong></div><p class="ff-blocked">× ${t('Receipt blocked', '暂停交接')}</p></div></div><div class="ff-check-chain"><span>${t('Correct reference', '纠正指认')}</span><span>→</span><span>${t('Scan label', '扫码／标签')}</span><span>→</span><span>SKU + ${t('quantity', '数量')}</span><span>→</span><span>${t('Human receipt', '人工收货')}</span></div>`;
    const receipt = `<div class="ff-receipt-visual"><div class="ff-local-receipt"><span class="ff-small">${t('Local receipt', '本地收货记录')}</span><span class="ff-receipt-check" aria-hidden="true">✓</span><strong>T-104 · 10 ${t('units', '件')}</strong><span>CHECK-P01-01</span></div><span class="ff-flow-arrow" aria-hidden="true">→</span><div class="ff-sap-receipt"><span class="ff-small">${t('Business update', '业务写回')}</span><strong>SAP · ${t('Pending sync', '待同步')}</strong><span>${t('Reuse CHECK-P01-01 on retry', '重试沿用 CHECK-P01-01')}</span><div class="ff-progress"><b></b></div><p>${t('After acknowledgment: 10 / 180 units', 'SAP 确认后：10 / 180 件')}<br><span>${t('Remaining 170 units stay open', '剩余 170 件继续履行')}</span></p></div></div>`;
    const visuals = [task, capability, exception, receipt];
    return `<section class="ff-walkthrough" aria-labelledby="ff-walkthrough-title" data-language="${zh ? 'zh' : 'en'}">
      <div class="ff-heading"><h3 id="ff-walkthrough-title">${t('One task, from intent to receipt', '一项任务，从业务到现场')}</h3><span>${t('Interactive concept', '交互概念')}</span></div>
      <div class="ff-tabs" role="tablist" aria-label="${t('FieldFrame walkthrough', 'FieldFrame 四步讲述')}">${steps.map((step, i) => `<button type="button" id="ff-tab-${step}" role="tab" data-ff-step="${i}" aria-selected="${i === current}" aria-controls="ff-panel-${step}" tabindex="${i === current ? 0 : -1}"><span>0${i + 1}</span>${labels[i]}</button>`).join('')}</div>
      ${steps.map((step, i) => `<div class="ff-panel" id="ff-panel-${step}" role="tabpanel" aria-labelledby="ff-tab-${step}" tabindex="0" ${i === current ? '' : 'hidden'}><h4>${titles[i]}</h4><div class="ff-visual">${visuals[i]}</div><p class="ff-judgment">${judgments[i]}</p><div class="ff-panel-footer"><p class="ff-speaking">${cues[i]}</p><button type="button" class="ff-open-prototype" data-artifact="field-${step}">${t('Open this prototype scene', '查看这一段原型')} <span aria-hidden="true">↗</span></button></div></div>`).join('')}
      <p class="ff-sample-note">${t('Sample data · no live robot, Fleet or SAP connection.', '示例数据 · 尚未连接真实机器人、Fleet 或 SAP。')}</p>
    </section>`;
  };
  const select = (index, focus = false) => {
    const root = document.querySelector('.ff-walkthrough');
    if (!root || index < 0 || index >= steps.length) return;
    current = index;
    root.querySelectorAll('[data-ff-step]').forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      if (i === index && focus) tab.focus({preventScroll: true});
    });
    root.querySelectorAll('.ff-panel').forEach((panel, i) => { panel.hidden = i !== index; });
    if (window.innerWidth > 700) root.querySelector('.ff-panel:not([hidden])').scrollIntoView({block:'nearest', behavior:'instant'});
  };
  document.addEventListener('click', event => {
    const tab = event.target.closest('[data-ff-step]');
    if (tab) select(Number(tab.dataset.ffStep));
  });
  document.addEventListener('keydown', event => {
    const tab = event.target.closest('[data-ff-step]');
    if (!tab || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const index = Number(tab.dataset.ffStep);
    select(event.key === 'Home' ? 0 : event.key === 'End' ? 3 : (index + (event.key === 'ArrowLeft' ? 3 : 1)) % 4, true);
  });
  window.FieldFrameWalkthrough = {render, reset: () => { current = 0; }};
})();
