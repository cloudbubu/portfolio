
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
  const d = data(),
    top = [...d.rows].sort((a, b) => b.value - a.value)[0],
    growth = [...d.rows].sort((a, b) => b.growth - a.growth)[0],
    peak = d.series.find((p) => p.value === d.max),
    low = d.series.find((p) => p.value === d.min);
  let sorted = [...d.rows].sort((a, b) =>
    state.tableSort === "name"
      ? state.sortDirection * a.name.localeCompare(b.name)
      : state.sortDirection *
        ((state.tableSort === "growth" ? a.growth : a.value) -
          (state.tableSort === "growth" ? b.growth : b.value)),
  );
  return `<div class="dashboard"><div class="left-column"><section class="card kpi-card"><div class="cardhead">${icon("money")}<div><h3>${d.year} Revenue KPIs</h3><p>${d.period} · ${d.series.length}-month sales summary (USD)</p></div></div><div class="kpi-grid"><div>${metric(fmt(d.total) + " M", "Total Revenue (USD)", "green", "metric", "revenue")}<div class="footnote"><span class="tag"># ${d.series.length} months</span><span>${d.period.replace("–", " — ")}</span></div></div><div>${metric(fmt(d.growth) + " %", "Avg Growth Rate", "green", "metric", "growth")}<div class="footnote"><span class="tag success">${icon("info")}+${fmt(d.growth)}%</span><span>across all months</span></div></div><div class="top-region"><span>Top Growth Region</span><button data-action="region" data-id="${growth.id}">${growth.name}</button><div class="footnote"><span class="tag success">${icon("info")}+${growth.growth}%</span><span>growth in June</span></div></div></div></section><section class="card region-card"><div class="cardhead">${icon("bars")}<div><h3>Revenue by Region — ${d.year}</h3><p>Revenue in the selected period (USD) across ${d.rows.length} regions, sorted by ${state.tableSort === "revenue" ? "revenue" : state.tableSort} ${state.sortDirection === -1 ? "descending" : "ascending"}</p></div></div><div class="region-summary">${metric(fmt(d.total) + " M", "Total Revenue (USD)", "blue", "metric", "revenue")}${metric('<span class="triangle">▴</span>' + fmt(top.value) + "M USD", "Top Revenue Region", "", "region", top.id)}${metric('<span class="triangle">▴</span>' + growth.growth + "%", "Highest Growth Rate", "", "region", growth.id)}</div><p class="region-description">${top.name} leads ${d.year} revenue at $${fmt(top.value)}M${
    d.rows.length > 1
      ? `, ahead of ${[...d.rows]
          .sort((a, b) => b.value - a.value)
          .slice(1, 3)
          .map((r) => r.name + " ($" + Number(fmt(r.value)) + "M)")
          .join(" and ")}`
      : ""
  }. ${growth.name} posts the highest growth rate at ${growth.growth}%, signalling strong momentum ${growth.id !== top.id ? "despite its smaller revenue base of $" + fmt(growth.value) + "M." : "across the selected period."}</p>${barChart(d)}<div class="table-wrap"><table aria-label="区域销售数据"><thead><tr><th><button data-action="table-sort" data-value="name">Region ${icon("down")}</button></th><th><button data-action="table-sort" data-value="revenue">Revenue (USD M) ${icon("down")}</button></th><th><button data-action="table-sort" data-value="growth">Growth Rate (%) ${icon("down")}</button></th></tr></thead><tbody>${sorted.map((r) => `<tr data-action="region" data-id="${r.id}" tabindex="0" role="button" class="${state.selectedRegion === r.id ? "selected" : ""}" aria-label="查看 ${r.name} 详情"><td>${r.name}</td><td>${Number(fmt(r.value))}</td><td>${r.growth}</td></tr>`).join("")}</tbody></table></div></section></div><div class="right-column"><section class="card monthly-card"><div class="cardhead">${icon("chart")}<div><h3>Monthly Revenue Trend — ${d.year}</h3><p>${d.period} · ${d.rows.length === 5 ? "All Regions" : d.rows.map((r) => r.name).join(", ")} · USD</p></div></div><div class="monthly-kpis">${metric(fmt(d.total) + " M", "Total Revenue (USD)", "green", "metric", "revenue")}${metric(fmt(d.avg) + " M", "Avg Monthly (USD)", "", "metric", "monthly")}${metric(fmt(d.min) + " M", "Lowest Month (USD)", "amber", "month", String(low.i))}${metric(fmt(d.max) + " M", "Peak Month (USD)", "green", "month", String(peak.i))}</div>${lineChart(d)}<div class="trajectory"><h4>Growth Trajectory</h4><p>Revenue ${d.series.at(-1).value >= d.series[0].value ? "rose" : "changed"} from $${fmt(d.series[0].value)}M in ${d.series[0].name} to $${fmt(d.series.at(-1).value)}M in ${d.series.at(-1).name}${d.series.length > 1 ? " — a " + fmt((d.series.at(-1).value / d.series[0].value - 1) * 100, 0) + "% gain over " + d.series.length + " months" : ""}, reaching a peak of $${fmt(d.max)}M in ${peak.name}. ${d.series.length > 4 ? "After a brief dip in April, revenue resumed its upward trajectory through Q2 and Q3." : "Click a month to explore its regional breakdown."}</p></div></section>${sacVideo.render(d)}</div></div>`;
}

function regionDetail(id) {
  const d = data(),
    r = d.rows.find((r) => r.id === id);
  if (!r) return;
  state.selectedRegion = id;
  render();
  dataModal(
    r.name + " · 区域详情",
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
    p.name + " " + d.year + " · 月度详情",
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
