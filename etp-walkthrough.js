// A project walkthrough grounded in the existing ETP case and contribution record.
(() => {
  const steps = ['decision', 'scope', 'prototype', 'delivery'];
  let current = 0;
  const render = zh => {
    const t = (en, cn) => zh ? cn : en;
    const labels = [t('Decision', '业务问题'), t('Scope', '范围取舍'), t('Prototype', '原型验证'), t('Delivery', '协作交付')];
    const titles = [
      t('Start with a channel brand manager’s decision.', '先看渠道品牌经理要作什么决定。'),
      t('Turn the direction into a focused PoC.', '把业务方向收敛成一个可评审的 PoC。'),
      t('Use an AI-assisted prototype to make requirements inspectable.', '用 AI 原型把需求和验收条件具体化。'),
      t('Coordinate delivery and identify the next validation step.', '推动团队交付，再明确下一轮验证。')
    ];
    const card = (label, headline, detail) => `<div class="etp-work-card"><span>${label}</span><strong>${headline}</strong><p>${detail}</p></div>`;
    const visuals = [
      `<div class="etp-work-grid">${card(t('User role', '用户角色'), t('Channel brand manager', '渠道品牌经理'), t('Manage one brand across several sales channels.', '负责一个品牌在几个销售渠道的经营。'))}${card(t('Current decision', '眼前决定'), t('Where to invest next', '下一轮钱和资源投哪里'), t('Decide which channels and products need more investment, a revised strategy or a stop.', '决定哪些渠道和商品该增加、减少或停止投入，以及如何调整策略。'))}${card(t('ETP value', 'ETP 的价值'), t('Diagnose · inspect evidence · compare', '诊断、查证据、比较方案'), t('Bring performance, brand evidence and assumptions together to explain the choice.', '把经营表现、品牌依据和假设放在一起，帮助经理解释自己的选择。'))}</div>`,
      `<div class="etp-scope-path"><span>${t('Diagnosis', '业务诊断')}</span><b>→</b><span>${t('Brand evidence', '品牌证据')}</span><b>→</b><span>${t('Compare scenarios', '情景比较')}</span><b>→</b><span>${t('Human review', '人工评审')}</span></div><div class="etp-work-grid etp-two-columns">${card(t('PoC focus', 'PoC 范围'), t('A decision people can review', '能解释选择的完整任务'), t('Keep evidence, assumptions and alternatives together in the review.', '让来源、假设与备选方案在同一任务中可查、可比较。'))}${card(t('My product work', '我的产品工作'), t('Define scope and priority with PM & Engineering', '与 PM、工程明确范围和优先级'), t('Make the user decision and required capabilities concrete enough for engineering review.', '把用户决定和能力需求写清，支持工程评审与范围协调。'))}</div>`,
      `<div class="etp-prototype-path"><span>${t('Review evidence', '查看证据')}</span><b>→</b><span>${t('Adjust a scenario', '调整情景')}</span><b>→</b><span>${t('Compare results', '比较结果')}</span><b>→</b><span>${t('Save a review draft', '保存待评审草稿')}</span></div><div class="etp-work-grid">${card('Agent', t('Explain & suggest', '解释与建议'), t('Refer to the relevant inputs and assumptions.', '关联相应输入与假设。'))}${card(t('Calculation tools', '计算工具'), t('Verifiable numbers', '可核查的数值'), t('Input snapshots and calculation versions identify what the result means.', '用输入快照和计算版本说明结果依据。'))}${card(t('Authorized reviewer', '有权限的评审者'), t('Review & decide', '审核与决定'), t('A saved draft still needs business review and approval.', '保存草稿后，仍需业务审核与批准。'))}</div>`,
      `<div class="etp-work-grid">${card(t('Me · project & UX lead', '我 · 项目与 UX 负责人'), t('Scenario, prototype & coordination', '场景、原型与范围协调'), t('Clarify requirements, direct the AI-assisted prototype and support review.', '具体化需求，指导 AI 原型，支持评审与交付。'))}${card('PM', t('Business & customer needs', '业务问题与客户需求'), t('Work together on the business task, feedback and priorities.', '共同梳理业务任务、客户反馈与优先级。'))}${card('Engineering', t('Tools, runtime & integration', '计算、运行与集成'), t('Own backend implementation, calculation tools and Agent runtime.', '负责后端、计算工具与 Agent 运行时。'))}</div><div class="etp-result-row"><span>${t('Team output', '团队交付')}<strong>${t('Demonstrable PoC', '可演示的 PoC')}</strong></span><span>The Great Developer 2026<strong>${t('Second Runner-Up', '团队季军')}</strong></span><span>${t('Next validation', '下一轮验证')}<strong>${t('Source · assumption · choice', '找到来源、识别假设、解释选择')}</strong></span></div>`
    ];
    const artifacts = [
      t('Artifacts: use case, decision inputs and PoC priorities.', '对应产物：业务场景、决策输入、PoC 范围与优先级。'),
      t('Artifacts: evidence package with cases, excerpts, original documents, sources and applicability limits.', '对应产物：案例、摘录、原始文档，以及来源和适用边界的证据资料包。'),
      t('Artifacts: interactive prototype, data context, capability gaps and review requirements.', '对应产物：交互原型、数据上下文、能力缺口与验收要求。'),
      t('Artifacts: team PoC, customer-representative feedback and questions for the next review.', '对应产物：团队 PoC、客户代表反馈与下一轮验证问题。')
    ];
    const lines = [
      t('As the project and UX lead, I worked with PM to clarify the manager’s decision, inputs and evidence, then made the task concrete for Engineering.', '我作为项目和 UX 负责人，与 PM 把经理要作的决定、输入和证据讲清，再把任务具体化，供工程讨论。'),
      t('I helped narrow the direction into diagnosis, evidence, scenario comparison and human review, and organized sources and applicability limits for the team.', '我参与把方向收敛到诊断、证据、情景比较和人工评审，并整理来源与适用边界，支持团队作范围取舍。'),
      t('I directed the AI-assisted prototype and made inputs, result versions and review states explicit. Engineers owned the backend, runtime and integration.', '我指导 AI 辅助原型，把输入、结果版本和评审状态讲清楚。后端、运行时和集成由工程负责。'),
      t('I coordinated scope and prototype delivery across the five-person team, reviewed the value proposition with customer representatives, and identified what still needed validation.', '我协调五人团队的范围与原型交付，与客户代表检验价值主张，再梳理下一轮需要验证的问题。')
    ];
    return `<section class="ff-walkthrough etp-walkthrough" aria-labelledby="etp-walkthrough-title" data-language="${zh ? 'zh' : 'en'}"><div class="ff-heading"><h3 id="etp-walkthrough-title">${t('Earn the Price · Product responsibilities', 'Earn the Price · 我承担的产品工作')}</h3><span>${t('Project & UX lead', '项目与 UX 负责人')}</span></div><div class="ff-tabs" role="tablist" aria-label="${t('ETP product responsibilities', 'ETP 产品职责讲述')}">${steps.map((step, i) => `<button type="button" id="etp-tab-${step}" role="tab" data-etp-step="${i}" aria-selected="${current === i}" aria-controls="etp-panel-${step}" tabindex="${current === i ? 0 : -1}"><span>0${i + 1}</span>${labels[i]}</button>`).join('')}</div>${steps.map((step, i) => `<div class="ff-panel etp-panel" id="etp-panel-${step}" role="tabpanel" aria-labelledby="etp-tab-${step}" tabindex="0" ${current === i ? '' : 'hidden'}><h4>${titles[i]}</h4><div class="ff-visual">${visuals[i]}</div><p class="etp-artifact-note">${artifacts[i]}</p><p class="ff-judgment etp-speaking">${lines[i]}</p></div>`).join('')}<p class="ff-sample-note">${t('My responsibilities were project and UX leadership, with defined product tasks. Customer adoption and financial impact still need validation.', '我的角色是项目与 UX 负责人，承担明确的产品工作；客户采用和财务收益仍需验证。')}</p></section>`;
  };
  const select = (index, focus = false) => {
    const root = document.querySelector('.etp-walkthrough');
    if (!root || index < 0 || index >= steps.length) return;
    current = index;
    root.querySelectorAll('[data-etp-step]').forEach((tab, i) => { tab.setAttribute('aria-selected', String(i === index)); tab.tabIndex = i === index ? 0 : -1; if (i === index && focus) tab.focus({preventScroll:true}); });
    root.querySelectorAll('.etp-panel').forEach((panel, i) => { panel.hidden = i !== index; });
    if (window.innerWidth > 700) root.querySelector('.etp-panel:not([hidden])').scrollIntoView({block:'nearest', behavior:'instant'});
  };
  document.addEventListener('click', event => { const tab = event.target.closest('[data-etp-step]'); if (tab) select(Number(tab.dataset.etpStep)); });
  document.addEventListener('keydown', event => { const tab = event.target.closest('[data-etp-step]'); if (!tab || !['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return; event.preventDefault(); const index = Number(tab.dataset.etpStep); select(event.key === 'Home' ? 0 : event.key === 'End' ? 3 : (index + (event.key === 'ArrowLeft' ? 3 : 1)) % 4, true); });
  window.ETPWalkthrough = {render, reset: () => { current = 0; }};
})();
