/** Small UI helpers from the original prototype; no old shell or conversations. */

const $ = (s, root = document) => root.querySelector(s);
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const paths = {
  bars: "M4 20v-6M10 20V8M16 20V3M22 20V10",
  chart: "M3 3v18h18M6 15l4-4 5 2 6-6M6 8l4-3 5 2 6-4",
  money: "M3 9h11v11H3V9ZM7 12v5M3 15h11M18 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10ZM18 4v6M16 5h3l-2 4h3M17 16l3 2-3 3",

  plus: "M12 5v14M5 12h14",
  close: "m6 6 12 12M18 6 6 18",
  search: "M21 21l-5-5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0",
  sort: "M4 7h16M7 11h10M10 15h4",
  chevron: "m8 4 8 8-8 8",
  down: "m6 9 6 6 6-6",
  back: "m15 5-7 7 7 7",
  panel:
    "M5 5h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM8 5v14",
  chat: "M4 3h12a2 2 0 0 1 2 2v10H9l-4 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM6 7h8M6 11h6M18 7h3v13h-3v3l-4-3h-4",
  spaces: "m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5",
  cube: "m12 2 9 5v10l-9 5-9-5V7l9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5M7.5 9.5v10",
  settings:
    "m9 3 1-2h4l1 2 3 2 2 .2 2 3-1 2v3l1 2-2 3-2 .2-3 2-1 2h-4l-1-2-3-2-2-.2-2-3 1-2v-3l-1-2 2-3L6 5l3-2ZM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0",
  user: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM5 21v-3a7 7 0 0 1 14 0v3H5ZM9 21l3-7 3 7",
  folder: "M3 6h6l2 3h10v10H3V6ZM3 11h18",
  sliders:
    "M3 6h4M11 6h10M3 12h10M17 12h4M3 18h4M11 18h10M7 4h4v4H7ZM13 10h4v4h-4ZM7 16h4v4H7Z",
  send: "m21 3-7 18-4-7-7-4 18-7ZM10 14 21 3",
  connector:
    "m8 3 4 4-5 5-4-4 5-5ZM12 17l5-5 4 4-5 5-4-4ZM8 9l7 7M5 2l2 2M2 5l2 2M17 20l2 2M20 17l2 2",
  file: "M6 2h8l4 4v16H6V2ZM14 2v5h4M9 11h6M9 15h6M9 18h4",
  grid: "M5 5h.01M12 5h.01M19 5h.01M5 12h.01M12 12h.01M19 12h.01M5 19h.01M12 19h.01M19 19h.01",
  list: "M8 6h12M8 12h12M8 18h12M3 6h.1M3 12h.1M3 18h.1",
  pin: "m14 3 7 7-4 1-4 5-5-5 5-4 1-4ZM9 15l-6 6",
  edit: "m15 3 6 6-12 12H3v-6L15 3ZM12 6l6 6",
  archive: "M4 8H2V3h20v5h-2M4 8h16v13H4V8ZM9 12h6",
  copy: "M9 7h11v14H9V7ZM15 7V3H4v14h5",
  trash: "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7",
  check: "m4 12 5 5L20 6",
  globe:
    "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18",
  personal:
    "M6 4h15v15M3 7h15v15H3V7ZM13 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM7 19a4 4 0 0 1 8 0H7",
  sun: "M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM12 1v2M12 21v2M1 12h2M21 12h2M4 4l1.5 1.5M18.5 18.5 20 20M4 20l1.5-1.5M18.5 5.5 20 4",
  moon: "M20 15.5A9 9 0 0 1 8.5 4 9 9 0 1 0 20 15.5Z",
  monitor: "M4 4h16v14H4V4ZM2 20h20",
  power: "M12 2v10M6 5a9 9 0 1 0 12 0",
  sparkles: "m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7ZM20 2v4M18 4h4",
  info: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 11v6M12 7h.01",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2",
  refresh: "M20 4v6h-6M20 10a8 8 0 1 0 0 6",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  code: "m8 8-4 4 4 4M16 8l4 4-4 4",
  expand: "m8 3 4 4 4-4M8 21l4-4 4 4",
  link: "M9 15l6-6M8 16l-2 2a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0M16 8l2-2a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0",
  mail: "M3 5h18v14H3V5ZM3 6l9 7 9-7",
  book: "M12 5v16M12 5C8 2 3 3 2 4v15c4-2 7-1 10 2 3-3 6-4 10-2V4c-1-1-6-2-10 1",
  filter: "M3 3h18l-7 9v8l-4 2V12L3 3",
  language:
    "M3 5h12M9 2v3M6 5c0 7 7 11 7 11M12 5c0 7-7 11-7 11M13 21l4-11 4 11M15 17h4",
  bulb: "M8 17v-2a6 6 0 1 1 8 0v2H8ZM9 21h6",
  share:
    "M15 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM7 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM23 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM10 8l-4 7M14 8l4 7M7 18h10",
  insights: "M5 3h14v18H5V3ZM8 7h1M12 7h4M8 11h1M12 11h4M8 15h1M12 15h4",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
};
function icon(name, cls = "") {
  return name === "more"
    ? `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.7" fill="currentColor" stroke="none"/></svg>`
    : `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name] || paths.file}" ${name === "grid" ? 'stroke-width="3.5"' : ""}/></svg>`;
}
const ib = (name, action, title, extra = "") =>
  `<button class="iconbtn" data-action="${action}" title="${title}" aria-label="${title}" ${extra}>${icon(name)}</button>`;
