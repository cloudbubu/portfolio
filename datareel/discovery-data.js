/** Authored discovery scenario. Illustrations and notes are demonstration material. */
const DiscoveryContent = {
  monthly: [4.82, 5.14, 6.21, 5.54, 6.87, 7.45, 7, 7.3],
  months: [['Jan','一月'],['Feb','二月'],['Mar','三月'],['Apr','四月'],['May','五月'],['Jun','六月'],['Jul','七月'],['Aug','八月']],
  question: ['Why did revenue dip in April, and what should we test?', '为什么四月收入回落，下一步该验证什么？'],
  scenes: [
    {id:'display', image:'discovery-assets/display.svg', title:['At the product display','在产品展台'],
      observation:['The illustrated shopper compares two appliances. Their space constraint stays in the conversation, rather than in the product comparison.','图中的顾客比较两台家电。空间限制停留在口头讨论中，没有进入产品比较。'],
      question:['Does the comparison retain what matters to this shopper?','比较过程是否保留了这位顾客在意的需求？'],
      limit:['A staged moment suggests a question. It does not establish purchase abandonment.','模拟片段提出调查问题，不能证明顾客放弃了购买。']},
    {id:'phone', image:'discovery-assets/phone.svg', title:['Moving to the phone','转向手机比较'],
      observation:['The illustrated shopper reopens a comparison on their phone. The selected model and space constraint are not carried into that view.','图中的顾客在手机上重新打开比较，所选型号与空间限制没有接续到这个视图。'],
      question:['What must the shopper repeat when changing channels?','切换渠道时，顾客必须重复哪些信息？'],
      limit:['Check with interviews and journey traces. A missing visual cue is not proof of a lost system record.','用访谈和旅程记录核对。图中没有显示某条线索，并不证明系统记录丢失。']},
    {id:'adviser', image:'discovery-assets/adviser.svg', title:['Meeting the sales adviser','转向销售顾问'],
      observation:['In this authored scene, the adviser starts by asking for the shopper’s requirements again. The earlier shortlist is not visible at the desk.','在这个设计的情景中，顾问重新询问顾客需求，接待台没有显示之前的候选清单。'],
      question:['Could a consented handoff help the adviser resume the journey?','经同意的交接，能否让顾问接续选购过程？'],
      limit:['Repeated questions can also verify or refine a need. Investigate before calling them friction.','重复提问也可能用于核验或澄清需求，需要调查后再判断是否造成摩擦。']}
  ],
  alternatives: {
    self: {title:['Self-guided comparison','自主比较'], image:'discovery-assets/phone.svg',
      summary:['Keep the shortlist with the shopper. Offer a concise comparison and a clear route to an adviser.','由顾客保留候选清单，提供简洁比较和清晰的顾问接入路径。']},
    assisted: {title:['Adviser continuity','顾问接续'], image:'discovery-assets/continuity.svg',
      summary:['Let the shopper review a small context card before passing it to an adviser. Retain the shortlist and relevant constraints.','让顾客先复核简短的上下文卡片，再交给顾问，保留候选清单与相关限制。']}
  },
  conditions: {
    normal: {title:['Normal visit','正常到店'], self:['The shopper controls the shortlist. Test whether the comparison is understandable without help.','顾客控制候选清单，验证没有帮助时是否也能理解比较结果。'], assisted:['The adviser resumes from approved context, then checks that the needs are still current.','顾问从经批准的上下文接续，再确认需求是否仍然适用。']},
    offline: {title:['Connectivity lost','连接中断'], self:['Keep a cached shortlist on the phone. Show when data was last updated; availability needs a fresh check.','手机保留缓存清单，显示数据更新时间；可用性仍需重新核对。'], assisted:['Keep the handoff as a local draft. Show pending delivery; do not imply that the adviser has received it.','交接保留为本地草稿，显示待发送，不能暗示顾问已收到。']},
    language: {title:['Language difference','语言差异'], self:['Offer a translated explanation linked to the same specifications. Check whether the wording preserves meaning.','提供关联同一规格的翻译解释，核对表达是否保持原意。'], assisted:['Let the shopper approve the translated context card. Keep the original note available for clarification.','顾客批准翻译后的上下文卡片，保留原始笔记用于澄清。']},
    busy: {title:['Busy period','忙碌时段'], self:['Make the route to human help visible. Observe whether people know when and how to ask.','明确显示人工帮助路径，观察顾客是否知道何时、如何求助。'], assisted:['Save the reviewed card until an adviser is available. Confirm who receives it and allow the shopper to withdraw it.','在顾问可用前保留复核后的卡片，确认接收人，并允许顾客撤回。']}
  }
};
