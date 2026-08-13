const STORAGE_KEY = "sixiao-onboarding-studio-v2";
const LEGACY_KEY = "sixiao-onboarding-studio-v1";

const state = loadState();
let selectedPeriod = "day";
let lastReport = null;
let toastTimer;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function localDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function loadState() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  if (saved) return { activeBrand: saved.activeBrand || "hulala", records: (saved.records || []).map(normalizeRecord), favorites: saved.favorites || [] };

  const legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || "null");
  const records = (legacy?.practices || []).map((item) => ({
    id: item.id || makeId(),
    date: item.date?.replaceAll("/", "-") || localDate(),
    brand: legacy.activeBrand || "hulala",
    project: item.title || "练习记录",
    work: item.note || "",
    result: "",
    issue: "",
    next: "",
  }));
  return { activeBrand: legacy?.activeBrand || "hulala", records: records.map(normalizeRecord), favorites: [] };
}

function normalizeRecord(record) {
  return {
    id: record.id || makeId(),
    date: record.date || localDate(),
    brand: record.brand || "hulala",
    project: record.project || "",
    work: record.work || "",
    result: record.result || "",
    issue: record.issue || "无",
    next: record.next || "根据项目安排继续推进",
    shootType: record.shootType || "",
    platform: record.platform || "",
    aspect: record.aspect || "",
    lighting: record.lighting || "",
    equipment: record.equipment || "",
    outputCount: record.outputCount ?? "",
    revisionCount: record.revisionCount ?? "",
    status: record.status || "进行中",
  };
}

function makeId() {
  return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function save(message = "已自动保存") {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  $("#save-state").textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $("#save-state").textContent = "自动保存到本机"; }, 1600);
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

window.addEventListener("training-toast", (event) => {
  if (event.detail) showToast(event.detail);
});