function menu(anchor, items, options = {}) {
  const rect = anchor.getBoundingClientRect();
  activeMenu = options.key || "menu";
  $("#overlay").innerHTML =
    `<div class="popover ${options.className || ""}" role="menu" style="width:${options.width || 220}px">${items.map((i) => i.html || `<button class="menu-item ${i.danger ? "danger" : ""} ${i.checked ? "checked" : ""}" role="menuitem" data-action="${i.action}" ${i.id ? `data-id="${esc(i.id)}"` : ""} ${i.value ? `data-value="${esc(i.value)}"` : ""}>${i.icon ? icon(i.icon) : ""}${esc(i.label)}${i.suffix ? `<small>${esc(i.suffix)}</small>` : ""}</button>`).join("")}</div>`;
  const pop = $(".popover");
  const pr = pop.getBoundingClientRect();
  let x = options.left ?? rect.left;
  let y = options.above ? rect.top - pr.height - 8 : rect.bottom + 6;
  if (y + pr.height > innerHeight - 12)
    y = Math.max(10, rect.top - pr.height - 6);
  x = Math.max(10, Math.min(x, innerWidth - pr.width - 10));
  pop.style.left = x + "px";
  pop.style.top = y + "px";
  $(".menu-item")?.focus();
}
function modal(title, body, onSave, saveLabel = "Save") {
  closeOverlay();
  const tr=DataReelI18n.display;
  $("#overlay").innerHTML =
    `<div class="modal-backdrop"><form class="modal" id="dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title"><h2 id="modal-title">${esc(tr(title))}${ib("close", "close-overlay", tr("Close dialog"), 'type="button"')}</h2>${body}<div class="modal-actions"><button type="button" class="outline" data-action="close-overlay">${tr('Cancel')}</button>${onSave ? `<button type="submit" class="primary">${tr(saveLabel)}</button>` : `<button type="button" class="primary" data-action="close-overlay">${tr('Done')}</button>`}</div></form></div>`;
  $("#dialog").onsubmit = (e) => {
    e.preventDefault();
    onSave?.(new FormData(e.target));
  };
  if (typeof translateText === 'function') translateText();
  setTimeout(
    () =>
      $(".modal input,.modal textarea,.modal select,.modal .primary")?.focus(),
    20,
  );
}
