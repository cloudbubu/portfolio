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
    title=t('From brand evidence to a reviewable strategy','从品牌证据，到有依据的策略');
    body=flow([
      node(t('KG evidence package','KG 证据资料包'),t('Research cases · excerpts · source documents','研究案例 · 关键摘录 · 原始文档')),
      node(t('Compare strategies','比较策略'),t('Check provenance, limits and assumptions','核对来源、适用边界与假设')),
      node(t('Review & save','审核与保存'),t('People decide; evidence stays linked','人作决策，证据随之保留'),'chosen')
    ]);
    caption=t('The evidence package grounds the discussion; the prototype makes assumptions and human decisions reviewable.','证据资料包为讨论提供依据；原型让方案假设与人工决策过程可以被检查。');
  }else if(key==='j4c'){
    title=t('A cohesive experience, refined through customer learning','根据客户反馈，迭代统一体验');
    body=flow([
      node(t('Existing Joule shell','原有 Joule 界面框架'),t('Limited product identity','产品独立身份受限')),
      node(t('New application shell','新应用框架'),t('Discoverable capabilities + harmonized IA','能力容易找到，信息结构一致'),'chosen'),
      node(t('Priority TechEd journeys','TechEd 重点旅程'),t('Coherent interaction + workflow continuity','连贯交互、持续工作'))
    ])+'<div class="diagram-loop">↶ '+t('Design hypotheses → customer validation with PM → iterate the experience','设计假设 → 与 PM 合作进行客户验证 → 迭代体验')+'</div><div class="diagram-edge"><strong>'+t('Engineering delivery requirements','工程交付需求')+'</strong><span>'+t('Frontend ↔ new forwarding / proxy service ↔ existing backend; DEV integration and demo feature parity','前端 ↔ 新转发／代理服务 ↔ 现有后端；DEV 集成与演示功能对等性')+'</span></div>';
    caption=t('Six-week experience revamp for TechEd 2026. My contribution: design and customer validation of hypotheses; adoption and usage growth are product goals.','面向 TechEd 2026 的六周体验改版。我的贡献：体验设计与客户设计假设验证；采纳率和使用增长是产品目标。');
  }else if(key==='field'){
    title=t('One task, from conversation to verified receipt','同一任务，从对话到核验接收');
    body=flow([
      node('Conversation',t('“Is this the urgent tote?”','“这是急单那箱吗？”')),
      node('Space',t('Task + object + evidence','任务、对象与证据')),
      node(t('Compare identity','比对身份'),t('Expected T-104; selected T-108','任务要求 T-104；当前选中 T-108'))
    ])+'<div class="diagram-fork"><div class="diagram-branch"><span>'+t('Mismatch','不匹配')+'</span>'+node(t('Hold confirmation','暂停确认'),t('Clarify object; invalidate old draft','澄清对象；旧草稿失效'),'blocked')+'</div><div class="diagram-branch"><span>'+t('Correct object + independent check','正确对象与独立核验')+'</span>'+node(t('Record receipt','记录接收'),t('Local receipt → approved return → SAP acknowledgment','本地接收 → 经批准回传 → SAP 确认'),'chosen')+'</div></div>';
    caption=t('Voice expresses intent; pointing anchors the object; scanning verifies identity. Raw audio and images stay on site in the proposed edge design.','语音表达意图，指认锁定对象，扫码核验身份。边缘设计提案将原始音频与图像保留在现场。');
  }else if(key==='datareel'){
    title=t('From signal to reviewed learning','从经营信号，到经审核的实验结论');
    body=flow([
      node(t('Choose the question','选择问题'),t('Stock / traffic / handoff hypotheses','库存／客流／交接假设')),
      node(t('Challenge the interpretation','质疑解释'),t('Observe → correct → withdraw claim','观察 → 纠正 → 撤回判断'),'chosen'),
      node(t('Approve a bounded test','批准有限实验'),t('Owner + measures + stop conditions','负责人、指标与停止条件')),
      node(t('Review the outcome','复核结果'),t('Improve / unresolved / pause','改善／未决／暂停'))
    ])+'<div class="diagram-loop">↶ '+t('Evidence changes → brief needs review; old results stay with the old plan','证据变化 → 简报重新复核；旧结果仍关联旧方案')+'</div><div class="diagram-edge"><strong>'+t('Personal agent: retain the investigation, not just a generated answer','个人智能体：保留整轮调查，而不只是一段生成答案')+'</strong><span>'+t('Metric snapshot ↔ observation ↔ rejected explanation ↔ test ID ↔ reviewed learning','指标快照 ↔ 观察 ↔ 被否定的解释 ↔ 实验 ID ↔ 经审核的实验结论')+'</span></div>';
    caption=t('Video makes the signal visible. The clickable investigation uses authored scenes and sample outcomes; world-model generation and live enterprise integration remain research directions.','视频让经营信号可见。可点击调查使用设计的场景与示例结果；世界模型生成与真实企业集成仍是研究方向。');

  }
  return '<figure class="case-diagram diagram-'+key+'"><h3>'+title+'</h3>'+body+'<figcaption>'+caption+'</figcaption></figure>';
}
