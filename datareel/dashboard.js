
// SAC data cards embedded in the existing Joule Space workspace.
const sacDashboard = (() => {
const state = {filters:{regions:['apac','europe','na','latam','mea'],from:0,to:7,year:2024},tableSort:'revenue',sortDirection:-1,selectedRegion:null,selectedMonth:null};
const fmt=(n,d=2)=>Number(n).toFixed(d);
const sum=a=>a.reduce((total,n)=>total+n,0);
const close=()=>closeOverlay();
const dataModal=(title,body,submit,label)=>modal(title,`<div class="sac-data-details">${body}</div>`,submit,label);
const formatActions=html=>html.replace(/data-action="(?!video-)/g,'data-action="sac-');
const regions = [
  {
    id: "apac",
    name: "Asia Pacific",
    cn: "亚太",
    revenue: 13.53,
    growth: 7.15,
  },
  { id: "europe", name: "Europe", cn: "欧洲", revenue: 12, growth: 5 },
  { id: "na", name: "North America", cn: "北美", revenue: 10.36, growth: 3 },
  {
    id: "latam",
    name: "Latin America",
    cn: "拉丁美洲",
    revenue: 7.45,
    growth: 7.9,
  },
  {
    id: "mea",
    name: "Middle East & Africa",
    cn: "中东及非洲",
    revenue: 6.99,
    growth: 4.4,
  },
];
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
];
const monthly = [4.82, 5.14, 6.21, 5.54, 6.87, 7.45, 7, 7.3];

function data() {
  const f = state.filters,
    scale = f.year === 2025 ? 1.12 : 1,
    rows = regions.filter((r) => f.regions.includes(r.id)),
    range = monthly.slice(f.from, f.to + 1),
    fraction = sum(range) / 50.33,
    total = sum(rows.map((r) => r.revenue)) * fraction * scale,
    series = range.map((v, i) => ({
      name: months[i + f.from],
      i: i + f.from,
      value: ((v * sum(rows.map((r) => r.revenue))) / 50.33) * scale,
    }));
  return {
    rows: rows.map((r) => ({ ...r, value: r.revenue * fraction * scale })),
    total,
    series,
    avg: total / series.length,
    min: Math.min(...series.map((p) => p.value)),
    max: Math.max(...series.map((p) => p.value)),
    growth:
      rows.length === 5 ? 5.08 : sum(rows.map((r) => r.growth)) / rows.length,
    period: `${months[f.from].slice(0, 3)}–${months[f.to].slice(0, 3)} ${f.year}`,
    year: f.year,
  };
}

function metric(value, label, color = "", action = "metric", id = "") {
  return `<button class="metric" data-action="${action}" data-id="${id}"><span class="value ${color}">${value}</span><span class="label">${label}</span></button>`;
}

function barChart(d) {
  const w = 700,
    h = 296,
    l = 54,
    t = 8,
    b = 255,
    r = 10,
    maximum = Math.max(
      15,
      Math.ceil(Math.max(...d.rows.map((r) => r.value)) / 5) * 5,
    ),
    step = (w - l - r) / d.rows.length;
  let rows = [...d.rows];
  if (state.tableSort === "name")
    rows.sort((a, b) => state.sortDirection * a.name.localeCompare(b.name));
  else
    rows.sort(
      (a, b) =>
        state.sortDirection *
        ((state.tableSort === "growth" ? a.growth : a.value) -
          (state.tableSort === "growth" ? b.growth : b.value)),
    );
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="group" aria-label="Revenue by Region 柱状图">${[
    0, 1, 2, 3,
  ]
    .map((i) => {
      const v = (maximum * i) / 3,
        y = b - ((b - t) * i) / 3;
      return `<line class="gridline" x1="${l}" x2="${w - r}" y1="${y}" y2="${y}"/><text x="${l - 8}" y="${y + 4}" text-anchor="end">${Number(v.toFixed(1))}</text>`;
    })
    .join(
      "",
    )}<path class="axis" d="M${l} ${t}V${b}H${w - r}" fill="none"/>${rows
    .map((r, i) => {
      const x = l + i * step + 13,
        bw = step - 26,
        height = (r.value / maximum) * (b - t),
        selected = state.selectedRegion;
      return `<rect class="bar ${selected ? (selected === r.id ? "selected" : "dim") : ""}" x="${x}" y="${b - height}" width="${bw}" height="${height}" rx="3" role="button" tabindex="0" aria-label="${r.name}: ${fmt(r.value)} million USD, growth ${r.growth}%" data-action="region" data-id="${r.id}" data-tooltip="region"><title>${r.name}: $${fmt(r.value)}M · Growth ${r.growth}%</title></rect><text x="${x + bw / 2}" y="${b + 22}" text-anchor="middle">${r.id === "mea" ? "Middle East & …" : r.name}</text>`;
    })
    .join("")}</svg>`;
}

function lineChart(d) {
  const w = 700,
    h = 280,
    l = 70,
    r = 18,
    t = 8,
    b = 245,
    top = d.max || 1,
    steps = [0, 2, 4, 6].filter((n) => n < top),
    ticks = [...steps, top],
    points = d.series.map((p, i) => ({
      ...p,
      x:
        l +
        (w - l - r) * (d.series.length === 1 ? 0.5 : i / (d.series.length - 1)),
      y: b - (p.value / top) * (b - t),
    }));
  let path = points
    .map((p, i) => {
      if (!i) return `M${p.x},${p.y}`;
      const prev = points[i - 1],
        mid = (prev.x + p.x) / 2;
      return `C${mid},${prev.y} ${mid},${p.y} ${p.x},${p.y}`;
    })
    .join(" ");
  return `<svg class="chart monthly-chart" viewBox="0 0 ${w} ${h}" role="group" aria-label="Monthly Revenue Trend 折线图">${ticks
    .map((v) => {
      const y = b - (v / top) * (b - t);
      return `<line class="gridline" x1="${l}" x2="${w - r}" y1="${y}" y2="${y}"/><text x="${l - 7}" y="${y + 4}" text-anchor="end">${Math.round(v * 1e6)}</text>`;
    })
    .join(
      "",
    )}<path class="axis" d="M${l} ${t}V${b}H${w - r}" fill="none"/><path d="${path}" fill="none" stroke="#5089ff" stroke-width="2"/>${points.map((p) => `<g role="button" tabindex="0" data-action="month" data-index="${p.i}" data-tooltip="month" aria-label="${p.name}: ${fmt(p.value)} million USD"><circle class="chart-hit" cx="${p.x}" cy="${p.y}" r="13"/><circle class="chart-dot" cx="${p.x}" cy="${p.y}" r="3.5"/><title>${p.name}: $${fmt(p.value)}M</title></g><text x="${p.x}" y="${b + 22}" text-anchor="middle">${d.series.length > 5 ? p.name : p.name}</text>`).join("")}</svg>`;
}

function dashboard() {
  const d=data(),tr=DataReelI18n.text,label=DataReelI18n.display;
  const top=[...d.rows].sort((a,b)=>b.value-a.value)[0];
  const growth=[...d.rows].sort((a,b)=>b.growth-a.growth)[0];
  const peak=d.series.find(p=>p.value===d.max),low=d.series.find(p=>p.value===d.min);
  const sorted=[...d.rows].sort((a,b)=>state.tableSort==='name'?state.sortDirection*a.name.localeCompare(b.name):state.sortDirection*((state.tableSort==='growth'?a.growth:a.value)-(state.tableSort==='growth'?b.growth:b.value)));
  const name=r=>label(r.name),period=label(d.period);
  return `<div class="dashboard"><div class="left-column">
    <section class="card kpi-card"><div class="cardhead">${icon('money')}<div><h3>${d.year} ${label('Revenue KPIs')}</h3><p>${period} · ${tr(d.series.length+'-month sales summary (USD)',d.series.length+' 个月销售概览（美元）')}</p></div></div>
    <div class="kpi-grid"><div>${metric(fmt(d.total)+' M',label('Total Revenue (USD)'),'green','metric','revenue')}<div class="footnote">${period}</div></div><div>${metric(fmt(d.growth)+' %',label('Avg Growth Rate'),'green','metric','growth')}<div class="footnote">${tr('Illustrative growth metric','示例增长指标')}</div></div><div class="top-region"><span>${label('Top Growth Region')}</span><button data-action="region" data-id="${growth.id}">${name(growth)}</button><div class="footnote">+${growth.growth}%</div></div></div></section>
    <section class="card region-card"><div class="cardhead">${icon('bars')}<div><h3>${label('Revenue by Region')} — ${d.year}</h3><p>${tr('Selected period · '+d.rows.length+' regions · USD',period+' · '+d.rows.length+' 个区域 · 美元')}</p></div></div>
    <div class="region-summary">${metric(fmt(d.total)+' M',label('Total Revenue (USD)'),'blue','metric','revenue')}${metric(fmt(top.value)+' M',label('Top Revenue Region'),'','region',top.id)}${metric(growth.growth+'%',label('Highest Growth Rate'),'','region',growth.id)}</div>
    <p class="region-description">${tr(name(top)+' leads revenue at $'+fmt(top.value)+'M. '+name(growth)+' has the highest illustrative growth rate at '+growth.growth+'%.',name(top)+'的营收最高，为 '+fmt(top.value)+' 百万美元。'+name(growth)+'的示例增长率最高，为 '+growth.growth+'%。')}</p>
    ${barChart(d)}<div class="table-wrap"><table aria-label="${tr('Regional sales data','区域销售数据')}"><thead><tr><th><button data-action="table-sort" data-value="name">${label('Region')} ${icon('down')}</button></th><th><button data-action="table-sort" data-value="revenue">${label('Revenue (USD M)')} ${icon('down')}</button></th><th><button data-action="table-sort" data-value="growth">${label('Growth Rate (%)')} ${icon('down')}</button></th></tr></thead><tbody>${sorted.map(r=>`<tr data-action="region" data-id="${r.id}" tabindex="0" role="button" aria-label="${name(r)}"><td>${name(r)}</td><td>${fmt(r.value)}</td><td>${r.growth}</td></tr>`).join('')}</tbody></table></div></section></div>
    <div class="right-column"><section class="card monthly-card"><div class="cardhead">${icon('chart')}<div><h3>${label('Monthly Revenue Trend')} — ${d.year}</h3><p>${period} · ${d.rows.length===5?label('All Regions'):d.rows.map(name).join('、')}</p></div></div><div class="monthly-kpis">${metric(fmt(d.total)+' M',label('Total Revenue (USD)'),'green','metric','revenue')}${metric(fmt(d.avg)+' M',label('Avg Monthly (USD)'),'','metric','monthly')}${metric(fmt(d.min)+' M',label('Lowest Month (USD)'),'amber','month',String(low.i))}${metric(fmt(d.max)+' M',label('Peak Month (USD)'),'green','month',String(peak.i))}</div>${lineChart(d)}<div class="trajectory"><h4>${label('Growth Trajectory')}</h4><p>${tr('Revenue moves from $'+fmt(d.series[0].value)+'M in '+label(d.series[0].name)+' to $'+fmt(d.series.at(-1).value)+'M in '+label(d.series.at(-1).name)+'. '+label(peak.name)+' is the peak at $'+fmt(d.max)+'M. Inspect a month to review its regional breakdown.','营收从'+label(d.series[0].name)+'的 '+fmt(d.series[0].value)+' 百万美元变为'+label(d.series.at(-1).name)+'的 '+fmt(d.series.at(-1).value)+' 百万美元。'+label(peak.name)+'达到峰值 '+fmt(d.max)+' 百万美元。点击月份可核对区域构成。')}</p></div></section>${sacVideo.render(d)}</div></div>`;
}
function regionDetail(id) {
  const d = data(),
    r = d.rows.find((r) => r.id === id);
  if (!r) return;
  state.selectedRegion = id;
  render();
  dataModal(
    DataReelI18n.display(r.name) + DataReelI18n.text(" · Region details"," · 区域详情"),
    `<div class="detail-metric">$${fmt(r.value)} M</div><div class="detail-label">${d.period} · Revenue (USD)</div><div class="detail-grid"><div><strong>${fmt((r.value / d.total) * 100)}%</strong><span class="detail-label">占当前总营收</span></div><div><strong class="green">+${r.growth}%</strong><span class="detail-label">区域增长率</span></div></div><table><thead><tr><th>Month</th><th>Revenue (USD M)</th></tr></thead><tbody>${d.series.map((p) => `<tr><td>${p.name}</td><td>${fmt((p.value * r.value) / d.total)}</td></tr>`).join("")}</tbody></table><p class="note">演示明细：区域月度数据按总营收占比分配。点击下方按钮可联动筛选整个 Dashboard。</p>`,
    () => {
      state.filters.regions = [id];
      close();
      render();
      toast("已筛选 " + r.name);
    },
    "仅查看该区域",
  );
}

function monthDetail(index) {
  const d = data(),
    p = d.series.find((p) => p.i === Number(index));
  if (!p) return;
  state.selectedMonth = p.i;
  dataModal(
    DataReelI18n.display(p.name) + " " + d.year + DataReelI18n.text(" · Month details"," · 月度详情"),
    `<div class="detail-metric">$${fmt(p.value)} M</div><div class="detail-label">Monthly Revenue (USD)</div><table style="margin-top:22px"><thead><tr><th>Region</th><th>Revenue (USD M)</th><th>Share</th></tr></thead><tbody>${d.rows.map((r) => `<tr><td>${r.name}</td><td>${fmt((p.value * r.value) / d.total)}</td><td>${fmt((r.value / d.total) * 100, 1)}%</td></tr>`).join("")}</tbody></table><p class="note">区域拆分为基于占比的模拟数据，并非真实 SAC 查询结果。</p>`,
    () => {
      state.filters.from = p.i;
      state.filters.to = p.i;
      close();
      render();
      toast("已筛选 " + p.name);
    },
    "仅查看此月",
  );
}

function filterDialog() {
  dataModal(
    "筛选销售数据",
    `<label for="filter-year">年份</label><select name="year" id="filter-year"><option value="2024" ${state.filters.year === 2024 ? "selected" : ""}>2024 · 截图演示数据</option><option value="2025" ${state.filters.year === 2025 ? "selected" : ""}>2025 · 模拟增长 12%</option></select><label>月份范围</label><div class="range-row"><select name="from" aria-label="开始月份">${months.map((m, i) => `<option value="${i}" ${state.filters.from === i ? "selected" : ""}>${m}</option>`).join("")}</select><span>—</span><select name="to" aria-label="结束月份">${months.map((m, i) => `<option value="${i}" ${state.filters.to === i ? "selected" : ""}>${m}</option>`).join("")}</select></div><label>区域</label><div class="checkboxes">${regions.map((r) => `<label><input type="checkbox" name="regions" value="${r.id}" ${state.filters.regions.includes(r.id) ? "checked" : ""}>${r.name}</label>`).join("")}</div><p id="filter-error" role="alert" style="color:#c44f62" hidden></p>`,
    (f) => {
      const rs = f.getAll("regions"),
        from = Number(f.get("from")),
        to = Number(f.get("to"));
      if (!rs.length || from > to) {
        $("#filter-error").hidden = false;
        $("#filter-error").textContent = !rs.length
          ? "请至少选择一个区域。"
          : "开始月份不能晚于结束月份。";
        return;
      }
      state.filters = { regions: rs, from, to, year: Number(f.get("year")) };
      state.selectedRegion = null;
      close();
      render();
      toast("筛选已应用，KPI、图表和表格已同步更新");
    },
    "应用筛选",
  );
}

function exportData() {
  const d = data(),
    csv =
      "\uFEFF" +
      [
        [
          "Record Type",
          "Period",
          "Region",
          "Month",
          "Revenue (USD M)",
          "Growth Rate (%)",
        ],
        ...d.rows.map((r) => [
          "Region",
          d.period,
          r.name,
          "",
          fmt(r.value),
          r.growth,
        ]),
        ...d.series.map((p) => [
          "Month",
          d.period,
          "Selected Regions",
          p.name,
          fmt(p.value),
          "",
        ]),
      ]
        .map((row) =>
          row.map((v) => '"' + String(v).replaceAll('"', '""') + '"').join(","),
        )
        .join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  a.download = "SAC-Sales-" + d.year + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  close();
  toast("已导出当前筛选的 CSV 数据");
}
const reset=()=>{state.filters={regions:regions.map(r=>r.id),from:0,to:7,year:2024};state.selectedRegion=null;close();render();};
return {
 snapshot:data,
 render(){const d=data();return `<section class="sac-dashboard"><div class="board-section-head"><span>Sales Analysis Dashboard</span><button class="iconbtn" data-action="sac-menu" aria-label="Sales dashboard actions">${icon('more')}</button><button class="iconbtn" data-action="sac-collapse" aria-label="Collapse sales dashboard">${icon('down')}</button><div class="sac-filter-status">${d.rows.length<5||d.series.length<8||d.year!==2024?`<button data-action="sac-filters">${icon('filter')}${d.rows.length} regions · ${d.period}</button><button data-action="sac-reset" aria-label="Reset sales filters">${icon('close')}</button>`:''}</div></div><div class="sac-data-content">${formatActions(dashboard())}</div></section>`;},
 actions:{
 'sac-menu':el=>menu(el,[{icon:'filter',label:'Filter data',action:'sac-filters'},{icon:'refresh',label:'Reset filters',action:'sac-reset'},{icon:'download',label:'Export CSV',action:'sac-export'}]),
 'sac-filters':filterDialog,'sac-reset':reset,'sac-export':exportData,
 'sac-collapse':el=>{const content=el.closest('.sac-dashboard').querySelector('.sac-data-content');content.hidden=!content.hidden;el.setAttribute('aria-expanded',String(!content.hidden));},
 'sac-region':el=>regionDetail(el.dataset.id),'sac-month':el=>monthDetail(el.dataset.index??el.dataset.id),
 'sac-table-sort':el=>{const key=el.dataset.value;state.sortDirection=state.tableSort===key?-state.sortDirection:key==='name'?1:-1;state.tableSort=key;render();},
 'sac-metric':el=>{const d=data(),growth=el.dataset.id==='growth',average=el.dataset.id==='monthly';dataModal(growth?'Average Growth Rate':average?'Average Monthly Revenue':'Total Revenue',`<div class="sac-data-details"><div class="detail-metric">${growth?fmt(d.growth)+'%':'$'+fmt(average?d.avg:d.total)+' M'}</div><p>${d.period} · ${d.rows.length} regions · USD</p><p>演示数据。区域月度明细按营收占比分配。全区域增长指标保留截图中的 5.08%，区域筛选后显示所选区域的算术平均。</p></div>`,null);}
 }
};
})();