function escapeHtml(value = "") {
  return String(value).replace(/[&<>\'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]);
}

function brandName(brand) {
  return brand === "zg" ? "Z Gallerie" : "Hulala Home";
}

function formatDate(dateString) {
  if (!dateString) return "";
  const [year, month, day] = dateString.split("-");
  return `${year}.${month}.${day}`;
}

function updateStatus() {
  const now = new Date();
  const thisMonth = localDate(now).slice(0, 7);
  $("#active-brand-label").textContent = brandName(state.activeBrand);
  $("#record-count").textContent = state.records.length;
  $("#month-count").textContent = state.records.filter((item) => item.date.startsWith(thisMonth)).length;
  $("#record-brand").value = state.activeBrand;
}

function setDefaultDates() {
  $("#record-date").value = localDate();
  $("#report-date").value = localDate();
}

function renderRecentRecords() {
  const container = $("#recent-list");
  if (!state.records.length) {
    container.innerHTML = '<p class="empty-state">还没有记录。今天完成第一项工作后，就从这里开始。</p>';
    return;
  }

  const records = [...state.records].sort((a, b) => b.date.localeCompare(a.date));
  container.innerHTML = records.map((item) => `<article class="recent-entry">
    <time>${formatDate(item.date)}</time>
    <span class="entry-brand">${brandName(item.brand)}</span>
    <div><strong>${escapeHtml(item.project)}</strong><p>${escapeHtml(item.work)}</p><small class="entry-meta">${escapeHtml(item.status)}${item.outputCount !== "" ? " · 产出 " + escapeHtml(item.outputCount) + " 项" : ""}${item.platform ? " · " + escapeHtml(item.platform) : ""}</small></div>
    <div class="entry-actions"><button class="entry-edit" data-edit-id="${item.id}" type="button">编辑</button><button class="entry-delete" data-delete-id="${item.id}" type="button">删除</button></div>
  </article>`).join("");

  $$('[data-delete-id]').forEach((button) => button.addEventListener("click", () => {
    state.records = state.records.filter((item) => item.id !== button.dataset.deleteId);
    save();
    updateStatus();
    renderRecentRecords();
    generateReport();
    showToast("记录已删除");
  }));

  $$('[data-edit-id]').forEach((button) => button.addEventListener("click", () => startEditing(button.dataset.editId)));
}

function startEditing(id) {
  const item = state.records.find((record) => record.id === id);
  if (!item) return;
  $("#record-date").value = item.date;
  $("#record-brand").value = item.brand;
  $("#record-project").value = item.project;
  $("#record-work").value = item.work;
  $("#record-result").value = item.result;
  $("#record-issue").value = item.issue;
  $("#record-next").value = item.next;
  $("#record-shoot-type").value = item.shootType;
  $("#record-platform").value = item.platform;
  $("#record-aspect").value = item.aspect;
  $("#record-lighting").value = item.lighting;
  $("#record-equipment").value = item.equipment;
  $("#record-output-count").value = item.outputCount;
  $("#record-revision-count").value = item.revisionCount;
  $("#record-status").value = item.status;
  $("#record-form").dataset.editingId = id;
  $("#record-form").scrollIntoView({ behavior: "smooth", block: "center" });
  showToast("已载入记录，修改后重新保存");
}

function clearForm() {
  $("#record-form").reset();
  $("#record-form").dataset.editingId = "";
  $("#record-date").value = localDate();
  $("#record-brand").value = state.activeBrand;
}

function handleRecordSubmit(event) {
  event.preventDefault();
  const form = $("#record-form");
  const record = {
    id: form.dataset.editingId || makeId(),
    date: $("#record-date").value,
    brand: $("#record-brand").value,
    project: $("#record-project").value.trim(),
    work: $("#record-work").value.trim(),
    result: $("#record-result").value.trim(),
    issue: $("#record-issue").value.trim() || "无",
    next: $("#record-next").value.trim() || "根据项目安排继续推进",
    shootType: $("#record-shoot-type").value,
    platform: $("#record-platform").value,
    aspect: $("#record-aspect").value,
    lighting: $("#record-lighting").value.trim(),
    equipment: $("#record-equipment").value.trim(),
    outputCount: $("#record-output-count").value,
    revisionCount: $("#record-revision-count").value,
    status: $("#record-status").value,
  };

  if (!record.date || !record.project || !record.work) {
    showToast("请至少填写日期、项目和完成内容");
    return;
  }

  const existingIndex = state.records.findIndex((item) => item.id === record.id);
  if (existingIndex >= 0) state.records[existingIndex] = record;
  else state.records.push(record);
  save();
  clearForm();
  updateStatus();
  renderRecentRecords();
  generateReport();
  showToast(existingIndex >= 0 ? "记录已更新" : "今天的记录已保存");
}

function getDateRange(period, selectedDate) {
  const date = new Date(`${selectedDate}T12:00:00`);
  if (period === "day") return { start: selectedDate, end: selectedDate, label: formatDate(selectedDate) };
  if (period === "month") {
    const start = new Date(date.getFullYear(), date.getMonth(), 1);
    const end = new Date(date.getFullYear(), date.getMonth() + 1, 0);
    return { start: localDate(start), end: localDate(end), label: `${date.getFullYear()}年${date.getMonth() + 1}月` };
  }
  const day = date.getDay() || 7;
  const start = new Date(date);
  start.setDate(date.getDate() - day + 1);
  const end = new Date(start);
  end.setDate(start.getDate() + 4);
  return { start: localDate(start), end: localDate(end), label: `${formatDate(localDate(start))} - ${formatDate(localDate(end))}` };
}

function selectedRecords() {
  const selectedDate = $("#report-date").value || localDate();
  const range = getDateRange(selectedPeriod, selectedDate);
  return { range, records: state.records.filter((item) => item.date >= range.start && item.date <= range.end).sort((a, b) => a.date.localeCompare(b.date)) };
}

function listLines(records, key, fallback) {
  const values = records.map((item) => item[key]).filter((value) => value && value !== "无");
  return values.length ? values.map((value) => `- ${value}`).join("\n") : `- ${fallback}`;
}

function compactText(value, limit = 28) {
  const text = String(value || "").replace(/[。；;，,]+$/g, "").trim();
  return text.length > limit ? `${text.slice(0, limit)}…` : text;
}

function classifyWork(record) {
  const text = `${record.project} ${record.work} ${record.result}`;
  if (/AI|提示词|生成|场景|合成/i.test(text)) return "AI 场景";
  if (/白底|主图|静物|产品图|图库/i.test(text)) return "产品摄影";
  if (/布光|打光|控光|反射|材质|灯光/i.test(text)) return "布光控光";
  if (/视频|剪辑|调色|字幕|脚本/i.test(text)) return "视频制作";
  if (/沟通|修改|审核|交付|归档|整理/i.test(text)) return "协作交付";
  return "项目推进";
}

function optimizeWork(record) {
  const work = record.work.trim().replace(/[。；;]+$/g, "");
  const project = record.project.trim();
  if (/完成|拍摄|拍完|交付|整理|测试|修改|搭建|生成|沟通|确认/.test(work)) return `围绕“${project}”，${work}。`;
  return `围绕“${project}”，完成${work}。`;
}

function summarySentence(period, records, projects, brands) {
  const categories = [...new Set(records.map(classifyWork))];
  const prefix = period === "day" ? "今日" : period === "week" ? "本周" : "本月";
  const lead = categories.length === 1 ? `主要集中在${categories[0]}` : `覆盖${categories.slice(0, 3).join("、")}`;
  return `${prefix}围绕${projects || "当前项目"}推进工作，${lead}；涉及${brands || "相关品牌"}，已形成可交付结果，并明确了后续推进方向。`;
}

function buildReportAnalysis(records) {
  const issues = records.filter((item) => item.issue && item.issue !== "无");
  const revisions = records.reduce((sum, item) => sum + (Number(item.revisionCount) || 0), 0);
  const delivered = records.filter((item) => ["已通过", "已交付"].includes(item.status)).length;
  const pending = records.filter((item) => ["进行中", "待审核"].includes(item.status)).length;
  const issueText = issues.length ? `需要关注：${issues.map((item) => item.issue).slice(0, 2).join("；")}` : "本周期没有记录明确待确认问题。";
  const efficiency = revisions ? `共记录 ${revisions} 次修改，后续可优先沉淀高频修改点。` : "暂无修改次数记录，可继续观察审核反馈。";
  const nextFocus = pending ? `下一阶段优先推进 ${pending} 个未完成或待审核项目，并补齐交付状态。` : "当前记录项目均已完成或交付，可转入下一批产品准备。";
  return { issueText, efficiency, nextFocus, delivered };
}

function treeNode(id, title, detail, className) {
  return `<div class="tree-node ${className}" data-tree-id="${id}"><strong>${escapeHtml(title)}</strong><small>${escapeHtml(detail)}</small></div>`;
}

function buildMindTree(period, records, projects, resultSummary, nextSummary) {
  const category = [...new Set(records.map(classifyWork))].slice(0, 2).join(" / ") || "项目推进";
  const projectDetail = compactText(projects || "暂无项目记录", 19);
  const workDetail = compactText(records.map((item) => item.work).join("；"), 19);
  const resultDetail = compactText(resultSummary.replace(/^- /, ""), 19);
  const nextDetail = compactText(nextSummary.replace(/^- /, ""), 19);
  return `<div class="report-tree" aria-label="${period}思维树"><div class="tree-canvas"><svg class="tree-lines" viewBox="0 0 590 210" preserveAspectRatio="none" aria-hidden="true"><path/><path/><path/><path/><path/><path/></svg>${treeNode("root", period === "day" ? "今日工作" : period === "week" ? "本周工作" : "本月工作", category, "tree-node--root")}${treeNode("project", "项目重点", projectDetail, "tree-node--a")}${treeNode("work", "完成内容", workDetail, "tree-node--b")}${treeNode("result", "产出结果", resultDetail, "tree-node--c")}${treeNode("next", "下一步", nextDetail, "tree-node--a1")}${treeNode("action", "工作动作", category, "tree-node--b1")}${treeNode("issue", "待确认", records.some((item) => item.issue && item.issue !== "无") ? "存在待确认项" : "暂无待确认", "tree-node--c1")}</div></div>`;
}

function buildReport(period, range, records) {
  const title = period === "day" ? "工作日报" : period === "week" ? "工作周报" : "工作月报";
  const scope = period === "day" ? "今日" : period === "week" ? "本周" : "本月";
  if (!records.length) {
    return { title, scope, summary: `${scope}暂无已保存的工作记录。`, tree: "", polished: `${title}｜${range.label}\n\n${scope}暂无已保存的工作记录。`, raw: "" };
  }

  const projects = [...new Set(records.map((item) => item.project))].join("、");
  const brands = [...new Set(records.map((item) => brandName(item.brand)))].join(" / ");
  const workLines = records.map(optimizeWork).join("\n");
  const resultLines = listLines(records, "result", "暂无明确产出，请在记录中补充交付结果。");
  const issueLines = listLines(records, "issue", "无");
  const nextLines = listLines(records, "next", "根据项目安排继续推进。");
  const analysis = buildReportAnalysis(records);
  const summary = summarySentence(period, records, projects, brands);
  const tree = buildMindTree(period === "day" ? "日报" : period === "week" ? "周报" : "月报", records, projects, resultLines, nextLines);
  const polished = `${title}｜${range.label}\n负责品牌：${brands}\n涉及项目：${projects}\n\n一、工作总结\n${summary}\n\n二、工作完成情况\n${workLines}\n\n三、产出与结果\n${resultLines}\n\n四、问题与待确认\n${issueLines}\n\n五、下一步计划\n${nextLines}\n\n六、周期分析\n${analysis.issueText}\n${analysis.efficiency}\n${analysis.nextFocus}`;
  const raw = records.map((item) => `${formatDate(item.date)}｜${brandName(item.brand)}｜${item.project}\n完成：${item.work}\n结果：${item.result || "未填写"}\n问题：${item.issue || "未填写"}\n下一步：${item.next || "未填写"}`).join("\n\n");
  return { title, scope, summary, tree, polished, raw, analysis };
}

const treeEdges = [
  ["root", "project"],
  ["root", "work"],
  ["root", "result"],
  ["project", "next"],
  ["work", "action"],
  ["result", "issue"],
];
let treeEditMode = false;

function treePoint(node, canvasRect) {
  const rect = node.getBoundingClientRect();
  return {
    left: rect.left - canvasRect.left,
    right: rect.right - canvasRect.left,
    centerY: rect.top - canvasRect.top + rect.height / 2,
  };
}

function updateTreeLines() {
  const canvas = $(".tree-canvas");
  if (!canvas) return;
  const canvasRect = canvas.getBoundingClientRect();
  treeEdges.forEach(([fromClass, toClass], index) => {
    const from = $(`[data-tree-id="${fromClass}"]`, canvas);
    const to = $(`[data-tree-id="${toClass}"]`, canvas);
    const path = $$(".tree-lines path", canvas)[index];
    if (!from || !to || !path) return;
    const start = treePoint(from, canvasRect);
    const end = treePoint(to, canvasRect);
    const curve = Math.max(28, (end.left - start.right) * 0.45);
    path.setAttribute("d", `M ${start.right} ${start.centerY} C ${start.right + curve} ${start.centerY}, ${end.left - curve} ${end.centerY}, ${end.left} ${end.centerY}`);
  });
}

function setTreeEditMode(enabled) {
  treeEditMode = enabled;
  const actions = $("#tree-actions");
  const button = $("#toggle-tree-edit");
  actions?.classList.toggle("is-editing", enabled);
  if (button) button.textContent = enabled ? "完成拖拽" : "开启拖拽";
  $$(".tree-node").forEach((node) => node.classList.toggle("is-draggable", enabled));
}

function bindTreeDrag() {
  const nodes = $$(".tree-node");
  nodes.forEach((node) => {
    node.addEventListener("pointerdown", (event) => {
      if (!treeEditMode || event.button !== 0) return;
      event.preventDefault();
      const canvas = node.closest(".tree-canvas");
      const canvasRect = canvas.getBoundingClientRect();
      const nodeRect = node.getBoundingClientRect();
      const offsetX = event.clientX - nodeRect.left;
      const offsetY = event.clientY - nodeRect.top;
      node.classList.add("is-dragging");
      node.setPointerCapture?.(event.pointerId);

      const move = (moveEvent) => {
        const nextLeft = Math.max(0, Math.min(canvasRect.width - nodeRect.width, moveEvent.clientX - canvasRect.left - offsetX));
        const nextTop = Math.max(0, Math.min(canvasRect.height - nodeRect.height, moveEvent.clientY - canvasRect.top - offsetY));
        node.style.left = `${nextLeft}px`;
        node.style.top = `${nextTop}px`;
        updateTreeLines();
      };
      const up = () => {
        node.classList.remove("is-dragging");
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerup", up);
      };
      document.addEventListener("pointermove", move);
      document.addEventListener("pointerup", up, { once: true });
    });
  });
  setTreeEditMode(treeEditMode);
  requestAnimationFrame(updateTreeLines);
}

function treeSnapshot() {
  const canvas = $(".tree-canvas");
  if (!canvas) return [];
  const canvasRect = canvas.getBoundingClientRect();
  return $$(".tree-node", canvas).map((node) => {
    const point = treePoint(node, canvasRect);
    return {
      id: node.dataset.treeId || node.className,
      title: $("strong", node)?.textContent || "",
      detail: $("small", node)?.textContent || "",
      x: Math.round(point.left),
      y: Math.round(node.getBoundingClientRect().top - canvasRect.top),
      width: Math.round(node.getBoundingClientRect().width),
      height: Math.round(node.getBoundingClientRect().height),
    };
  });
}

function buildExportTree(range, records) {
  const projects = [...new Set(records.map((item) => item.project))];
  const children = (key, fallback) => records.length ? records.map((item) => ({ title: item[key] || fallback, children: [] })) : [{ title: fallback, children: [] }];
  return {
    title: lastReport?.title || "工作报告",
    detail: range.label,
    children: [
      { title: "工作总结", detail: lastReport?.summary || "", children: [] },
      { title: "项目重点", children: projects.map((project) => ({ title: project, children: [] })) },
      { title: "完成内容", children: children("work", "暂无完成内容") },
      { title: "产出结果", children: children("result", "暂无明确产出") },
      { title: "问题与待确认", children: children("issue", "无") },
      { title: "下一步计划", children: children("next", "根据项目安排继续推进") },
    ],
  };
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function escapeXml(value = "") {
  return String(value).replace(/[&<>\'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&apos;", '"': "&quot;" })[char]);
}

function exportTreePng() {
  const nodes = treeSnapshot();
  if (!nodes.length) return showToast("请先生成一份报告");
  const width = 620;
  const height = 240;
  const paths = treeEdges.map(([fromId, toId]) => {
    const from = nodes.find((node) => node.id === fromId);
    const to = nodes.find((node) => node.id === toId);
    if (!from || !to) return "";
    const x1 = from.x + from.width;
    const y1 = from.y + from.height / 2;
    const x2 = to.x;
    const y2 = to.y + to.height / 2;
    const curve = Math.max(28, (x2 - x1) * 0.45);
    return `<path d="M ${x1} ${y1} C ${x1 + curve} ${y1}, ${x2 - curve} ${y2}, ${x2} ${y2}" />`;
  }).join("");
  const nodeMarkup = nodes.map((node) => `<g transform="translate(${node.x},${node.y})"><rect width="${node.width}" height="${node.height}" rx="4" class="node"/><text x="11" y="22" class="title">${escapeXml(node.title)}</text><text x="11" y="38" class="detail">${escapeXml(node.detail)}</text></g>`).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#f4f2ed"/><style>path{fill:none;stroke:#b87954;stroke-opacity:.65;stroke-width:1.3}.node{fill:#fffefa;stroke:#8b9690;stroke-width:1}.title{fill:#28312f;font:500 12px Arial,"Microsoft YaHei",sans-serif}.detail{fill:#66716d;font:11px Arial,"Microsoft YaHei",sans-serif}</style>${paths}${nodeMarkup}</svg>`;
  const image = new Image();
  image.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = width * 2;
    canvas.height = height * 2;
    const context = canvas.getContext("2d");
    context.scale(2, 2);
    context.drawImage(image, 0, 0, width, height);
    canvas.toBlob((blob) => blob && downloadBlob(blob, `${lastReport.title}-思维树.png`), "image/png");
  };
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  showToast("正在生成 PNG");
}

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function u16(value) { return [value & 255, (value >>> 8) & 255]; }
function u32(value) { return [value & 255, (value >>> 8) & 255, (value >>> 16) & 255, (value >>> 24) & 255]; }

function zipStore(files) {
  const encoder = new TextEncoder();
  const chunks = [];
  const central = [];
  let offset = 0;
  files.forEach(([name, content]) => {
    const nameBytes = encoder.encode(name);
    const data = content instanceof Uint8Array ? content : encoder.encode(content);
    const crc = crc32(data);
    const local = new Uint8Array([...u32(0x04034b50), ...u16(20), ...u16(0x800), ...u16(0), ...u16(0), ...u16(0), ...u32(crc), ...u32(data.length), ...u32(data.length), ...u16(nameBytes.length), ...u16(0), ...nameBytes, ...data]);
    chunks.push(local);
    central.push({ nameBytes, crc, size: data.length, offset });
    offset += local.length;
  });
  const centralStart = offset;
  central.forEach(({ nameBytes, crc, size, offset: fileOffset }) => {
    chunks.push(new Uint8Array([...u32(0x02014b50), ...u16(20), ...u16(20), ...u16(0x800), ...u16(0), ...u16(0), ...u16(0), ...u32(crc), ...u32(size), ...u32(size), ...u16(nameBytes.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(fileOffset), ...nameBytes]));
    offset += chunks.at(-1).length;
  });
  const centralSize = offset - centralStart;
  chunks.push(new Uint8Array([...u32(0x06054b50), ...u16(0), ...u16(0), ...u16(central.length), ...u16(central.length), ...u32(centralSize), ...u32(centralStart), ...u16(0)]));
  return new Blob(chunks, { type: "application/xmind" });
}

function markdownTree(node, depth = 0) {
  const line = `${"  ".repeat(depth)}- ${node.title}${node.detail ? `: ${node.detail}` : ""}\n`;
  return line + (node.children || []).map((child) => markdownTree(child, depth + 1)).join("");
}

function exportTreeXmind() {
  const { range, records } = selectedRecords();
  if (!records.length) return showToast("请先生成一份报告");
  const tree = buildExportTree(range, records);
  const content = [{ id: makeId(), class: "sheet", rootTopic: { id: makeId(), title: tree.title, children: tree.children.map((child) => ({ id: makeId(), title: child.title, notes: child.detail ? { plain: child.detail } : undefined, children: (child.children || []).map((leaf) => ({ id: makeId(), title: leaf.title })) })) } }];
  const manifest = { "file-entries": { "content.json": {}, "content.md": {}, "manifest.json": {} } };
  const files = [["content.json", JSON.stringify(content, null, 2)], ["content.md", `# ${tree.title}\n\n${markdownTree(tree)}`], ["manifest.json", JSON.stringify(manifest, null, 2)]];
  downloadBlob(zipStore(files), `${lastReport.title}-${range.label.replaceAll(".", "")}.xmind`);
  showToast("XMind 文件已导出");
}

function generateReport() {
  const { range, records } = selectedRecords();
  lastReport = buildReport(selectedPeriod, range, records);
  $("#report-scope-note").textContent = selectedPeriod === "week" ? "周报只统计周一至周五" : selectedPeriod === "month" ? "月报统计整月记录" : "日报统计当天";
  $("#tree-actions").hidden = !records.length;
  $("#report-output").innerHTML = records.length ? `<div class="report-header"><strong>${lastReport.title}</strong><span>${range.label} / ${records.length} 条记录</span></div><p class="report-summary"><small>AUTO SUMMARY</small>${escapeHtml(lastReport.summary)}</p>${lastReport.tree}<div class="report-content">${escapeHtml(lastReport.polished)}</div><details class="raw-report"><summary>查看原始汇总</summary><div class="report-content">${escapeHtml(lastReport.raw || "暂无原始内容")}</div></details>` : `<div class="report-header"><strong>${lastReport.title}</strong><span>${range.label} / 0 条记录</span></div><p class="report-placeholder">${escapeHtml(lastReport.summary)}</p>`;
  if (records.length) bindTreeDrag();
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    document.execCommand("copy");
    helper.remove();
  }
}

function bindEvents() {
  $$(".brand-tab").forEach((button) => button.addEventListener("click", () => {
    state.activeBrand = button.dataset.brand;
    $$(".brand-tab").forEach((item) => item.classList.toggle("is-active", item === button));
    updateStatus();
    save();
  }));

  $$(".report-tab").forEach((button) => button.addEventListener("click", () => {
    selectedPeriod = button.dataset.period;
    $$(".report-tab").forEach((item) => item.classList.toggle("is-active", item === button));
    generateReport();
  }));

  $("#record-form").addEventListener("submit", handleRecordSubmit);
  $("#clear-form").addEventListener("click", clearForm);
  $("#report-date").addEventListener("change", generateReport);
  $("#generate-report").addEventListener("click", () => { generateReport(); showToast("报告已生成"); });
  $("#toggle-tree-edit").addEventListener("click", () => setTreeEditMode(!treeEditMode));
  $("#export-tree-png").addEventListener("click", exportTreePng);
  $("#export-tree-xmind").addEventListener("click", exportTreeXmind);
  $("#copy-report").addEventListener("click", async () => {
    if (!lastReport) generateReport();
    await copyText(lastReport.polished);
    showToast("优化版报告已复制");
  });
  $("#export-button").addEventListener("click", () => {
    const trainingTasks = JSON.parse(localStorage.getItem("sixiao-training-tasks") || "{}");
    const promptLibrary = JSON.parse(localStorage.getItem("sixiao-prompt-library-v1") || "{}");
    const promptSettings = JSON.parse(localStorage.getItem("sixiao-prompt-settings-v1") || "{}");
    const backup = { version: 2, exportedAt: new Date().toISOString(), state, trainingTasks, promptLibrary, promptSettings };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "sixiao-workspace-backup.json";
    anchor.click();
    URL.revokeObjectURL(url);
    showToast("完整备份已导出");
  });
  $("#import-button").addEventListener("click", () => $("#import-file").click());
  $("#import-file").addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const backup = JSON.parse(reader.result);
        if (!backup.state?.records || !Array.isArray(backup.state.records)) throw new Error("invalid backup");
        state.activeBrand = backup.state.activeBrand || "hulala";
        state.records = backup.state.records.map(normalizeRecord);
        state.favorites = backup.state.favorites || [];
        if (backup.trainingTasks) localStorage.setItem("sixiao-training-tasks", JSON.stringify(backup.trainingTasks));
        if (backup.promptLibrary) localStorage.setItem("sixiao-prompt-library-v1", JSON.stringify(backup.promptLibrary));
        if (backup.promptSettings) localStorage.setItem("sixiao-prompt-settings-v1", JSON.stringify(backup.promptSettings));
        window.dispatchEvent(new CustomEvent("prompt-settings-restored"));
        save("已恢复备份");
        updateStatus();
        renderRecentRecords();
        generateReport();
        showToast("完整备份已恢复");
      } catch {
        showToast("备份文件格式不正确");
      }
      event.target.value = "";
    };
    reader.readAsText(file);
  });
  $("#reset-button").addEventListener("click", () => {
    if (!window.confirm("确定清空全部工作记录吗？")) return;
    state.records = [];
    save();
    clearForm();
    updateStatus();
    renderRecentRecords();
    generateReport();
    showToast("工作记录已清空");
  });
  window.addEventListener("resize", updateTreeLines);
}

setDefaultDates();
bindEvents();
updateStatus();
renderRecentRecords();
generateReport();
