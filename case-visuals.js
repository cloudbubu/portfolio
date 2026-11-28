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
    title=t('Follow the April revenue question to the next decision','沿着四月收入问题，走到下一次决策');
    body=flow([
      node(t('See the change','看见变化'),t('April revenue dip · data story','四月收入回落 · 数据故事'),'chosen'),
      node(t('Investigate in store','进入门店调查'),t('Does shopper context get lost?','顾客需求是否在交接中丢失？')),
      node(t('Rehearse buying journeys','推演选购旅程'),t('Self-guided / adviser continuity','自主选购／顾问接续')),
      node(t('Review the next test','复核下一步试验'),t('Evidence + open questions + decision brief','证据、未决问题与决策简报'))
    ])+'<div class="diagram-edge"><strong>'+t('Personal agent: one question, one connected evidence map','个人 agent：同一个问题，同一张关联证据地图')+'</strong><span>'+t('Metric snapshot ↔ approved site observations ↔ labeled rehearsal ↔ human-reviewed claim','指标快照 ↔ 经批准的现场观察 ↔ 明确标识的推演 ↔ 经人复核的结论')+'</span></div><div class="diagram-band"><span class="diagram-band-label">'+t('Video can be composed at different moments','视频可在不同阶段编排产生')+'</span>'+flow([
      node(t('Start · metric story','开头 · 指标故事'),t('Make the revenue change legible','让收入变化容易理解'),'chosen'),
      node(t('Middle · evidence replay','中间 · 证据回看'),t('Revisit a specific customer handoff','回看具体的顾客交接')),
      node(t('End · decision brief','最后 · 决策简报'),t('What we learned; what to test next','学到了什么；接下来验证什么'))
    ])+'</div>';
    caption=t('Current prototype: editable data animation. Research vision: retain the same sales question across field discovery and world-model-assisted rehearsal, then compose a reviewed story. Revenue patterns do not establish causes.','现有原型：可编辑数据动画。研究愿景：让同一个销售问题在现场发现与世界模型辅助推演中接续，再编排经复核的故事。收入模式不能直接证明原因。');
  }
  return '<figure class="case-diagram diagram-'+key+'"><h3>'+title+'</h3>'+body+'<figcaption>'+caption+'</figcaption></figure>';
}
