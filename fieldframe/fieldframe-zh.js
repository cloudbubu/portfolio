const FIELD_FRAME_ZH = {
  "Skip to the film": "跳到视频",
  "From business intent": "从补货计划，",
  "to verified field results.": "到核验后的现场结果。",
  "Down jackets and shell jackets. A replenishment task that keeps its business purpose from planning to receipt.": "羽绒服与冲锋衣补货：从制定计划到确认收货，让每一步都对应业务目标。",
  "An independent extension inspired by Earn the Price.": "受 Earn the Price 启发的独立延伸。",
  "A selected strategy still has to work on the floor": "选定的策略，还要能在仓库执行",
  "Earn the Price asks how a brand chooses its commercial response. I followed the next question: how does that decision become a warehouse task people can review, release and verify?": "Earn the Price 探索品牌如何选择商业应对策略。我继续追问：选定方案之后，怎样把它转化为仓库里可以审核、下达和核验的任务？",
  "For Bosideng | Snowflying apparel, the task carries the correct SKU, available inventory, handling capacity and preparation cutoff. In the illustrated two-hour window, the original 240-unit proposal exceeds tote-handling capacity. The owner reviews a 180-unit wave and defers 60 units.": "围绕 Bosideng | Snowflying 的服装补货，任务需要明确 SKU、可用库存、搬运能力和备货截止时间。在示例的两小时窗口里，料箱搬运能力不足以支持原定的 240 件。负责人审核后，将首批调整为 180 件，其余 60 件延后。",
  "Joule Work": "Joule Work",
  "Business intent": "补货计划",
  "Release & fleet": "下达任务与车队执行",
  "Exception": "异常处理",
  "Human review": "人工核验",
  "SAP result": "进度回写",
  "Use the simplest capability that serves the task": "先判断现有自动化能否满足任务",
  "I chose one AMR with a passive tote trailer for transport between known stations. People pick individual garments. Third-party Fleet management handles vehicle assignment and routing; Joule Work holds the business plan, approval and warehouse release.": "我选择一台 AMR 牵引料箱拖车，在固定工位之间运输，单件服装由人员拣选。第三方车队管理系统负责车辆分配和路线；Joule Work 统一呈现业务计划、批准和仓库下达任务的流程。",
  "Sealed-tote transport starts with existing AMR/Fleet automation. Rigid packaged-item placement may justify comparing a dedicated gripper, scripted motion and VLA. Loose garments need scoped grasp tests before VLA or WAM becomes a live option.": "封闭料箱运输可以先采用现有 AMR 与车队调度。硬质包装物品的放置，可以比较专用夹具、预设动作和 VLA；散装衣物则需要先限定材质与场景，验证抓取能力，再考虑现场引入 VLA 或 WAM。",
  "VLA connects visual observations and language instructions to actions. WAM explores future visual states and actions jointly. I treated both as research candidates and proposed evaluation gates; this concept does not run either model.": "VLA 根据图像和语言指令生成机器人动作；WAM 探索同时预测后续画面与动作。我把两者列为待研究的方向，并提出分阶段验证条件。目前这个概念并未运行这些模型。",
  "Compare task conditions": "比较任务与技术方案",
  "Task conditions and technology choices": "任务条件与技术选型",
  "An exception must interrupt the handoff": "发现异常，先暂停交接",
  "The task expects T-104, but the operator selects T-108. Confirmation pauses. Voice expresses intent and pointing anchors the object; an independent scan, apparel SKU check and count govern receipt. Selecting a card or saying “yes” cannot stand in for that evidence.": "任务要求 T-104，操作员却选中了 T-108，此时暂停确认。语音表达需求，指认明确对象；接收前仍要独立扫码，核对服装 SKU 和数量。选中卡片或口头确认，都不能代替这些核验。",
  "Space brings task context and site images into the same review. I separated the business owner’s approval, the warehouse coordinator’s release and the operator’s verification so each decision has a clear purpose.": "Space 把业务任务和现场图片放在一起，方便审核。我分别呈现业务负责人的批准、仓库协调员的任务下达，以及操作员的现场核验，让每个角色都清楚自己要确认什么。",
  "Apparel replenishment in Joule Work Space": "Joule Work Space 中的服装补货",
  "The selected SKU and physical evidence remain part of the business task.": "所选 SKU、现场图片和核验记录，始终与原业务任务关联。",
  "Follow the replenishment task": "查看补货流程",
  "Replenishment review and receipt": "补货审核与收货确认",
  "Arrival is not yet business completion": "货物到站之后，还要确认系统更新",
  "A local receipt records what arrived. The reviewer checks permitted result fields and the destination before returning progress to the original SAP Joule Work task. SAP acknowledgment remains separate from the local receipt.": "现场收货记录说明实际收到什么。审核者确认允许回传的内容和目标后，再把进度写回原 SAP Joule Work 任务。现场已记录与 SAP 已确认，分别呈现。",
  "In the film’s illustrative 180-unit plan, one checked tote contributes 10 received units; 170 remain open. The interactive prototype uses the same 180-unit first wave and 10-unit first tote. I modeled the handoffs and recovery states without a connected robot, Fleet or SAP system.": "视频的 180 件示例计划中，核验一个料箱后记录已收到 10 件，另有 170 件待完成。交互原型沿用 180 件首批计划与首箱 10 件的口径，覆盖交接与异常恢复，目前未连接真实机器人、车队管理系统或 SAP。",
  "The next test compares correct transfers, total handling and checking effort, human interruptions and recovery with the current scan-and-task workflow. That evidence should determine whether to extend the automation.": "下一步要与现有扫码作业流程比较：交接是否正确，搬运与核验一共需要多少投入，人员需要介入多少次，以及异常后能否恢复，再判断是否值得扩展自动化。",
  "Back to selected work": "返回作品",
  "Physical AI": "Physical AI 探索",
  "FieldFrame concept film": "FieldFrame 概念视频",
  "Film chapters": "视频章节",
  "Physical AI technology exploration": "Physical AI 技术探索"
};

