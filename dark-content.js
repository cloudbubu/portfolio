// New edition only: preserve the case narratives and diagrams in the light snapshot.
Object.assign(CASES.j4c,{
 category:'Cross-product AI transformation',
 lead:'A migration journey crosses product boundaries. The experience needs to carry customer context from analysis and planning into managed tasks, code remediation and testing.',
 takeaway:'The product opportunity is a connected transformation journey, not a collection of isolated assistants.',
 takeawayNote:'Align product boundaries around the customer’s next task: what context moves, who owns the action and how the outcome returns.',
 sections:[
 ['Opportunity: connect the transformation journey','<p>ERP migration involves system analysis, data readiness, project planning, custom code and testing. The Migration and Modernization Assistants vision connects Joule for Consultants, SAP Cloud ALM and Joule for Developers across that lifecycle.</p><p>The strategic challenge is continuity: useful analysis must become a plan, the plan must become actionable work, and technical changes need a path back to the transformation context.</p>'],
 ['Product thesis: design the handoff, not just the destination','<p>A cross-product journey should clarify the next action without asking people to reconstruct the context in every tool. SAP Cloud ALM provides the managed project and task context; Joule for Consultants supports analysis and guidance; Joule for Developers supports code remediation and unit testing.</p><p>The design questions are what should travel with a handoff, where people review the recommendation and how responsibility remains clear across product teams.</p>'],
 ['My contribution: collaboration and a six-week experience revamp',CASES.j4c.sections[1][1]+'<p>I worked on the migration collaboration across the three product counterparts. The customer journey provides a shared frame for discussing product entry points and experience continuity.</p>'],
 ['Validate the experience with customers',CASES.j4c.sections[3][1]],
 ['Next learning: test continuity across product boundaries','<p>A useful next experiment follows one migration task across products. Can the user understand why they are moving, recognize the context carried forward and find the next action without re-entering information?</p><p>Compare handoff clarity, context reconstruction effort and recovery from an incomplete transfer before expanding the journey.</p>']
 ]
});
Object.assign(CASES_ZH.j4c,{
 category:'跨产品 AI 转型',
 lead:'迁移旅程跨越多个产品。体验需要将客户上下文，从分析与规划延续到项目任务、代码处理和测试。',
 takeaway:'产品机会在于连接整条转型旅程，让多个助手共同支持客户完成工作。',
 takeawayNote:'围绕客户的下一步任务对齐产品边界：传递什么上下文、谁负责执行、结果如何回到原流程。',
 sections:[
 ['机会：连接客户转型旅程','<p>ERP 迁移涉及系统分析、数据准备、项目规划、自定义代码与测试。Migration and Modernization Assistants 的愿景将 Joule for Consultants、SAP Cloud ALM 与 Joule for Developers 连接到同一生命周期中。</p><p>核心产品挑战是连贯性：分析如何变成计划，计划如何变成可执行任务，技术变更如何关联回转型上下文。</p>'],
 ['产品判断：设计跨产品交接','<p>客户进入下一个产品时，应当理解下一步行动，而不必重新拼接任务上下文。SAP Cloud ALM 提供项目与任务管理上下文；Joule for Consultants 支持分析与指导；Joule for Developers 支持代码处理和单元测试。</p><p>需要共同回答的问题包括：哪些信息随任务传递，用户在哪里复核建议，以及跨团队责任如何保持清晰。</p>'],
 ['我的贡献：跨团队协作与六周体验改版',CASES_ZH.j4c.sections[1][1]+'<p>我参与三个产品对口团队的迁移协作，以客户旅程为共同框架，讨论产品入口与体验连贯性。</p>'],
 ['客户验证：检验体验假设',CASES_ZH.j4c.sections[3][1]],
 ['下一步学习：验证跨产品连续性','<p>下一轮实验可以跟踪一个迁移任务跨产品的全过程：用户是否理解切换原因，能否识别传递过来的上下文，并找到下一步行动，而不必重复输入？</p><p>先比较交接清晰度、重建上下文所需的努力，以及不完整传递时的恢复路径，再扩展旅程。</p>']
 ]
});
const lightCaseVisual=caseVisual;
caseVisual=function(key,zh){
 if(key!=='j4c')return lightCaseVisual(key,zh);
 const t=(a,b)=>zh?b:a;
 const node=(name,detail)=>'<div class="diagram-node"><strong>'+name+'</strong><span>'+detail+'</span></div>';
 return '<figure class="case-diagram diagram-j4c"><h3>'+t('A shared migration journey','共同的迁移旅程')+'</h3><div class="diagram-flow">'+node('Joule for Consultants',t('Analysis, guidance & planning','分析、指导与规划'))+'<span class="diagram-arrow">↔</span>'+node('SAP Cloud ALM',t('Project context, tasks & testing','项目上下文、任务与测试'))+'<span class="diagram-arrow">↔</span>'+node('Joule for Developers',t('Code remediation & unit testing','代码处理与单元测试'))+'</div><div class="diagram-edge"><strong>'+t('The experience question','核心体验问题')+'</strong><span>'+t('What context travels, who owns the next action and how does the result return?','什么上下文随任务传递，谁负责下一步行动，结果如何回到原流程？')+'</span></div><figcaption>'+t('Migration and Modernization Assistants vision. The diagram frames collaboration across products; the six-week New Experience revamp supports the consultant experience.','Migration and Modernization Assistants 愿景。图解呈现跨产品协作框架；六周 New Experience 改版支持顾问侧体验。')+'</figcaption></figure>';
};
