// A project walkthrough grounded in the existing ETP case and contribution record.
(() => {
  const steps = ['decision', 'scope', 'prototype', 'delivery'];
  let current = 0;
  const render = zh => {
    const t = (en, cn) => zh ? cn : en;
    const labels = [t('Decision', '业务问题'), t('Scope', '范围取舍'), t('Prototype', '原型验证'), t('Delivery', '协作交付')];
    const titles = [
      t('Does the top seller deserve more investment next season?', '销量第一，下一季就该加投吗？'),
      t('Define the rules for one operating review.', '先把一次经营评审的规则定清楚。'),
      t('Review evidence, adjust, compare, then confirm.', '查依据、调方案、再比较，最后由人确认。'),
      t('Review together, then carry feedback into the next iteration.', '共同评审，把反馈带进下一轮。')
    ];
    const card = (label, headline, detail) => `<div class="etp-work-card"><span>${label}</span><strong>${headline}</strong><p>${detail}</p></div>`;
    const flowStep = (action, detail) => `<span><strong>${action}</strong><small>${detail}</small></span>`;
    const visuals = [
      `<div class="etp-work-grid">${card(t('Illustrative scenario', '假设情境'), t('The best seller: invest more?', '销量最好，就继续加投？'), t('Snowflying’s head of brand operations receives this recommendation from Sales.', '假设你是雪中飞品牌运营总监，销售建议下一季继续加大投入。'))}${card(t('Customer reminder', '客户提醒'), t('Profitability + sell-through', '盈利与售罄一起看'), t('Review results at SKU-store level before deciding to increase, reduce or exit investment.', '看清单品单店的经营表现，再判断投入应增加、减少还是退出。'))}${card(t('ETP value', 'ETP 的价值'), t('An operating plan to review', '一份可评审的经营方案'), t('Bring brand evidence and operating data into one review, with sources and conditions.', '把品牌依据和经营数据放在一起，说明方案的依据与成立条件。'))}</div>`,
      `<div class="etp-work-grid">${card(t('What to compare', '比较什么'), t('Current vs. adjusted plan', '当前方案与调整方案'), t('Compare profitability and sell-through for the same SKU, store and period.', '明确商品、门店和时间范围，比较两种方案下的盈利与售罄。'))}${card(t('What supports it', '依据从哪来'), t('Data + brand research', '经营数据与品牌研究'), t('Organize cases, excerpts and source documents; retain their applicability conditions.', '整理案例、摘录和原文，保留来源及适用条件，供团队核对。'))}${card(t('Rules to follow', '哪些规则要遵守'), t('Metrics + hard constraints', '指标与硬约束'), t('Keep metric definitions and hard constraints binding; changed inputs require a new comparison.', '指标口径与硬约束不能绕过；输入变化后，必须重新比较。'))}</div><p class="etp-scope-result">${t('PoC scope: one operating review, from evidence to a plan that can be checked, revised and saved.', '首版聚焦一次经营评审：从查看依据，到形成可核对、可修订、可保存的方案。')}</p>`,
      `<div class="etp-prototype-path">${flowStep(t('Review evidence', '查依据'), t('Sources & conditions', '来源与适用条件'))}<b>→</b>${flowStep(t('Adjust the plan', '调方案'), t('Price & investment assumptions', '价格与投入假设'))}<b>→</b>${flowStep(t('Compare again', '再比较'), t('Profit & sell-through', '盈利与售罄'))}<b>→</b>${flowStep(t('Confirm & save', '确认保存'), t('Human review', '人工评审'))}</div><div class="etp-work-grid">${card('Agent', t('Explain & suggest', '解释与建议'), t('Organize evidence and suggestions. A fluent answer is not a calculated result.', '整理依据、解释与建议；模型生成的文字不能代替计算结果。'))}${card(t('Calculation tools', '计算工具'), t('Calculate & compare', '计算与比较'), t('Retain input snapshots and calculation versions so results can be checked.', '按指定输入计算，保留输入快照与计算版本，供用户核查。'))}${card(t('Authorized reviewer', '有权限的评审者'), t('Review & decide', '审核与决定'), t('Check assumptions and constraints, then confirm; retain editing and saving.', '核对假设与约束后确认方案，保留修订与保存。'))}</div>`,
      `<div class="etp-work-grid">${card(t('Prototype review', '原型评审'), t('Make the discussion concrete', '把讨论落到具体任务'), t('Bring the prototype and open review questions into team discussion.', '把原型和待确认的评审问题带进团队讨论。'))}${card(t('Engineering discussion', '工程协作'), t('Check data and tool constraints', '确认数据与工具约束'), t('Discuss feasibility and implementation conditions with Engineering.', '与工程讨论可行性和实现条件。'))}${card(t('Feedback follow-through', '反馈整理'), t('Prepare the next validation step', '明确下一轮验证'), t('Use customer feedback and review findings to refine the next iteration.', '结合客户反馈与评审发现，调整下一轮。'))}</div><div class="etp-result-row"><span>${t('Team output', '团队交付')}<strong>${t('Demonstrable PoC', '可演示的 PoC')}</strong></span><span>${t('Next step', '下一步')}<strong>${t('Customer pilot validation', '客户试点验证')}</strong></span></div>`
    ];
    const lines = [
      t('My product responsibility was to turn the use-case direction co-created with the customer representative into a clear product task: support an investment decision with evidence, conditions and human confirmation.', '我承担的产品工作，是把与客户代表共创的切入点变成一个明确的产品任务：用依据和条件支持投入决定，最后由人确认。'),
      t('I helped define the comparison scope, organized research evidence, and agreed on review and acceptance conditions with the team.', '我参与明确比较范围，整理研究证据，并与团队对齐评审和验收条件。'),
      t('I used AI to build an interactive review prototype and make the evidence, calculations and human decision points inspectable. Changed sources require a new comparison; hard constraints remain binding.', '我借助 AI 做交互原型，把依据、计算和人工确认的位置具体化。来源变化就重新比较，硬约束不能绕过。'),
      t('I brought the prototype and review questions into team discussion, then refined the work using engineering input and customer feedback. The next step is customer pilot validation.', '我把原型和评审问题带进团队讨论，结合工程意见和客户反馈调整；下一步通过客户试点验证。')
    ];
    return `<section class="ff-walkthrough etp-walkthrough" aria-labelledby="etp-walkthrough-title" data-language="${zh ? 'zh' : 'en'}"><div class="ff-heading"><h3 id="etp-walkthrough-title">${t('Earn the Price · Operating decision PoC', 'Earn the Price · 经营决策 PoC')}</h3><span>${t('Project & UX lead', '项目与 UX 负责人')}</span></div><p class="etp-project-intro">${t('An AI-powered operating decision PoC developed by a five-person team based on Snowflying’s customer case, bringing operating data and brand research into one review.', '基于雪中飞服装品牌客户案例，由五人团队开发完成的 AI 经营决策 PoC，将经营数据与品牌研究放进同一次评审。')}</p><div class="ff-tabs" role="tablist" aria-label="${t('ETP project walkthrough', 'ETP 项目讲述')}">${steps.map((step, i) => `<button type="button" id="etp-tab-${step}" role="tab" data-etp-step="${i}" aria-selected="${current === i}" aria-controls="etp-panel-${step}" tabindex="${current === i ? 0 : -1}"><span>0${i + 1}</span>${labels[i]}</button>`).join('')}</div>${steps.map((step, i) => `<div class="ff-panel etp-panel" id="etp-panel-${step}" role="tabpanel" aria-labelledby="etp-tab-${step}" tabindex="0" ${current === i ? '' : 'hidden'}><h4>${titles[i]}</h4><div class="ff-visual">${visuals[i]}</div><p class="ff-judgment etp-speaking">${lines[i]}</p></div>`).join('')}<p class="ff-sample-note">${t('The demo uses synthetic data. Customer adoption and financial impact still need validation.', '演示采用合成数据；客户采用和财务收益仍需验证。')}</p></section>`;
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
