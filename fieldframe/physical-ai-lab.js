/* Deterministic interaction rehearsal. No model, robot, Fleet or SAP call. */
(() => {
 const root=document.querySelector('#physical-ai-lab');if(!root)return;
 const state={task:'tote',approach:'auto',condition:'clear',revision:1,stage:0,scan:'',count:'',notice:'',log:[]};
 const cn=()=>window.portfolioLanguage==='zh';const t=(en,zh)=>cn()?zh:en;
 const tasks={
  tote:{name:['Move a sealed tote','搬运封闭料箱'],qty:10,object:'T-104'},
  rigid:{name:['Place a rigid packaged item','放置硬质包装物品'],qty:1,object:'P-104'},
  garment:{name:['Pick a loose garment','拣选散装衣物'],qty:1,object:'G-104'}
 };
 const conditions={clear:['Reviewed conditions','条件已审核'],blocked:['Route obstructed','通道受阻'],human:['Person enters work zone','人员进入作业区'],stale:['Observation out of date','现场信息已过期'],mismatch:['Wrong object scanned','对象身份不匹配']};
 const methods={auto:['Task-first recommendation','按任务推荐'],baseline:['Existing automation baseline','现有自动化方案'],vla:['VLA manipulation candidate','VLA 操作方案'],wam:['WAM research candidate','WAM 研究方向']};
 const names=(obj,key)=>obj[key][cn()?1:0];
 function chosen(){return state.approach==='auto'?(state.task==='tote'?'baseline':'vla'):state.approach;}
 function decision(){
  if(state.condition!=='clear')return {
   headline:t('Pause and resolve the condition','暂停，先解决现场问题'),
   why:state.condition==='mismatch'?t('An object reference is not identity evidence. Rescan the physical object before any approved handoff.','选中一个物品，还不能确认它的编号。交接前需要重新扫描实物。'):state.condition==='human'?t('A person entering the work zone requires a validated safety response. A language model or predicted video cannot authorize motion.','人员进入作业区，需要经过验证的安全响应。语言模型或预测视频不能批准机器人动作。'):state.condition==='stale'?t('The task no longer has current scene evidence. Capture a new observation and review it before continuing.','现场信息已过期，需要重新采集并审核后才能继续。'):t('The route is obstructed. Re-plan with Fleet and review the new route; do not ask a generative model to waive the constraint.','通道受阻，需要通过车队管理系统重新规划并审核路线。生成模型不能绕过现场约束。'),
   gate:t('Re-observe or resolve → invalidate earlier review → recheck the task.','更新现场信息或解决问题后，撤销原审核结果，再次检查任务。'),blocked:true
  };
  const m=chosen();
  if(state.task==='tote')return {
   headline:m==='baseline'?t('Start with AMR / Fleet','先采用现有 AMR 与车队调度'):t('The task does not justify a learned policy yet','这个任务暂时不需要引入学习模型'),
   why:t('A sealed-tote transport task has known stations and a bounded service. Compare existing navigation and Fleet dispatch first. Individual garments remain a human picking task.','封闭料箱在固定工位间运输，任务范围明确。先比较现有导航和车队调度；单件服装仍由人员拣选。'),
   gate:t('Test correct-transfer rate, total handling and checking effort, recovery and cost per verified transfer.','验证正确交接率、搬运及核验总投入、恢复能力和每次正确交接成本。'),blocked:false
  };
  if(state.task==='garment')return {
   headline:t('Keep human picking; evaluate offline first','保留人工拣选，先做离线评估'),
   why:t('Deformable garments introduce grasp, occlusion and entanglement uncertainty. VLA is a research candidate; WAM may jointly model future observations and actions. Neither replaces grasp tests on the target robot and material.','柔性衣物容易出现抓取、遮挡和缠绕问题。VLA 与 WAM 可以作为研究方向，但仍需用目标机器人和实际衣物测试抓取能力。'),
   gate:t('Collect scoped demonstrations; compare human and dedicated-gripper baselines; test held-out garments and human takeover before live use.','限定任务范围并采集操作示范，比较人工和专用夹具。用未参与训练的衣物测试抓取表现与人工接管，再考虑现场使用。'),blocked:false
  };
  if(m==='wam')return {
   headline:t('Compare a world-action modeling candidate','比较同时预测画面与动作的方案'),
   why:t('Explore jointly predicting future visual states and action chunks for rigid-item placement. Compare with VLA and scripted manipulation; an attractive predicted video is not evidence of an accurate grasp.','探索联合预测硬包装放置任务的后续画面与一组连续动作。与 VLA、预设动作比较；预测视频看起来合理，不代表抓取准确。'),
   gate:t('Measure rollout divergence from observed actions, closed-loop task success, latency and recovery on matched hardware.','在相同硬件条件下，比较预测与实际动作的偏差、任务成功率、延迟和异常恢复表现。'),blocked:false
  };
  if(m==='baseline')return {
   headline:t('Test fixed automation before adding learning','先测试固定自动化，再考虑学习模型'),
   why:t('Known item geometry and a repeatable station may be served by a dedicated gripper and scripted motion. Use learning only if variation creates a valuable unmet capability.','物品形状已知、工位固定时，专用夹具和预设动作可能已经够用。只有物品变化带来明显的能力不足，才考虑学习模型。'),
   gate:t('Measure variation tolerance, setup effort and verified placement cost against a learned-policy candidate.','比较对物品变化的适应能力、配置投入和正确放置一次的成本，再评估学习模型是否更合适。'),blocked:false
  };
  return {
   headline:t('VLA is a bounded manipulation candidate','在限定操作任务中评估 VLA'),
   why:t('Vision-Language-Action can condition robot actions on images, task language and robot state. A candidate such as OpenPI still needs the correct embodiment, action interface and task data.','Vision-Language-Action 可根据图像、任务语言与机器人状态生成动作。OpenPI 等候选仍需适配机器人本体、动作接口与任务数据。'),
   gate:t('First compare with scripted manipulation. Test placement accuracy, held-out objects, intervention rate and latency in a controlled environment.','先与预设动作比较。在受控环境中，测试放置准确性、未参与训练的物品表现、人工接管率和延迟。'),blocked:false
  };
 }
 function add(en,zh){state.log.push({revision:state.revision,en,zh});}
 function change(key,value){
  state[key]=value;state.revision++;state.stage=0;state.scan='';state.count='';state.notice='';
  add('Assumptions changed; earlier review and receipt invalidated.','任务条件已改变，需要重新审核和核验收货。');render();
 }
 function svg(){
  const arrived=state.stage>=3;const person=state.condition==='human';
  return '<svg viewBox="0 0 600 330" role="img" aria-label="'+t('Task conditions and verification','任务条件与核验')+'"><defs><pattern id="lab-grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#26313c" stroke-width="1"/></pattern></defs><rect width="600" height="330" fill="url(#lab-grid)"/><rect x="34" y="100" width="104" height="144" rx="5" fill="#29323d" stroke="#667181"/><text x="86" y="82" text-anchor="middle" fill="#b1bdc2" font-size="17">'+t('Prepare','备货')+'</text><rect x="458" y="100" width="108" height="144" rx="5" fill="#29323d" stroke="#667181"/><text x="512" y="82" text-anchor="middle" fill="#b1bdc2" font-size="17">'+t('Verify','核验')+'</text><path d="M140 174H450" stroke="'+(state.condition==='blocked'?'#e8c68f':'#c4b5fd')+'" stroke-width="3" stroke-dasharray="8 7"/>'+(state.condition==='blocked'?'<rect x="284" y="133" width="38" height="84" rx="3" fill="#665138"/><text x="303" y="245" text-anchor="middle" fill="#e8c68f" font-size="16">'+t('Blocked','受阻')+'</text>':'')+(person?'<circle cx="307" cy="137" r="13" fill="#e8c68f"/><path d="M307 152V193M287 170H327M307 191L289 221M307 191L325 221" stroke="#e8c68f" stroke-width="8" stroke-linecap="round"/>':'')+(state.task==='tote'?'<g transform="translate('+(arrived?408:165)+',174)"><rect x="-31" y="-26" width="62" height="52" rx="10" fill="#7965b5" stroke="#e1d6ff" stroke-width="2"/><rect x="-20" y="-18" width="40" height="30" rx="2" fill="#b1a5d2"/><circle cx="-21" cy="29" r="6" fill="#8290a0"/><circle cx="21" cy="29" r="6" fill="#8290a0"/></g>':'<g transform="translate(250,225)"><rect x="-20" y="-8" width="100" height="18" rx="5" fill="#7965b5"/><path d="M0 -7L30 -80L'+(arrived?'170 -65':'75 -127')+'" stroke="#c4b5fd" stroke-width="18" stroke-linecap="round" fill="none"/><circle cx="30" cy="-80" r="12" fill="#f2eee5"/><path d="M'+(arrived?'170 -65l12 -15m-12 15l18 3':'75 -127l15 -15m-15 15l18 3')+'" stroke="#e8c68f" stroke-width="5" fill="none"/></g>')+'<rect x="'+(arrived?478:63)+'" y="148" width="50" height="37" rx="'+(state.task==='garment'?12:3)+'" fill="'+(state.condition==='mismatch'?'#e8c68f':'#c4b5fd')+'"/><text x="300" y="35" text-anchor="middle" fill="#c4b5fd" font-size="18">'+t('Business intent → physical task → verified result','业务意图 → 现场任务 → 核验结果')+'</text><text x="300" y="305" text-anchor="middle" fill="#b1bdc2" font-size="15">'+t('Task state','任务状态')+'</text></svg>';
 }
 const steps=[['Draft','任务草案'],['Conditions reviewed','条件已审核'],['Rehearsal approved','预演已批准'],['Illustrative arrival','示例已到站'],['Receipt verified','收货已核验'],['Illustrative SAP acknowledgment','示例 SAP 回执']];
 function render(){
  const d=decision(),task=tasks[state.task];
  root.innerHTML='<h2>'+t('Which capability earns its place?','哪种技术值得投入？')+'</h2><p class="lab-intro">'+t('Compare task conditions, automation choices and independent receipt in this concept. The states use illustrative data; VLA/WAM remain research candidates.','通过示例比较任务条件、自动化方案与收货核验。VLA／WAM 在这里属于待验证的研究方向。')+'</p><div class="lab-controls"><label>'+t('Physical task','现场任务')+'<select id="lab-task">'+Object.keys(tasks).map(k=>'<option value="'+k+'" '+(state.task===k?'selected':'')+'>'+names({[k]:tasks[k].name},k)+'</option>').join('')+'</select></label><label>'+t('Approach to examine','待比较方案')+'<select id="lab-approach">'+Object.keys(methods).map(k=>'<option value="'+k+'" '+(state.approach===k?'selected':'')+'>'+names(methods,k)+'</option>').join('')+'</select></label></div><div class="lab-scenarios" role="group" aria-label="'+t('Change a task condition','改变任务条件')+'">'+Object.keys(conditions).map(k=>'<button data-condition="'+k+'" aria-pressed="'+(state.condition===k)+'">'+names(conditions,k)+'</button>').join('')+'</div><div class="lab-main"><div><div class="lab-stage">'+svg()+'<p class="stage-caption">'+t('Required object','目标物品')+': '+task.object+' · '+t('Quantity','数量')+': '+task.qty+' · '+t('Revision','版本')+': '+state.revision+'</p></div><div class="lab-state" role="status">'+names({s:steps[state.stage]},'s')+'</div></div><div class="lab-verdict"><h3>'+d.headline+'</h3><p>'+d.why+'</p><p><strong>'+t('Next investment gate: ','继续投入前要验证：')+'</strong>'+d.gate+'</p><div class="lab-actions"><button id="lab-review" '+(d.blocked||state.stage!==0?'disabled':'')+'>'+t('Review task conditions','复核任务条件')+'</button><button id="lab-authorize" '+(state.stage!==1?'disabled':'')+'>'+t('Approve illustrative rehearsal','批准示例预演')+'</button><button id="lab-run" class="lab-primary" '+(state.stage!==2?'disabled':'')+'>'+t('Rehearse an arrival','预演到站')+'</button></div><p class="lab-toast" aria-live="polite">'+state.notice+'</p></div></div><div class="lab-chain" aria-label="'+t('Task state sequence','任务状态序列')+'">'+steps.map((x,i)=>'<span data-done="'+(i<=state.stage)+'">'+(i>0?'→ ':'')+x[cn()?1:0]+'</span>').join('')+'</div><fieldset><legend>'+t('Independent receipt check','独立收货核验')+'</legend><p>'+t('Enter a simulated physical scan and observed count. Spoken intent or a predicted arrival does not complete the task.','输入模拟扫描得到的物品编号和现场清点数量。口头指令或预测到站，都不能代替完成任务的证据。')+'</p><div class="lab-receipt"><label>'+t('Scanned object ID','扫描物品编号')+'<input id="lab-scan" autocomplete="off" value="'+state.scan+'" placeholder="'+task.object+'"></label><label>'+t('Observed quantity','现场清点数量')+'<input id="lab-count" type="number" min="0" step="1" value="'+state.count+'" placeholder="'+task.qty+'"></label><button id="lab-verify" '+(state.stage!==3?'disabled':'')+'>'+t('Verify illustrative receipt','核验示例收货')+'</button></div><div class="lab-actions"><button id="lab-ack" '+(state.stage!==4?'disabled':'')+'>'+t('Record illustrative SAP acknowledgment','记录示例 SAP 回执')+'</button></div></fieldset>'+details()+'<details><summary>'+t('Decision and verification log','决策与核验记录')+'</summary><ol class="lab-log">'+state.log.map(x=>'<li>v'+x.revision+' — '+(cn()?x.zh:x.en)+'</li>').join('')+'</ol></details>';
  root.querySelector('#lab-task').onchange=e=>change('task',e.target.value);root.querySelector('#lab-approach').onchange=e=>change('approach',e.target.value);
  root.querySelectorAll('[data-condition]').forEach(b=>b.onclick=()=>change('condition',b.dataset.condition));
  const advance=(id,from,en,zh)=>{root.querySelector(id).onclick=()=>{if(state.stage!==from||decision().blocked)return;state.stage++;state.notice='';add(en,zh);render();};};
  advance('#lab-review',0,'Current task conditions reviewed.','已复核当前任务条件。');
  advance('#lab-authorize',1,'Illustrative rehearsal approved; no hardware authorization issued.','已批准示例预演，未发出硬件授权。');
  advance('#lab-run',2,'Fixture arrival shown. Object identity and quantity remain unverified.','已显示模拟到站，物品编号和数量仍待核验。');
  root.querySelector('#lab-scan').oninput=e=>state.scan=e.target.value;root.querySelector('#lab-count').oninput=e=>state.count=e.target.value;
  root.querySelector('#lab-verify').onclick=()=>{
   if(state.stage!==3||decision().blocked)return;
   if(state.scan.trim()!==task.object||state.count.trim()===''||Number(state.count)!==task.qty){
    state.notice=t('Receipt blocked: object identity or count does not match the approved task.','暂不能收货：物品编号或数量与已批准任务不符。');add('Receipt rejected: scan or quantity mismatch.','收货确认失败：扫描编号或数量不符。');
   }else{state.stage=4;state.notice='';add('Independent fixture scan and count matched. Local receipt verified.','模拟扫描编号与清点数量一致，现场收货已核验。');}render();
  };
  advance('#lab-ack',4,'Separate illustrative SAP acknowledgment recorded; no system call.','已记录模拟 SAP 确认，未调用真实系统。');
 }
 function contract(){return {task_id:'FF-REHEARSAL-104',revision:state.revision,object_id:tasks[state.task].object,quantity:tasks[state.task].qty,origin:'Preparation station',destination:'Verification station',method_candidate:chosen(),observation_status:state.condition,authorization:'Illustrative rehearsal only',receipt_verified:state.stage>=4,sap_acknowledged_in_fixture:state.stage===5};}
 function details(){
  const tableRows=[
   [t('AMR / Fleet baseline','现有 AMR 与车队调度'),t('Bounded transport between known stations. Navigation and dispatch remain with the selected supplier.','在固定工位之间运输，导航与调度由所选供应商负责。'),t('Route / station map, payload limits, task and acknowledgment interface, safety response.','路线与工位地图、负载约束、任务与回执接口、安全响应。')],
   [t('VLA candidate','VLA 方案'),t('Images + language + robot state → action chunks. Explore rigid-item handling before unconstrained garment picking.','图像、语言和机器人状态共同决定一组连续动作。先探索硬质包装物品的操作，再研究更复杂的衣物拣选。'),t('Compatible embodiment and gripper; camera / state schema; demonstration data; closed-loop latency and held-out evaluation.','机器人与夹具适配、相机和状态数据格式、操作示范、反馈延迟，以及新样本测试。')],
   [t('WAM candidate','WAM 研究方向'),t('Jointly model future visual states and actions. Compare prediction with observed rollouts; a WAM can be a policy, not just a preview renderer.','同时预测后续画面与动作，并与实际执行比较。WAM 也可能用于生成动作策略，不能只根据预测画面判断效果。'),t('Matched video / action data, deployment compute, prediction error and task success under the target conditions.','同步的视频与动作数据、运行所需算力、目标条件下的预测误差和任务成功率。')]
  ];
  const gates=[
   [t('Demand and baseline','需求与现有方案'),t('Observe a replenishment task with operators. Does transport or manipulation cause the real bottleneck?','观察操作人员如何完成补货，判断主要瓶颈在运输还是物品操作。'),t('Continue only if a valuable unmet task remains after simpler alternatives.','确认简单方案仍无法解决重要问题后，再继续投入。')],
   [t('Controlled technical slice','限定范围的技术验证'),t('Define the robot, gripper, objects, scene, dataset and excluded conditions with Engineering. Compare baseline, VLA and WAM where relevant.','与工程团队明确机器人、夹具、物品、环境、数据集和适用范围，再按任务需要比较现有方案、VLA 与 WAM。'),t('Agree task-specific acceptance bounds before testing; record failures and intervention.','测试前约定验收标准，并记录失败和人工接管。')],
   [t('Held-out and recovery tests','新样本与异常恢复测试'),t('Change object, lighting and placement; test stale evidence, wrong identity, interruptions and network loss.','改变物品、光照和摆放，测试信息过期、编号不符、人员中断和断网时的表现。'),t('Proceed only within tested operating conditions and a validated human / safety handoff.','确认适用条件、人工接管和安全响应都经过验证后，再进入下一阶段。')],
   [t('Customer workflow validation','客户工作流验证'),t('Compare cost per verified correct task, total checking effort, retries and handoff clarity.','比较每次正确完成任务的成本、全部核验投入、重试次数，以及人员是否清楚交接要求。'),t('Continue, revise or stop based on incremental value; model novelty alone is insufficient.','根据实际增加的价值，决定继续、调整或停止。模型新颖本身不足以支持投入。')]
  ];
  function table(headers,rows){return '<div class="lab-table-wrap"><table><thead><tr>'+headers.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';}
  return '<details><summary>'+t('Technology choices and their requirements','技术选型与所需条件')+'</summary>'+table([t('Candidate','候选'),t('Role in this proposal','在方案中承担什么'),t('Engineering questions','需要工程团队确认什么')],tableRows)+'</details><details><summary>'+t('From business intent to an action contract','从业务任务到机器人执行')+'</summary><p>'+t('The agent helps structure the task and request a permitted service. A capability adapter maps it to a Fleet job or a robot-specific action interface. Learned policies remain inside their tested operating domain; a validated safety system governs motion.','智能体整理业务任务，并请求已授权的服务。适配层再将任务转换为车队作业或机器人动作指令。模型只能在已验证的条件下运行，机器人动作仍受独立安全系统约束。')+'</p><div class="lab-architecture">'+t('Business task + human review → permitted service request → Fleet / manipulation adapter → controller + independent safety → observed outcome → receipt verification → SAP acknowledgment','业务任务与人工审核 → 已授权的服务请求 → 车队或机器人适配层 → 控制器与安全系统 → 实际执行结果 → 收货核验 → SAP 确认')+'</div><pre>'+JSON.stringify(contract(),null,2)+'</pre><p>'+t('Idempotent requests, timeouts, cancellation and stale task revisions need explicit engineering ownership. Fleet acceptance, physical arrival and SAP acknowledgment remain different states.','重复请求处理、超时、取消和旧版任务失效，都需要明确工程实现。车队接受任务、货物到站和 SAP 确认，分别呈现。')+'</p></details><details><summary>'+t('Staged validation and investment decisions','分阶段验证与投入决策')+'</summary>'+table([t('Stage','阶段'),t('Test','测试'),t('Decision','决策')],gates)+'<p>'+t('Proposed measures: verified task success; placement error where applicable; human intervention and recovery; observation age; p95 sensing-to-action latency; total cost per correct task. Set thresholds with the domain and engineering owners before trials. No measured improvements are claimed.','建议衡量任务成功率、物品放置误差、人工接管、异常恢复、现场信息时效、感知到动作的 p95 延迟，以及每次正确完成任务的总成本。测试前需与业务及工程负责人约定标准，目前尚无实测改善结果。')+'</p></details>';
 }
 add('Opened a task-first concept exploration. No model or robot is connected.','已打开任务与技术方案比较，未连接模型或机器人。');
 document.addEventListener('portfolio-language-change',()=>{state.notice='';render();});render();
 window.fieldFrameLab={snapshot:()=>JSON.parse(JSON.stringify({...state,decision:decision(),contract:contract()}))};
})();
