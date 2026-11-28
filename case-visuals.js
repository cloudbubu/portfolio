// Static, bilingual case diagrams. Each figure describes the specific product decision.
function caseVisual(key, zh){
  const t=(en,cn)=>zh?cn:en;
  const node=(title,detail,kind='')=>'<div class="diagram-node '+kind+'"><strong>'+title+'</strong><span>'+detail+'</span></div>';
  const flow=nodes=>'<div class="diagram-flow">'+nodes.join('<span class="diagram-arrow" aria-hidden="true">→</span>')+'</div>';
  let title='',body='',caption='';
  if(key==='insight'){
    title=t('Customer evidence changes the product scope','客户证据如何改变产品范围');
    body=flow([
      node(t('Customer co-innovation','客户共创'),t('Two discussions · pain before demo','两次讨论 · 先了解痛点')),
      node(t('Review before writing','先复核，再写入'),t('Select context → edit / approve insight','选择上下文 → 编辑／批准洞察')),
      node(t('Internal feasibility review','内部可行性评审'),t('PM + Engineering + Architecture + UX','PM + 工程 + 架构 + UX'))
    ])+'<div class="diagram-fork"><div class="diagram-branch"><span>'+t('V1 · feasible first scope','V1 · 可行的首版范围')+'</span>'+node(t('Conversation + summaries','Conversation 与摘要'),t('Plain text; dedicated comment table explored','纯文本；探索专用评论表'),'chosen')+'</div><div class="diagram-branch"><span>'+t('V2 · retained vision','V2 · 保留的愿景')+'</span>'+node(t('Rich insight review','更丰富的洞察复核'),t('Context selection, editing and persistence','上下文选择、编辑与保留'))+'</div></div>';
    caption=t('AIPOM Frontrunner POD · Insights as Commenting. Customer needs informed the concept; internal review clarified the first build.','AIPOM Frontrunner POD · Insights as Commenting。客户需求启发概念，内部评审厘清首版范围。');
  }else if(key==='etp'){
    title=t('From a price decision to a physical handoff','从价格决策到物理交接');
    body='<div class="diagram-band"><span class="diagram-band-label">'+t('Earn the Price · PoC','Earn the Price · 概念验证')+'</span>'+flow([
      node(t('Brand evidence','品牌证据'),t('Sources + assumptions','来源与假设')),
      node(t('Compare strategies','比较策略'),t('Reduce / strengthen / test','降低投入／强化价值／试验')),
      node(t('Review & save','复核与保存'),t('People decide; evidence stays linked','人作决策，证据随之保留'),'chosen')
    ])+'</div><div class="diagram-band extension"><span class="diagram-band-label">'+t('Proposed extension · SAP suite + Physical AI','延伸提案 · SAP 产品组合与 Physical AI')+'</span>'+flow([
      node('SAP',t('ERP / EWM task','ERP / EWM 任务')),
      node(t('Capability match','能力匹配'),t('Load + area + service','载重、区域与服务')),
      node(t('Orchestration','上层编排'),t('Authorized handoff','授权交接')),
      node('Fleet',t('Robot dispatch','机器人调度')),
      node(t('SAP receipt','SAP 回执'),t('Verified result + task ID','核验结果与任务 ID'),'chosen')
    ])+'<div class="diagram-edge"><strong>'+t('Joule Work: Conversation → Space','Joule Work：Conversation → Space')+'</strong><span>'+t('People review intent, progress and exceptions. Edge AI keeps raw observations on site.','人在共享空间复核业务意图、进度与异常；边缘 AI 将原始观察留在现场。')+'</span></div></div>';
    caption=t('SAC informs the commercial scenario. ERP / EWM owns the business task; Fleet owns robot scheduling. The extension is a roadmap beyond the original PoC.','SAC 支持商业场景，ERP / EWM 拥有业务任务，Fleet 负责机器人调度。延伸是原概念验证之后的路线图。');
  }else if(key==='j4c'){
    title=t('Six weeks to a tangible customer conversation','六周，让新体验进入客户讨论');
    body=flow([
      node(t('Revamp the experience','体验改版'),t('PM + UX + Engineering · six weeks','PM + UX + 工程 · 六周')),
      node(t('Validate with customers','与客户验证'),t('Partner with customer-facing PM','与面向客户的 PM 协作'),'chosen'),
      node(t('Iterate the product','迭代产品'),t('Feedback informs release work','反馈推动后续发布工作'))
    ])+'<div class="diagram-loop">↶ '+t('Customer learning feeds the next design decision','客户学习回到下一轮设计决策')+'</div><div class="diagram-edge"><strong>'+t('The UX question','UX 核心问题')+'</strong><span>'+t('Expert A → Expert B → back to A: can the consultant retain context?','Expert A → Expert B → 返回 A：咨询顾问能否保留工作上下文？')+'</span></div>';
    caption=t('An internally incubated AI product with strong first-year commercial traction. My story is the design and customer-learning loop.','内部孵化、首年商业表现强劲的 AI 产品。我的主线是设计与客户学习循环。');
  }else if(key==='field'){
    title=t('One task, from conversation to verified receipt','同一任务，从对话到核验接收');
    body=flow([
      node('Conversation',t('“Is this the urgent tote?”','“这是急单那箱吗？”')),
      node('Space',t('Task + object + evidence','任务、对象与证据')),
      node(t('Compare identity','比对身份'),t('Expected T-104; selected T-108','期待 T-104；指认 T-108'))
    ])+'<div class="diagram-fork"><div class="diagram-branch"><span>'+t('Mismatch','不匹配')+'</span>'+node(t('Hold confirmation','暂停确认'),t('Clarify object; invalidate old draft','澄清对象；旧草稿失效'),'blocked')+'</div><div class="diagram-branch"><span>'+t('Correct object + independent check','正确对象与独立核验')+'</span>'+node(t('Record receipt','记录接收'),t('Local receipt → approved return → SAP acknowledgment','本地接收 → 经批准回传 → SAP 确认'),'chosen')+'</div></div>';
    caption=t('Voice expresses intent; pointing anchors the object; scanning verifies identity. Raw audio and images stay on site in the proposed edge design.','语音表达意图，指认锁定对象，扫码核验身份。边缘设计提案将原始音频与图像保留在现场。');
  }else if(key==='datareel'){
    title=t('The next direction: result → reason → decision','下一步：结果 → 原因 → 决策');
    body='<div class="diagram-edge"><strong>'+t('Start with the business question','从业务问题开始')+'</strong><span>'+t('Promotion revenue is below plan. What needs attention, and what should we review next?','推广营收低于计划。哪里值得关注，下一步应复核什么？')+'</span></div>'+flow([
      node(t('State the result','说明结果'),t('Outcome + relevance','结果与业务影响'),'chosen'),
      node(t('Review the explanation','复核解释'),t('Drivers, sources and uncertainty','驱动因素、来源与不确定性')),
      node(t('Compare options','比较方案'),t('Assumptions + trade-offs','假设与取舍')),
      node(t('Human decision','人作决策'),t('Confirm, investigate or stop','确认、进一步调查或停止'))
    ])+'<div class="diagram-fork"><div class="diagram-branch"><span>'+t('Simple outcome','简单结果')+'</span>'+node(t('A direct answer','直接的回答'),t('A sentence and a few key values','一句话与少量关键数值'))+'</div><div class="diagram-branch"><span>'+t('A comparison needs explanation','比较需要解释')+'</span>'+node(t('A focused chart','聚焦的图表'),t('Trend, anomaly or trade-off + source','趋势、异常或取舍，以及来源'))+'</div></div>';
    caption=t('Two-person teamwork. Proposed extension: AI helps synthesize the answer; evidence remains inspectable and people own the next decision.','2 人 teamwork。延伸提案：AI 辅助整合答案，证据保持可查，人决定下一步。');
  }
  return '<figure class="case-diagram diagram-'+key+'"><h3>'+title+'</h3>'+body+'<figcaption>'+caption+'</figcaption></figure>';
}
