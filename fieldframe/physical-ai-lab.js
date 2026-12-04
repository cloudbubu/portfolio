/* Deterministic interaction rehearsal. No model, robot, Fleet or SAP call. */
(() => {
 const root=document.querySelector('#physical-ai-lab');if(!root)return;
 const state={task:'tote',approach:'auto',condition:'clear',revision:1,stage:0,scan:'',count:'',notice:'',log:[]};
 const cn=()=>window.portfolioLanguage==='zh';const t=(en,zh)=>cn()?zh:en;
 const tasks={
  tote:{name:['Move a sealed tote','搬运已封装周转箱'],qty:10,object:'T-104'},
  rigid:{name:['Place a rigid packaged item','放置标准硬包装物品'],qty:1,object:'P-104'},
  garment:{name:['Pick a loose garment','拣取柔性衣物'],qty:1,object:'G-104'}
 };
 const conditions={clear:['Reviewed conditions','已复核环境'],blocked:['Route obstructed','通道受阻'],human:['Person enters work zone','人员进入作业区'],stale:['Observation out of date','观察证据过期'],mismatch:['Wrong object scanned','对象身份不匹配']};
 const methods={auto:['Task-first recommendation','按任务推荐'],baseline:['Existing automation baseline','现有自动化基线'],vla:['VLA manipulation candidate','VLA 操作候选'],wam:['WAM research candidate','WAM 研究候选']};
 const names=(obj,key)=>obj[key][cn()?1:0];
 function chosen(){return state.approach==='auto'?(state.task==='tote'?'baseline':'vla'):state.approach;}
 function decision(){
  if(state.condition!=='clear')return {
   headline:t('Pause and resolve the condition','暂停，先解决执行条件'),
   why:state.condition==='mismatch'?t('An object reference is not identity evidence. Rescan the physical object before any approved handoff.','对象指认不等于身份核验。任何获批准的交接前，都要重新扫描实物。'):state.condition==='human'?t('A person entering the work zone requires a validated safety response. A language model or predicted video cannot authorize motion.','人员进入作业区，需要经过验证的安全响应。语言模型或预测视频不能批准机器人动作。'):state.condition==='stale'?t('The task no longer has current scene evidence. Capture a new observation and review it before continuing.','任务没有最新现场证据。重新采集并复核后才能继续。'):t('The route is obstructed. Re-plan with Fleet and review the new route; do not ask a generative model to waive the constraint.','通道受阻。与 Fleet 重新规划并复核路线，不能让生成模型绕过约束。'),
   gate:t('Re-observe or resolve → invalidate earlier review → recheck the task.','重新观察或解决问题 → 使先前授权失效 → 重新检查任务。'),blocked:true
  };
  const m=chosen();
  if(state.task==='tote')return {
   headline:m==='baseline'?t('Start with AMR / Fleet','先采用 AMR／Fleet 基线'):t('The task does not justify a learned policy yet','当前任务还没有采用学习策略的理由'),
   why:t('A sealed-tote transport task has known stations and a bounded service. Compare existing navigation and Fleet dispatch first. Individual garments remain a human picking task.','封装周转箱在已知工位间运输，任务范围明确。先比较已有导航和 Fleet 调度；单件衣物仍由人拣取。'),
   gate:t('Test correct-transfer rate, total handling and checking effort, recovery and cost per verified transfer.','验证正确交接率、搬运及核验总投入、恢复能力和每次正确交接成本。'),blocked:false
  };
  if(state.task==='garment')return {
   headline:t('Keep human picking; evaluate offline first','保留人工拣取，先做离线评估'),
   why:t('Deformable garments introduce grasp, occlusion and entanglement uncertainty. VLA is a research candidate; WAM may jointly model future observations and actions. Neither replaces grasp tests on the target robot and material.','柔性衣物涉及抓取、遮挡与缠绕不确定性。VLA 是研究候选；WAM 可探索联合建模未来观察与动作。两者都不能代替目标机器人与真实材质上的抓取测试。'),
   gate:t('Collect scoped demonstrations; compare human and dedicated-gripper baselines; test held-out garments and human takeover before live use.','采集限定任务示范；比较人工和专用夹具基线；实测留出衣物及人工接管，再考虑现场使用。'),blocked:false
  };
  if(m==='wam')return {
   headline:t('Compare a world-action modeling candidate','比较世界—动作建模候选'),
   why:t('Explore jointly predicting future visual states and action chunks for rigid-item placement. Compare with VLA and scripted manipulation; an attractive predicted video is not evidence of an accurate grasp.','探索联合预测硬包装放置任务的未来视觉状态与动作块。与 VLA、脚本化操作比较；预测视频看起来合理，不代表抓取准确。'),
   gate:t('Measure rollout divergence from observed actions, closed-loop task success, latency and recovery on matched hardware.','在匹配硬件上比较预测与实测偏差、闭环任务成功率、延迟和恢复。'),blocked:false
  };
  if(m==='baseline')return {
   headline:t('Test fixed automation before adding learning','先测固定自动化，再决定是否引入学习'),
   why:t('Known item geometry and a repeatable station may be served by a dedicated gripper and scripted motion. Use learning only if variation creates a valuable unmet capability.','已知形状与固定工位可能用专用夹具和脚本动作完成。只有变化带来有价值的能力缺口，才考虑学习策略。'),
   gate:t('Measure variation tolerance, setup effort and verified placement cost against a learned-policy candidate.','比较变化容忍度、配置投入及正确放置成本，再与学习策略候选对照。'),blocked:false
  };
  return {
   headline:t('VLA is a bounded manipulation candidate','VLA 是限定操作任务的候选'),
   why:t('Vision-Language-Action can condition robot actions on images, task language and robot state. A candidate such as OpenPI still needs the correct embodiment, action interface and task data.','Vision-Language-Action 可根据图像、任务语言与机器人状态生成动作。OpenPI 等候选仍需适配机器人本体、动作接口与任务数据。'),
   gate:t('First compare with scripted manipulation. Test placement accuracy, held-out objects, intervention rate and latency in a controlled environment.','先比较脚本化操作。在受控环境测试放置准确性、留出对象、接管率与延迟。'),blocked:false
  };
 }
 function add(en,zh){state.log.push({revision:state.revision,en,zh});}
 function change(key,value){
  state[key]=value;state.revision++;state.stage=0;state.scan='';state.count='';state.notice='';
  add('Assumptions changed; earlier review and receipt invalidated.','任务假设改变，先前复核与接收失效。');render();
 }
 function svg(){
  const arrived=state.stage>=3;const person=state.condition==='human';
  return '<svg viewBox="0 0 600 330" role="img" aria-label="'+t('Illustrative task rehearsal, not a robot rollout','任务交互预演示意，非机器人实测')+'"><defs><pattern id="lab-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#26313c" stroke-width="1"/></pattern></defs><rect width="600" height="330" fill="url(#lab-grid)"/><rect x="34" y="100" width="104" height="144" rx="5" fill="#29323d" stroke="#667181"/><text x="86" y="82" text-anchor="middle" fill="#b1bdc2" font-size="17">'+t('Prepare','备货')+'</text><rect x="458" y="100" width="108" height="144" rx="5" fill="#29323d" stroke="#667181"/><text x="512" y="82" text-anchor="middle" fill="#b1bdc2" font-size="17">'+t('Verify','核验')+'</text><path d="M140 174H450" stroke="'+(state.condition==='blocked'?'#e8c68f':'#c4b5fd')+'" stroke-width="3" stroke-dasharray="8 7"/>'+(state.condition==='blocked'?'<rect x="284" y="133" width="38" height="84" rx="3" fill="#665138"/><text x="303" y="245" text-anchor="middle" fill="#e8c68f" font-size="16">'+t('Blocked','受阻')+'</text>':'')+(person?'<circle cx="307" cy="137" r="13" fill="#e8c68f"/><path d="M307 152V193M287 170H327M307 191L289 221M307 191L325 221" stroke="#e8c68f" stroke-width="8" stroke-linecap="round"/>':'')+(state.task==='tote'?'<g transform="translate('+(arrived?408:165)+',174)"><rect x="-31" y="-26" width="62" height="52" rx="10" fill="#7965b5" stroke="#e1d6ff" stroke-width="2"/><rect x="-20" y="-18" width="40" height="30" rx="2" fill="#b1a5d2"/><circle cx="-21" cy="29" r="6" fill="#8290a0"/><circle cx="21" cy="29" r="6" fill="#8290a0"/></g>':'<g transform="translate(250,225)"><rect x="-20" y="-8" width="100" height="18" rx="5" fill="#7965b5"/><path d="M0 -7L30 -80L'+(arrived?'170 -65':'75 -127')+'" stroke="#c4b5fd" stroke-width="18" stroke-linecap="round" fill="none"/><circle cx="30" cy="-80" r="12" fill="#f2eee5"/><path d="M'+(arrived?'170 -65l12 -15m-12 15l18 3':'75 -127l15 -15m-15 15l18 3')+'" stroke="#e8c68f" stroke-width="5" fill="none"/></g>')+'<rect x="'+(arrived?478:63)+'" y="148" width="50" height="37" rx="'+(state.task==='garment'?12:3)+'" fill="'+(state.condition==='mismatch'?'#e8c68f':'#c4b5fd')+'"/><text x="300" y="35" text-anchor="middle" fill="#c4b5fd" font-size="18">'+t('Business intent → physical task → verified result','业务意图 → 物理任务 → 核验结果')+'</text><text x="300" y="305" text-anchor="middle" fill="#b1bdc2" font-size="15">'+t('Illustrative state transitions · no model inference','示意状态变化 · 未运行模型推理')+'</text></svg>';
 }
 const steps=[['Draft','任务草案'],['Conditions reviewed','条件已复核'],['Rehearsal approved','预演已批准'],['Illustrative arrival','示例已到站'],['Receipt verified','接收已核验'],['Illustrative SAP acknowledgment','示例 SAP 回执']];
 function render(){
  const d=decision(),task=tasks[state.task];
  root.innerHTML='<h2>'+t('Which capability earns its place?','哪种技术值得投入？')+'</h2><p class="lab-intro">'+t('Turn a replenishment decision into a bounded physical task. Compare existing automation with VLA and WAM candidates, then rehearse the checks that make a handoff verifiable.','把补货决策变成范围明确的物理任务。比较现有自动化与 VLA、WAM 候选，再预演让交接可核验的检查步骤。')+'</p><p class="lab-boundary">'+t('Interactive concept using deterministic fixtures. VLA / WAM are research options; no model inference, robot motion or SAP write-back runs here.','基于确定性示例的交互概念。VLA／WAM 是研究选项；此处没有模型推理、真实机器人动作或 SAP 写回。')+'</p><div class="lab-controls"><label>'+t('Physical task','物理任务')+'<select id="lab-task">'+Object.keys(tasks).map(k=>'<option value="'+k+'" '+(state.task===k?'selected':'')+'>'+names({[k]:tasks[k].name},k)+'</option>').join('')+'</select></label><label>'+t('Approach to examine','待比较方案')+'<select id="lab-approach">'+Object.keys(methods).map(k=>'<option value="'+k+'" '+(state.approach===k?'selected':'')+'>'+names(methods,k)+'</option>').join('')+'</select></label></div><div class="lab-scenarios" role="group" aria-label="'+t('Change a task condition','改变任务条件')+'">'+Object.keys(conditions).map(k=>'<button data-condition="'+k+'" aria-pressed="'+(state.condition===k)+'">'+names(conditions,k)+'</button>').join('')+'</div><div class="lab-main"><div><div class="lab-stage">'+svg()+'<p class="stage-caption">'+t('Required object','要求对象')+': '+task.object+' · '+t('Quantity','数量')+': '+task.qty+' · '+t('Revision','版本')+': '+state.revision+'</p></div><div class="lab-state" role="status">'+names({s:steps[state.stage]},'s')+'</div></div><div class="lab-verdict"><h3>'+d.headline+'</h3><p>'+d.why+'</p><p><strong>'+t('Next investment gate: ','下一步投入关口：')+'</strong>'+d.gate+'</p><p class="lab-evidence">'+t('Proposed experiment, not a measured performance result.','以上为实验建议，并非已测性能结果。')+'</p><div class="lab-actions"><button id="lab-review" '+(d.blocked||state.stage!==0?'disabled':'')+'>'+t('Review task conditions','复核任务条件')+'</button><button id="lab-authorize" '+(state.stage!==1?'disabled':'')+'>'+t('Approve illustrative rehearsal','批准示例预演')+'</button><button id="lab-run" class="lab-primary" '+(state.stage!==2?'disabled':'')+'>'+t('Rehearse an arrival','预演到站')+'</button></div><p class="lab-toast" aria-live="polite">'+state.notice+'</p></div></div><div class="lab-chain" aria-label="'+t('Task state sequence','任务状态序列')+'">'+steps.map((x,i)=>'<span data-done="'+(i<=state.stage)+'">'+(i>0?'→ ':'')+x[cn()?1:0]+'</span>').join('')+'</div><fieldset><legend>'+t('Independent receipt check','独立接收核验')+'</legend><p>'+t('Enter a simulated physical scan and observed count. Spoken intent or a predicted arrival does not complete the task.','输入模拟实物扫描与实测数量。语音意图或预测到站，不能作为完成证据。')+'</p><div class="lab-receipt"><label>'+t('Scanned object ID','扫描对象 ID')+'<input id="lab-scan" autocomplete="off" value="'+state.scan+'" placeholder="'+task.object+'"></label><label>'+t('Observed quantity','实测数量')+'<input id="lab-count" type="number" min="0" step="1" value="'+state.count+'" placeholder="'+task.qty+'"></label><button id="lab-verify" '+(state.stage!==3?'disabled':'')+'>'+t('Verify illustrative receipt','核验示例接收')+'</button></div><div class="lab-actions"><button id="lab-ack" '+(state.stage!==4?'disabled':'')+'>'+t('Record illustrative SAP acknowledgment','记录示例 SAP 回执')+'</button></div></fieldset>'+details()+'<details><summary>'+t('Decision and verification log','决策与核验记录')+'</summary><ol class="lab-log">'+state.log.map(x=>'<li>v'+x.revision+' — '+(cn()?x.zh:x.en)+'</li>').join('')+'</ol><button id="lab-download">'+t('Download the task and decision log','下载任务与决策记录')+'</button></details><p class="lab-sources">'+t('Technical references: ','技术参考：')+'<a href="https://github.com/Physical-Intelligence/openpi" target="_blank" rel="noopener">Physical Intelligence · OpenPI</a> · <a href="https://dreamzero0.github.io/" target="_blank" rel="noopener">NVIDIA · DreamZero</a>. '+t('Checked December 3, 2026. Research results belong to the original authors, not this concept.','2026 年 12 月 3 日核对。研究结果属于原作者，不是本概念的成果。')+'</p>';
  root.querySelector('#lab-task').onchange=e=>change('task',e.target.value);root.querySelector('#lab-approach').onchange=e=>change('approach',e.target.value);
  root.querySelectorAll('[data-condition]').forEach(b=>b.onclick=()=>change('condition',b.dataset.condition));
  const advance=(id,from,en,zh)=>{root.querySelector(id).onclick=()=>{if(state.stage!==from||decision().blocked)return;state.stage++;state.notice='';add(en,zh);render();};};
  advance('#lab-review',0,'Current task conditions reviewed.','已复核当前任务条件。');
  advance('#lab-authorize',1,'Illustrative rehearsal approved; no hardware authorization issued.','已批准示例预演，未发出硬件授权。');
  advance('#lab-run',2,'Fixture arrival shown. Object identity and quantity remain unverified.','已呈现示例到站，对象身份与数量仍待核验。');
  root.querySelector('#lab-scan').oninput=e=>state.scan=e.target.value;root.querySelector('#lab-count').oninput=e=>state.count=e.target.value;
  root.querySelector('#lab-verify').onclick=()=>{
   if(state.stage!==3||decision().blocked)return;
   if(state.scan.trim()!==task.object||state.count.trim()===''||Number(state.count)!==task.qty){
    state.notice=t('Receipt blocked: object identity or count does not match the approved task.','接收被阻止：对象身份或数量与获批准任务不匹配。');add('Receipt rejected: scan or quantity mismatch.','接收被拒绝：扫描或数量不匹配。');
   }else{state.stage=4;state.notice='';add('Independent fixture scan and count matched. Local receipt verified.','独立示例扫描与数量匹配，现场接收已核验。');}render();
  };
  advance('#lab-ack',4,'Separate illustrative SAP acknowledgment recorded; no system call.','已记录独立的示例 SAP 回执，未调用真实系统。');
  root.querySelector('#lab-download').onclick=()=>{
   const blob=new Blob([JSON.stringify({kind:'FieldFrame concept rehearsal; deterministic fixtures',task:contract(),state:names({s:steps[state.stage]},'s'),decisions:state.log},null,2)],{type:'application/json'});
   const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='FieldFrame-task-and-decisions.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),0);
  };
 }
 function contract(){return {task_id:'FF-REHEARSAL-104',revision:state.revision,object_id:tasks[state.task].object,quantity:tasks[state.task].qty,origin:'Preparation station',destination:'Verification station',method_candidate:chosen(),observation_status:state.condition,authorization:'Illustrative rehearsal only',receipt_verified:state.stage>=4,sap_acknowledged_in_fixture:state.stage===5};}
 function details(){
  const tableRows=[
   [t('AMR / Fleet baseline','AMR／Fleet 基线'),t('Bounded transport between known stations. Navigation and dispatch remain with the selected supplier.','已知工位间限定运输，导航与调度由所选供应商负责。'),t('Route / station map, payload limits, task and acknowledgment interface, safety response.','路线与工位地图、负载约束、任务与回执接口、安全响应。')],
   [t('VLA candidate','VLA 候选'),t('Images + language + robot state → action chunks. Explore rigid-item handling before unconstrained garment picking.','图像＋语言＋机器人状态 → 动作块。先探索硬包装操作，再考虑不限条件的衣物拣取。'),t('Compatible embodiment and gripper; camera / state schema; demonstration data; closed-loop latency and held-out evaluation.','适配本体与夹具、相机／状态格式、示范数据、闭环延迟及留出评估。')],
   [t('WAM candidate','WAM 候选'),t('Jointly model future visual states and actions. Compare prediction with observed rollouts; a WAM can be a policy, not just a preview renderer.','联合建模未来视觉状态与动作。比较预测与实测过程；WAM 可以是策略，不只是预览渲染器。'),t('Matched video / action data, deployment compute, prediction error and task success under the target conditions.','匹配的视频／动作数据、部署算力、目标条件下预测误差及任务成功率。')]
  ];
  const gates=[
   [t('Demand and baseline','需求与基线'),t('Observe a replenishment task with operators. Does transport or manipulation cause the real bottleneck?','与操作人员观察补货任务，真正瓶颈在搬运还是操作？'),t('Continue only if a valuable unmet task remains after simpler alternatives.','简单替代仍不能满足有价值的任务，才继续。')],
   [t('Controlled technical slice','受控技术切片'),t('Define the robot, gripper, objects, scene, dataset and excluded conditions with Engineering. Compare baseline, VLA and WAM where relevant.','与工程明确机器人、夹具、对象、环境、数据集及排除条件；按相关性比较基线、VLA、WAM。'),t('Agree task-specific acceptance bounds before testing; record failures and intervention.','测试前约定任务验收阈值；记录失败与接管。')],
   [t('Held-out and recovery tests','留出与恢复测试'),t('Change object, lighting and placement; test stale evidence, wrong identity, interruptions and network loss.','改变对象、光照与摆放，测试证据过期、身份错误、中断与断网。'),t('Proceed only within tested operating conditions and a validated human / safety handoff.','仅在已测运行条件和经过验证的人工／安全交接范围内推进。')],
   [t('Customer workflow validation','客户工作流验证'),t('Compare cost per verified correct task, total checking effort, retries and handoff clarity.','比较每次核验正确任务的成本、完整核验投入、重试及交接清晰度。'),t('Continue, revise or stop based on incremental value; model novelty alone is insufficient.','根据增量价值继续、调整或停止；模型新颖本身不够。')]
  ];
  function table(headers,rows){return '<div class="lab-table-wrap"><table><thead><tr>'+headers.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';}
  return '<details><summary>'+t('Technology choices and their requirements','技术选型与所需条件')+'</summary>'+table([t('Candidate','候选'),t('Role in this proposal','方案中的作用'),t('Engineering questions','工程问题')],tableRows)+'</details><details><summary>'+t('From business intent to an action contract','从业务意图到动作契约')+'</summary><p>'+t('The agent helps structure the task and request a permitted service. A capability adapter maps it to a Fleet job or a robot-specific action interface. Learned policies remain inside their tested operating domain; a validated safety system governs motion.','智能体帮助结构化任务并请求获许可的服务。能力适配层将任务映射为 Fleet 作业或机器人专用动作接口。学习策略须处于已测运行范围内；动作由经过验证的安全系统约束。')+'</p><div class="lab-architecture">'+t('Business task + human review → permitted service request → Fleet / manipulation adapter → controller + independent safety → observed outcome → receipt verification → SAP acknowledgment','业务任务＋人工复核 → 获许可服务请求 → Fleet／操作适配层 → 控制器＋独立安全 → 实测结果 → 接收核验 → SAP 回执')+'</div><pre>'+JSON.stringify(contract(),null,2)+'</pre><p>'+t('Idempotent requests, timeouts, cancellation and stale task revisions need explicit engineering ownership. Fleet acceptance, physical arrival and SAP acknowledgment remain different states.','幂等请求、超时、取消及任务版本过期需要明确工程责任。Fleet 接受、实物到站和 SAP 回执始终是不同状态。')+'</p></details><details><summary>'+t('Staged validation and investment decisions','分阶段验证与投入决策')+'</summary>'+table([t('Stage','阶段'),t('Test','测试'),t('Decision','决策')],gates)+'<p>'+t('Proposed measures: verified task success; placement error where applicable; human intervention and recovery; observation age; p95 sensing-to-action latency; total cost per correct task. Set thresholds with the domain and engineering owners before trials. No measured improvements are claimed.','建议指标：核验后的任务成功率、适用任务的放置误差、人工接管与恢复、观察证据时效、感知到动作的 p95 延迟、每次正确任务总成本。试验前与领域及工程负责人约定阈值，目前没有实测改善结果。')+'</p></details>';
 }
 add('Opened a task-first concept exploration. No model or robot is connected.','打开按任务选型的概念探索，未连接模型或机器人。');
 document.addEventListener('portfolio-language-change',()=>{state.notice='';render();});render();
 window.fieldFrameLab={snapshot:()=>JSON.parse(JSON.stringify({...state,decision:decision(),contract:contract()}))};
})();
