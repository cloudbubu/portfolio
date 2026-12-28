// A project walkthrough grounded in the existing ETP case and contribution record.
(() => {
  const steps = ['decision', 'scope', 'prototype', 'delivery'];
  let current = 0;
  const render = zh => {
    const t = (en, cn) => zh ? cn : en;
    const labels = [t('Decision', '业务问题'), t('Scope', '范围取舍'), t('Prototype', '原型验证'), t('Delivery', '协作交付')];
    const titles = [
      t('Does the top seller deserve more investment next season?', '销量第一，下一季就该加投吗？'),
      t('Turn the direction into a focused PoC.', '把业务方向收敛成一个可评审的 PoC。'),
      t('Use an AI-assisted prototype to make requirements inspectable.', '用 AI 原型把需求和验收条件具体化。'),
      t('Review together, then carry feedback into the next iteration.', '共同评审，把反馈带进下一轮。')
    ];
    const card = (label, headline, detail) => `<div class="etp-work-card"><span>${label}</span><strong>${headline}</strong><p>${detail}</p></div>`;
    const visuals = [
      `<div class="etp-work-grid">${card(t('Illustrative scenario', '假设情境'), t('Snowflying’s head of brand operations', '雪中飞品牌运营总监'), t('Sales recommends investing more in the best-selling item next season.', '销售团队建议：这款商品卖得最好，下一季继续加投。'))}${card(t('Current decision', '眼前决定'), t('Approve more investment?', '批准继续加投吗？'), t('Review profitability and sell-through at SKU-store level before increasing, reducing or exiting investment.', '把单品单店的盈利与售罄一起看，再判断投入应增加、减少还是退出。'))}${card(t('ETP value', 'ETP 的价值'), t('Brand value + operating evidence', '品牌价值 + 经营证据'), t('One review produces a sourced, conditional operating plan for human confirmation.', '同一次评审，形成有依据、有条件、由人确认的经营方案。'))}</div>`,
      `<div class="etp-scope-path"><span>${t('Diagnosis', '业务诊断')}</span><b>→</b><span>${t('Brand evidence', '品牌证据')}</span><b>→</b><span>${t('Compare profit & sell-through', '比较利润与售罄')}</span><b>→</b><span>${t('Human review', '人工评审')}</span></div><div class="etp-work-grid etp-two-columns">${card(t('PoC focus', 'PoC 范围'), t('An operating plan people can review', '能核对依据和条件的经营方案'), t('Review brand evidence, operating results and scenario assumptions together using synthetic demo data.', '用合成数据演示，将品牌证据、经营结果与情景假设放在同一次评审。'))}${card(t('My product work', '我的产品工作'), t('Turn feedback into requirements and acceptance', '把客户提醒变成需求与验收'), t('Define the review inputs, evidence conditions, comparison measures and hard constraints with the team.', '与团队明确评审输入、证据适用条件、比较指标和硬约束。'))}</div>`,
      `<div class="etp-prototype-path"><span>${t('Review evidence', '查看证据')}</span><b>→</b><span>${t('Adjust a scenario', '调整情景')}</span><b>→</b><span>${t('Compare profit & sell-through', '比较利润与售罄')}</span><b>→</b><span>${t('Save a review draft', '保存待评审草稿')}</span></div><div class="etp-work-grid">${card('Agent', t('Explain & suggest', '解释与建议'), t('Organize explanations and suggestions; changed sources require a new comparison.', '组织解释和建议；来源变化后，重新比较。'))}${card(t('Calculation tools', '计算工具'), t('Verifiable numbers', '可核查的数值'), t('Input snapshots and calculation versions identify what the result means.', '用输入快照和计算版本说明结果依据。'))}${card(t('Authorized reviewer', '有权限的评审者'), t('Review & decide', '审核与决定'), t('Check the evidence and conditions, confirm the plan, and retain revision and saving.', '核对依据与条件，确认方案，并保留修订与保存。'))}</div>`,
      `<div class="etp-work-grid">${card(t('Prototype review', '原型评审'), t('Make the discussion concrete', '把讨论落到具体任务'), t('Bring the prototype and open review questions into team discussion.', '把原型和待确认的评审问题带进团队讨论。'))}${card(t('Engineering discussion', '工程协作'), t('Check data and tool constraints', '确认数据与工具约束'), t('Discuss feasibility and implementation conditions with Engineering.', '与工程讨论可行性和实现条件。'))}${card(t('Feedback follow-through', '反馈整理'), t('Prepare the next validation step', '明确下一轮验证'), t('Use customer feedback and review findings to refine the next iteration.', '结合客户反馈与评审发现，调整下一轮。'))}</div><div class="etp-result-row"><span>${t('Team output', '团队交付')}<strong>${t('Demonstrable PoC', '可演示的 PoC')}</strong></span><span>${t('Next step', '下一步')}<strong>${t('Customer pilot validation', '客户试点验证')}</strong></span></div>`
    ];
    const artifacts = [
      t('Artifacts: investment decision scenario, SKU-store review requirements and PoC scope.', '对应产物：加投决策场景、单品单店评审要求与 PoC 范围。'),
      t('Artifacts: evidence package with cases, excerpts, original documents, sources and applicability limits.', '对应产物：案例、摘录、原始文档，以及来源和适用边界的证据资料包。'),
      t('Artifacts: interactive prototype, data context, capability gaps and review requirements.', '对应产物：交互原型、数据上下文、能力缺口与验收要求。'),
      t('Artifacts: team PoC, customer-representative feedback and questions for the next review.', '对应产物：团队 PoC、客户代表反馈与下一轮验证问题。')
    ];
    const lines = [
      t('I turned the customer reminder into review requirements: profitability and sell-through at SKU-store level, considered alongside brand evidence before approving investment.', '我把客户提醒转成评审要求：先看清单品单店的盈利与售罄，再和品牌依据一起决定是否加投。'),
      t('I helped define a focused review workflow and organized sources and applicability conditions for team review.', '我参与明确首版评审流程，整理来源与适用条件，让需求、范围和验收能具体讨论。'),
      t('I used the AI-assisted prototype to make evidence, assumptions, comparison results and human confirmation inspectable. Changed sources require a new comparison; hard constraints remain binding.', '我用 AI 原型把证据、假设、比较结果和人工确认讲清。来源变化就重新比较，硬约束不能绕过。'),
      t('I brought the prototype and review questions into team discussion, then refined the work using engineering input and customer feedback. The next step is customer pilot validation.', '我把原型和评审问题带进团队讨论，结合工程意见和客户反馈调整；下一步通过客户试点验证。')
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
