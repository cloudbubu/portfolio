// Static, bilingual case diagrams. Each figure describes the specific product decision.
function caseVisual(key, zh){
  const t=(en,cn)=>zh?cn:en;
  const node=(title,detail,kind='')=>'<div class="diagram-node '+kind+'"><strong>'+title+'</strong><span>'+detail+'</span></div>';
  const flow=nodes=>'<div class="diagram-flow">'+nodes.join('<span class="diagram-arrow" aria-hidden="true">→</span>')+'</div>';
  let title='',body='',caption='';
  if(key==='insight'){
    title=t('From customer need to first scope','从客户需求到首版取舍');
    body=flow([
      node(t('Customer problem','客户问题'),t('Review explanations without losing data context','复核解释，同时保留数据上下文')),
      node(t('Product requirements','产品要求'),t('Inspect sources · review before posting','来源可核验 · 写入前复核')),
      node(t('First scope','首版取舍'),t('V1 Conversation + summaries; richer review in V2','V1 对话与摘要；V2 丰富复核'))
    ]);
    caption=t('Customer discussions shaped the concept. Cross-functional review clarified the feasible first scope.','客户讨论启发概念，跨职能评审厘清可行的首版范围。');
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
    title=t('From signal to reviewed learning','从经营信号，到经复核的学习');
    body=flow([
      node(t('Choose the question','选择问题'),t('Stock / traffic / handoff hypotheses','库存／客流／交接假设')),
      node(t('Challenge the interpretation','质疑解释'),t('Observe → correct → withdraw claim','观察 → 纠正 → 撤回判断'),'chosen'),
      node(t('Approve a bounded test','批准有限实验'),t('Owner + measures + stop conditions','负责人、指标与停止条件')),
      node(t('Review the outcome','复核结果'),t('Improve / unresolved / pause','改善／未决／暂停'))
    ])+'<div class="diagram-loop">↶ '+t('Evidence changes → brief needs review; old results stay with the old plan','证据变化 → 简报重新复核；旧结果仍关联旧方案')+'</div><div class="diagram-edge"><strong>'+t('Personal agent: retain the investigation, not just a generated answer','个人 agent：保留整轮调查，而不只是一段生成答案')+'</strong><span>'+t('Metric snapshot ↔ observation ↔ rejected explanation ↔ test ID ↔ reviewed learning','指标快照 ↔ 观察 ↔ 被否定的解释 ↔ 实验 ID ↔ 经复核的学习')+'</span></div>';
    caption=t('Video makes the signal visible. The clickable investigation uses authored scenes and sample outcomes; world-model generation and live enterprise integration remain research directions.','视频让经营信号可见。可点击调查使用设计的场景与示例结果；世界模型生成与真实企业集成仍是研究方向。');

  }
  return '<figure class="case-diagram diagram-'+key+'"><h3>'+title+'</h3>'+body+'<figcaption>'+caption+'</figcaption></figure>';
}