Object.assign(FIELD_FRAME_ZH, {
  "When a replenishment plan meets warehouse constraints, who decides the next step, and on what evidence?": "当补货计划遇到现场限制，谁该根据什么信息，决定下一步？",
  "FieldFrame brings the business plan, warehouse constraints and site evidence into one Joule Work task. Business owners, warehouse coordinators and frontline operators each make the decisions they are responsible for, and verified progress returns to the original task.": "FieldFrame 将业务计划、仓库约束和现场核验证据放进同一个 Joule Work 任务，让业务负责人、仓库协调员和操作员分别完成自己负责的决定，并把核验后的进度带回原任务。",
  "I extended the question behind Earn the Price into warehouse execution: how can each person act on the business goal, the site constraints and the evidence they need to make a decision?": "我把 Earn the Price 的问题延伸到仓库执行：怎样让每个参与者都能依据业务目标、现场约束和所需证据，完成自己负责的决定？",
  "In the film, the business owner reviews the required apparel SKU, available inventory and preparation cutoff alongside the two-hour handling limit. The owner approves a 180-unit first wave and defers 60 units from the original 240-unit plan before the warehouse proceeds.": "视频示例中，业务负责人将服装 SKU、可用库存和备货截止时间，与两小时的搬运能力一起审核，确认首批执行 180 件、原计划中的其余 60 件延后，再交给仓库执行。",
  "The warehouse coordinator checks the approved task against tote weight, operating area and transport service before release. I chose one AMR with a passive tote trailer for transport between known stations, with people picking individual garments. Third-party Fleet management assigns the vehicle and route; Joule Work keeps the business goal, approval and execution conditions attached to the replenishment task.": "仓库协调员依据已批准的任务，核对料箱重量、作业区域和搬运服务是否匹配，再下达任务。我选择一台 AMR 牵引料箱拖车，在固定工位之间运输，单件服装由人员拣选。第三方车队管理系统负责车辆分配和路线；Joule Work 保留业务目标、批准记录和执行条件，让现场动作始终对应原补货任务。",
  "The frontline operator compares the tote identity, apparel SKU and count with the task requirements before confirming receipt. I bring site images, task requirements and verification status into the same Space so the operator can inspect the evidence before deciding. Each role contributes its own decision to the original task.": "操作员将实物的料箱标识、服装 SKU 和数量与任务要求逐项核对，再决定是否确认收货。我把现场图片、任务要求与核验状态放在同一个 Space 中，让操作员能在确认前查到依据。每个角色作出的决定，都与原任务保持关联。"
});

Object.assign(FIELD_FRAME_ZH, {"Music credits": "音乐署名", "Adapted for this film.": "本片使用改编片段。"});

Object.assign(FIELD_FRAME_ZH, {"Inspired by Earn the Price's apparel business context, FieldFrame independently explores warehouse replenishment and verification.": "受 Earn the Price 的服装经营场景启发，FieldFrame 独立探索仓库补货的执行与核验。"});
