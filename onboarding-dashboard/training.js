const hulalaPromptLibrary = [
  {
    id: "warm-modern",
    label: "温暖现代",
    tag: "温暖现代",
    description: "适合客厅、餐厅和多数主推家具，画面亲切、干净、有生活感。",
    scene: "warm modern living room with soft off-white walls, light oak flooring, muted beige textiles, and restrained contemporary styling",
    light: "large north-facing window light from camera left, soft warm daylight, gentle contact shadows, subtle bounce from the opposite wall",
    style: "premium but approachable, calm, tactile, uncluttered, editorial furniture campaign",
  },
  {
    id: "quiet-luxury",
    label: "静谧奢华",
    tag: "静谧奢华",
    description: "适合高端家具和材质表现，控制色彩与装饰，突出比例和质感。",
    scene: "quiet luxury interior with warm greige plaster walls, dark walnut accents, travertine floor, sculptural decor, and generous negative space",
    light: "controlled side light through a large diffusion frame, soft directional highlights, deep but readable shadows, carefully balanced warm ambient fill",
    style: "refined, architectural, restrained, high-end catalog editorial, sophisticated material separation",
  },
  {
    id: "natural-home",
    label: "自然居家",
    tag: "自然居家",
    description: "适合强调舒适与真实使用感的产品，画面自然，不像过度布置的样板间。",
    scene: "bright natural home with linen curtains, pale timber, handmade ceramic objects, green plants, and a relaxed lived-in layout",
    light: "late morning daylight filtered through sheer curtains, soft neutral white balance, airy highlights, natural floor shadows",
    style: "organic, welcoming, honest, relaxed lifestyle furniture photography, realistic home atmosphere",
  },
  {
    id: "coastal-light",
    label: "海岸明亮",
    tag: "海岸明亮",
    description: "适合白色、浅木色和布艺产品，强调通透、轻盈和夏日生活方式。",
    scene: "sunlit coastal apartment with limewashed walls, pale oak, natural woven accents, soft blue-gray details, and an open airy composition",
    light: "bright coastal daylight softened by sheer curtains, clean high-key illumination, very soft shadows, gentle reflected sky light",
    style: "fresh, luminous, relaxed, premium lifestyle campaign, light and spacious without looking sterile",
  },
  {
    id: "moody-autumn",
    label: "秋日氛围",
    tag: "秋日氛围",
    description: "适合深色木材、皮革和秋季营销，画面更有情绪但仍保持商品清晰。",
    scene: "moody autumn living room with walnut furniture, cognac leather, olive textiles, warm stone, dried branches, and a controlled composition",
    light: "low afternoon window light from the side, warm sun filtered through curtains, soft amber highlights, cool subtle fill in the shadows",
    style: "rich, intimate, cinematic but commercially clear, tactile seasonal furniture campaign",
  },
  {
    id: "minimal-gallery",
    label: "极简画廊",
    tag: "极简画廊",
    description: "适合设计感强、造型独特或需要突出轮廓的产品。",
    scene: "minimal contemporary gallery interior with warm white sculptural walls, polished concrete floor, one restrained artwork, and abundant negative space",
    light: "soft overhead skylight combined with a broad frontal diffusion source, controlled gradient across the background, clean grounding shadow",
    style: "minimal, design-led, precise, luxury furniture catalog, product silhouette as the visual focus",
  },
  {
    id: "compact-workspace",
    label: "家庭办公",
    tag: "家庭办公",
    description: "适合办公桌、办公椅、书架和收纳产品，兼顾功能展示与生活感。",
    scene: "well-designed compact home office with a clean desk, ergonomic chair, warm timber shelving, integrated cable management, and a few purposeful objects",
    light: "soft daylight from a side window with controlled practical lamp glow, neutral fill on the product, readable details in both highlights and shadows",
    style: "focused, modern, efficient, calm productivity, premium office furniture lifestyle image",
  },
  {
    id: "family-dining",
    label: "家庭餐厅",
    tag: "家庭餐厅",
    description: "适合餐桌、餐椅、餐边柜和成套家具，方便表达尺寸关系与使用场景。",
    scene: "welcoming family dining room with a solid wood dining table, coordinated dining chairs, a low sideboard, ceramic tableware, and balanced spacing",
    light: "soft late-afternoon window light from rear left, gentle warm ambient fill, subtle table surface highlights, natural shadows under the furniture",
    style: "warm, composed, functional, believable family home, premium furniture campaign",
  },
];

const hulalaProducts = [
  ["sofa", "沙发", "sofa", "客厅家具"],
  ["modular-sofa", "模块化沙发", "modular sofa", "客厅家具"],
  ["sectional-sofa", "组合沙发", "sectional sofa", "客厅家具"],
  ["accent-chair", "单人椅", "accent lounge chair", "客厅家具"],
  ["recliner", "躺椅", "recliner chair", "客厅家具"],
  ["ottoman", "脚凳", "ottoman", "客厅家具"],
  ["coffee-table", "茶几", "coffee table", "客厅家具"],
  ["accent-table", "边几", "accent table", "客厅家具"],
  ["tv-console", "电视柜", "TV console", "客厅家具"],
  ["sofa-bed", "沙发床", "sofa bed", "客厅家具"],
  ["dining-table", "餐桌", "dining table", "餐厅家具"],
  ["dining-chair", "餐椅", "dining chair", "餐厅家具"],
  ["bar-stool", "吧台椅", "bar stool", "餐厅家具"],
  ["sideboard", "餐边柜", "sideboard cabinet", "餐厅家具"],
  ["bed", "床", "bed", "卧室家具"],
  ["nightstand", "床头柜", "nightstand", "卧室家具"],
  ["dresser", "斗柜", "dresser chest", "卧室家具"],
  ["bedroom-bench", "床尾凳", "bedroom bench", "卧室家具"],
  ["desk", "书桌", "home office desk", "书房与办公"],
  ["office-chair", "办公椅", "office chair", "书房与办公"],
  ["ergonomic-chair", "人体工学椅", "ergonomic office chair", "书房与办公"],
  ["shelf", "书架", "bookshelf", "书房与办公"],
  ["storage-cabinet", "收纳柜", "storage cabinet", "书房与办公"],
  ["outdoor-sofa", "户外沙发", "outdoor sofa", "户外家具"],
  ["outdoor-chair", "户外椅", "outdoor lounge chair", "户外家具"],
  ["outdoor-table", "户外桌", "outdoor table", "户外家具"],
  ["floor-lamp", "落地灯", "floor lamp", "灯具与装饰"],
  ["table-lamp", "台灯", "table lamp", "灯具与装饰"],
  ["mirror", "镜子", "decorative mirror", "灯具与装饰"],
  ["pet-furniture", "宠物家具", "pet furniture", "其他家具"],
];

const hulalaLights = [
  ["soft-daylight", "柔和漫射日光", "soft diffused daylight"],
  ["bright-high-key", "明亮高调光线", "bright high-key daylight"],
  ["side-directional", "柔和侧向光", "soft directional side light"],
  ["warm-evening", "暖色傍晚光与冷色环境光", "warm late-afternoon light with cool ambient fill"],
  ["overcast", "均匀阴天窗光", "even overcast window light"],
  ["controlled-studio", "大柔光箱控制光线", "controlled studio light through a large diffusion frame"],
];

const hulalaCameras = [
  ["24mm", "24mm 广角空间视角", "24mm wide environmental perspective, camera kept level"],
  ["35mm", "35mm 自然空间视角", "35mm natural room perspective, camera kept level"],
  ["50mm", "50mm 四分之三产品视角", "50mm three-quarter product perspective with balanced proportions"],
  ["85mm", "85mm 材质细节视角", "85mm detail perspective for material and construction close-ups"],
];

const hulalaPlatforms = [
  ["amazon", "Amazon 主图", "Amazon e-commerce image"],
  ["wayfair", "Wayfair 场景图", "Wayfair lifestyle image"],
  ["website", "独立站 Banner", "direct-to-consumer website banner"],
  ["social", "社媒内容", "social media content image"],
];

const hulalaAspects = [
  ["square", "1:1 方图", "square 1:1 composition"],
  ["portrait", "4:5 竖图", "portrait 4:5 composition"],
  ["landscape", "16:9 横图", "landscape 16:9 composition"],
  ["story", "9:16 竖屏", "vertical 9:16 composition"],
];

const hulalaProductRules = {
  sofa: "preserve the exact sofa proportions, cushion seams, armrest shape, backrest height, leg position, and upholstery texture",
  "modular-sofa": "preserve the exact modular unit arrangement, connection gaps, cushion seams, armrest shape, backrest height, and upholstery texture",
  "sectional-sofa": "preserve the exact sectional layout, chaise orientation, cushion seams, armrest shape, backrest height, and upholstery texture",
  "accent-chair": "preserve the exact lounge chair silhouette, backrest curve, seat thickness, arm structure, leg position, and upholstery texture",
  ottoman: "preserve the exact ottoman shape, cushion thickness, piping, upholstery texture, and floor contact",
  "coffee-table": "preserve the exact tabletop shape, thickness, edge profile, support structure, base, and floor contact",
  "tv-console": "preserve the exact console proportions, cabinet doors, drawer gaps, cable openings, hardware, and leg position",
  "sofa-bed": "preserve the exact sofa bed proportions, backrest, seat cushions, fold-out mechanism, seams, armrests, and leg position",
  "dining-table": "preserve the exact tabletop thickness, edge profile, leg geometry, joints, and surface grain",
  "dining-chair": "preserve the exact chair back, seat thickness, leg structure, upholstery seams, and contact points",
  "bar-stool": "preserve the exact bar stool height, seat shape, footrest, leg structure, upholstery seams, and contact points",
  bed: "preserve the exact bed frame height, headboard geometry, mattress thickness, upholstery seams, and leg structure",
  nightstand: "preserve the exact nightstand proportions, drawer gaps, hardware, top thickness, leg position, and floor contact",
  dresser: "preserve the exact dresser proportions, drawer layout, gaps, hardware, edge profile, and leg position",
  "bedroom-bench": "preserve the exact bench length, cushion thickness, upholstery seams, support structure, and floor contact",
  sideboard: "preserve the exact cabinet doors, drawer gaps, hardware, shelf spacing, edge profile, and leg position",
  "office-chair": "preserve the exact ergonomic chair silhouette, armrests, back mesh, seat cushion, base, casters, and adjustment details",
  "ergonomic-chair": "preserve the exact ergonomic chair silhouette, headrest, armrests, back mesh, seat cushion, base, casters, and adjustment details",
  desk: "preserve the exact desktop thickness, height-adjustment structure, legs, cable openings, and frame connections",
  shelf: "preserve the exact shelf thickness, spacing, support structure, edge profile, and wall contact",
  "storage-cabinet": "preserve the exact cabinet proportions, door and drawer layout, gaps, hardware, shelf spacing, edge profile, and feet",
  "accent-table": "preserve the exact tabletop shape, thickness, support structure, base, and floor contact",
  recliner: "preserve the exact recliner silhouette, backrest angle, footrest structure, seams, and upholstery texture",
  "outdoor-sofa": "preserve the exact outdoor sofa proportions, cushion seams, frame, armrest shape, leg position, and outdoor upholstery texture",
  "outdoor-chair": "preserve the exact outdoor chair silhouette, seat and back structure, frame, armrests, legs, and material finish",
  "outdoor-table": "preserve the exact outdoor tabletop thickness, edge profile, leg geometry, joints, and surface finish",
  "floor-lamp": "preserve the exact lamp shade, stem, base, proportions, material finish, and cord details",
  "table-lamp": "preserve the exact lamp shade, stem, base, proportions, material finish, and switch details",
  mirror: "preserve the exact mirror shape, frame profile, thickness, reflective surface, mounting details, and proportions",
  "pet-furniture": "preserve the exact pet furniture proportions, openings, platform levels, material texture, and floor contact",
};

const PROMPT_STORAGE_KEY = "sixiao-prompt-library-v1";
const PROMPT_SETTINGS_KEY = "sixiao-prompt-settings-v1";
const hulalaFacts = "Do not redesign, replace, add, remove, deform, stretch, recolor, or invent any product detail. Preserve real dimensions, structure, color, material, stitching, hardware, seams, joints, and all functional details. Keep the product grounded with realistic scale, perspective, and natural contact shadows.";
const hulalaCompactFacts = "Keep the exact product from the supplied white-background image unchanged: preserve its shape, proportions, color, material, seams, hardware, and functional details. Place it on the floor with realistic scale and contact shadows.";
const hulalaNegative = "No people, no hands, no extra furniture blocking the product, no text, no logo, no watermark, no duplicated objects, no warped geometry, no floating furniture, no impossible perspective, no plastic-looking material, no over-decoration, no harsh clipped highlights.";
const hulalaCompactNegative = "No people, no text, no logo, no watermark, no duplicate objects, no warped or redesigned product, no floating furniture, no impossible perspective.";

let hulalaReferenceFile = null;
let hulalaReferenceUrl = "";

function loadPromptStore() {
  try {
    const stored = JSON.parse(localStorage.getItem(PROMPT_STORAGE_KEY) || "null");
    return { favorites: stored?.favorites || [], history: stored?.history || [] };
  } catch {
    return { favorites: [], history: [] };
  }
}

function savePromptStore(store) {
  localStorage.setItem(PROMPT_STORAGE_KEY, JSON.stringify(store));
}

function loadPromptSettings() {
  try {
    return JSON.parse(localStorage.getItem(PROMPT_SETTINGS_KEY) || "null") || {};
  } catch {
    return {};
  }
}

function savePromptSettings(settings) {
  localStorage.setItem(PROMPT_SETTINGS_KEY, JSON.stringify(settings));
}

function escapePromptHtml(value = "") {
  return String(value).replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]);
}

const trainingData = {
  hulala: {
    intro: "先锁定产品真实性，再用风格、空间和光线建立可复用的 AI 场景。",
    promptOptions: {
      product: hulalaProducts.map(([value, label]) => label),
      scene: hulalaPromptLibrary.map((item) => item.scene),
      mood: hulalaPromptLibrary.map((item) => item.style),
      camera: hulalaCameras.map(([, label]) => label),
      light: hulalaLights.map(([, label]) => label),
    },
    methods: [
      ["浅色木材 / 白色家具", "120cm 以上大柔光箱从前侧 45° 打入，另一侧白板提亮，背景单独补光。", "控制过曝，保留木纹、白色边缘和产品与背景的分层。"],
      ["黑色 / 深色家具", "侧后方大柔光勾勒轮廓，正面低强度填充，两侧用黑旗或负补光。", "黑色要有轮廓、边缘和材质细节，不能拍成一团死黑。"],
      ["金属 / 玻璃 / 高反光", "让光通过大白布形成连续反射，产品旁边用黑卡切边。", "先找反射，再调灯；清理灯具、窗框和摄影师倒影。"],
      ["布艺 / 软包家具", "大面积侧前方柔光，保留光线方向，用低角度填充织物纹理。", "不要磨平织物，AI 场景与真实细节图的纹理要一致。"],
      ["白底图转场景图", "先用白底图锁定产品边缘和比例，再为场景匹配接触面、光向和阴影方向。", "场景光线必须与产品高光、阴影和接触关系一致。"],
    ],
    tasks: ["整理两套品牌各 15 张参考图，标注构图、光线和留白。", "完成 5 类家具的白底布光测试并保留布光图。", "做一套真实产品图 + AI 房间的合成测试，检查比例和阴影。", "建立 AI 场景图交付前的产品真实性检查清单。"],
  },
  zg: {
    intro: "实拍重点是材质、轮廓、反射和阴影，不是把所有地方都照亮。",
    methods: [
      ["深色木材：保留木纹和体积", "侧前方大柔光形成渐变，相机侧少量填充，背景保持更暗，用黑旗压掉多余反射。", "木面不能死黑，也不能高光发白，观察高光是否顺着木纹。"],
      ["金属：设计反射而不是照亮", "使用柔光布、黑卡和窄条光源，先看金属表面的反射形状再移动灯。", "金属质感来自明暗边界，反射过碎会显得廉价。"],
      ["黑色皮革：控制高光宽度", "大面积柔光从上侧方擦过皮面，保留受控高光，用负补光加深边缘和褶皱。", "避免顶光把皮面拍平，高光不要断裂成斑点。"],
      ["玻璃：轮廓优先", "深色背景或黑旗制造边缘线，侧后方光分离透明轮廓，必要时分层拍摄。", "玻璃需要一个可以反射的背景，不是单纯增加灯光。"],
      ["布艺：用侧光表现结构", "大柔光从侧前方形成纹理，控制阴影不过深，用旗板保持画面干净。", "重点看缝线、绒面、编织和软硬关系。"],
    ],
    tasks: ["用深色木质家具练习主光、填充和负补光三档对比。", "用金属或玻璃练习白布和黑卡塑造反射。", "同机位拍一组不同光线的材质测试并记录每次改变。", "练习相机水平、透视校正和家具边缘检查。"],
  },
};

let activeTrainingBrand = "hulala";
const trainingRoot = document.querySelector("#training-content");

function getHulalaSelections() {
  const styleId = document.querySelector("[data-hulala-style]")?.value || hulalaPromptLibrary[0].id;
  const style = hulalaPromptLibrary.find((item) => item.id === styleId) || hulalaPromptLibrary[0];
  const productLabel = document.querySelector("[data-hulala-product]")?.value || hulalaProducts[0][1];
  const lightLabel = document.querySelector("[data-hulala-light]")?.value || hulalaLights[0][1];
  const cameraLabel = document.querySelector("[data-hulala-camera]")?.value || hulalaCameras[1][1];
  const product = hulalaProducts.find(([, label]) => label === productLabel)?.[2] || hulalaProducts[0][2];
  const light = hulalaLights.find(([, label]) => label === lightLabel)?.[2] || hulalaLights[0][2];
  const camera = hulalaCameras.find(([, label]) => label === cameraLabel)?.[2] || hulalaCameras[1][2];
  const facts = document.querySelector("[data-hulala-facts]")?.value || hulalaFacts;
  const variation = document.querySelector("[data-hulala-variation]")?.value || "主图场景版";
  const productKey = hulalaProducts.find(([, label]) => label === productLabel)?.[0] || hulalaProducts[0][0];
  const platformLabel = document.querySelector("[data-hulala-platform]")?.value || hulalaPlatforms[0][1];
  const aspectLabel = document.querySelector("[data-hulala-aspect]")?.value || hulalaAspects[0][1];
  const platform = hulalaPlatforms.find(([, label]) => label === platformLabel)?.[2] || hulalaPlatforms[0][2];
  const aspect = hulalaAspects.find(([, label]) => label === aspectLabel)?.[2] || hulalaAspects[0][2];
  const length = document.querySelector("[data-hulala-length]")?.value || "standard";
  const foregroundMap = {
    "不预留文字区域": "no reserved text area",
    "画面左侧预留文字区域": "reserve clean negative space on the left for copy",
    "画面右侧预留文字区域": "reserve clean negative space on the right for copy",
    "画面上方预留文字区域": "reserve clean negative space at the top for copy",
  };
  const foregroundLabel = document.querySelector("[data-hulala-foreground]")?.value || "不预留文字区域";
  const foreground = foregroundMap[foregroundLabel] || foregroundMap["不预留文字区域"];
  const productRule = hulalaProductRules[productKey] || "preserve every supplied product detail exactly";
  const displayedReferenceName = document.querySelector("[data-hulala-reference-name]")?.textContent || "";
  const referenceName = hulalaReferenceFile?.name || (displayedReferenceName && displayedReferenceName !== "尚未选择白底产品图" ? displayedReferenceName : "") || loadPromptSettings().referenceName || "";
  return { style, product, light, camera, facts, length, variation, productKey, platform, aspect, foreground, productRule, referenceName };
}

function makeHulalaPrompt() {
  const selection = getHulalaSelections();
  const output = document.querySelector("#training-prompt-output");
  if (!output) return;
  const variationRule = {
    "主图场景版": "clear product-first composition, generous negative space for e-commerce copy, product occupies the visual focus",
    "品牌氛围版": "more editorial composition, layered foreground and background, emotionally inviting but product remains fully inspectable",
    "细节材质版": "closer three-quarter framing, emphasize upholstery, grain, edge profile, stitching, joints, and tactile material details",
    "社媒竖图版": "vertical-friendly composition, strong central subject, clean upper and lower breathing room, instantly readable on mobile",
  }[selection.variation];
  const referenceNote = selection.referenceName ? `Reference image filename: ${selection.referenceName}.` : "The white-background product image will be supplied together with this prompt.";
  if (selection.length === "compact") {
    output.textContent = `Create a photorealistic ${selection.platform} image using the supplied white-background product image as the only product reference. Place the exact ${selection.product} in a ${selection.style.scene}. ${selection.style.style}. ${selection.light}; ${selection.style.light}. ${selection.camera}. ${selection.aspect}; ${selection.foreground}. ${variationRule}. ${selection.productRule}. ${hulalaCompactFacts} ${hulalaCompactNegative}`;
  } else {
    output.textContent = `Create a polished furniture campaign image for ${selection.platform}. ${referenceNote} The supplied white-background product image is the only product reference. Generate a lifestyle scene around the exact product shown in that image. Feature a ${selection.product} in a ${selection.style.scene}. Visual style: ${selection.style.style}. Lighting: ${selection.light}; ${selection.style.light}. Camera: ${selection.camera}. Format: ${selection.aspect}; ${selection.foreground}. ${variationRule}. ${selection.productRule}. ${selection.facts} ${hulalaNegative} Photorealistic, accurate product photography, natural scale, believable floor contact, refined color grading, no text, no logo.`;
  }
  const counter = document.querySelector("[data-hulala-prompt-count]");
  if (counter) counter.textContent = `${output.textContent.length} 字符 · ${selection.length === "compact" ? "精简版" : "标准版"}`;
}

function copyTextWithFallback(text, onFinish) {
  const fallback = () => {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch { copied = false; }
    helper.remove();
    onFinish(copied);
  };
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(() => onFinish(true)).catch(fallback);
  } else {
    fallback();
  }
}

function copyTrainingPrompt() {
  const text = document.querySelector("#training-prompt-output")?.textContent || "";
  copyTextWithFallback(text, (copied) => {
    if (copied) saveCurrentPrompt("history");
    window.dispatchEvent(new CustomEvent("training-toast", { detail: copied ? "提示词已复制" : "请手动复制提示词" }));
  });
}

function copyTrainingNegative() {
  copyTextWithFallback(hulalaNegative, (copied) => {
    window.dispatchEvent(new CustomEvent("training-toast", { detail: copied ? "负面提示词已复制" : "请手动复制负面提示词" }));
  });
}

function getCurrentPromptTitle() {
  const style = document.querySelector("[data-hulala-style] option:checked")?.textContent || "未命名风格";
  const product = document.querySelector("[data-hulala-product] option:checked")?.textContent || "未命名产品";
  const variation = document.querySelector("[data-hulala-variation]")?.value || "场景版";
  return style + " · " + product + " · " + variation;
}

function makePromptId() {
  return globalThis.crypto?.randomUUID?.() || "prompt-" + Date.now() + "-" + Math.random().toString(16).slice(2);
}

function renderPromptLibrary() {
  const store = loadPromptStore();
  const target = document.querySelector("#prompt-library");
  if (!target) return;
  const items = [...store.favorites, ...store.history.filter((entry) => !store.favorites.some((favorite) => favorite.id === entry.id))].slice(0, 5);
  target.innerHTML = items.length ? items.map((item) => "<button type=\"button\" class=\"prompt-library-item\" data-prompt-load=\"" + item.id + "\"><strong>" + escapePromptHtml(item.title) + "</strong><small>" + escapePromptHtml(item.type) + "</small></button>").join("") : "<p class=\"prompt-library-empty\">收藏后会显示在这里。</p>";
  target.querySelectorAll("[data-prompt-load]").forEach((button) => button.addEventListener("click", () => {
    const item = [...store.favorites, ...store.history].find((entry) => entry.id === button.dataset.promptLoad);
    if (!item) return;
    const output = document.querySelector("#training-prompt-output");
    if (output) output.textContent = item.prompt;
    window.dispatchEvent(new CustomEvent("training-toast", { detail: "已载入提示词" }));
  }));
}

function saveCurrentPrompt(kind = "favorite") {
  const prompt = document.querySelector("#training-prompt-output")?.textContent || "";
  if (!prompt) return;
  const store = loadPromptStore();
  const item = { id: makePromptId(), title: getCurrentPromptTitle(), type: kind === "favorite" ? "收藏" : "最近使用", prompt, createdAt: new Date().toISOString() };
  if (kind === "favorite") store.favorites = [item, ...store.favorites].slice(0, 20);
  else store.history = [item, ...store.history].slice(0, 10);
  savePromptStore(store);
  renderPromptLibrary();
  window.dispatchEvent(new CustomEvent("training-toast", { detail: kind === "favorite" ? "已收藏提示词" : "已加入最近使用" }));
}

function bindHulalaPrompt() {
  document.querySelectorAll("[data-hulala-prompt]").forEach((field) => {
    field.addEventListener("input", makeHulalaPrompt);
    field.addEventListener("change", () => {
      persistPromptSettings();
      makeHulalaPrompt();
    });
    field.addEventListener("input", persistPromptSettings);
  });
  document.querySelector("#copy-training-prompt")?.addEventListener("click", copyTrainingPrompt);
  document.querySelector("#favorite-training-prompt")?.addEventListener("click", () => saveCurrentPrompt("favorite"));
  document.querySelector("#hulala-reference-file")?.addEventListener("change", handleReferenceFile);
  document.querySelector("#clear-hulala-reference")?.addEventListener("click", clearReferenceFile);
  restorePromptSettings();
  renderPromptLibrary();
  makeHulalaPrompt();
}

function persistPromptSettings() {
  const settings = {
    style: document.querySelector("[data-hulala-style]")?.value || "",
    product: document.querySelector("[data-hulala-product]")?.value || "",
    light: document.querySelector("[data-hulala-light]")?.value || "",
    camera: document.querySelector("[data-hulala-camera]")?.value || "",
    variation: document.querySelector("[data-hulala-variation]")?.value || "",
    length: document.querySelector("[data-hulala-length]")?.value || "standard",
    platform: document.querySelector("[data-hulala-platform]")?.value || "",
    aspect: document.querySelector("[data-hulala-aspect]")?.value || "",
    foreground: document.querySelector("[data-hulala-foreground]")?.value || "",
    facts: document.querySelector("[data-hulala-facts]")?.value || "",
    referenceName: hulalaReferenceFile?.name || loadPromptSettings().referenceName || "",
  };
  savePromptSettings(settings);
}

function restorePromptSettings() {
  const settings = loadPromptSettings();
  const fields = [
    ["[data-hulala-style]", settings.style],
    ["[data-hulala-product]", settings.product],
    ["[data-hulala-light]", settings.light],
    ["[data-hulala-camera]", settings.camera],
    ["[data-hulala-variation]", settings.variation],
    ["[data-hulala-length]", settings.length],
    ["[data-hulala-platform]", settings.platform],
    ["[data-hulala-aspect]", settings.aspect],
    ["[data-hulala-foreground]", settings.foreground],
    ["[data-hulala-facts]", settings.facts],
  ];
  fields.forEach(([selector, value]) => {
    const field = document.querySelector(selector);
    if (!field || !value) return;
    if (field.tagName === "SELECT" && ![...field.options].some((option) => option.value === value)) return;
    field.value = value;
  });
  const referenceName = settings.referenceName || "";
  const name = document.querySelector("[data-hulala-reference-name]");
  const status = document.querySelector("[data-hulala-reference-status]");
  if (name) name.textContent = referenceName || "尚未选择白底产品图";
  if (status) status.textContent = referenceName ? "已记住文件名；换电脑后请重新选择原图" : "仅在本机预览，不会上传";
  const selectedStyle = hulalaPromptLibrary.find((entry) => entry.id === settings.style);
  const note = document.querySelector("[data-hulala-style-note]");
  if (selectedStyle && note) note.textContent = selectedStyle.description;
  if (referenceName) {
    const fileInput = document.querySelector("#hulala-reference-file");
    if (fileInput) fileInput.title = `上次使用：${referenceName}`;
  }
}

function handleReferenceFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  hulalaReferenceFile = file;
  if (hulalaReferenceUrl) URL.revokeObjectURL(hulalaReferenceUrl);
  hulalaReferenceUrl = URL.createObjectURL(file);
  const image = document.querySelector("#hulala-reference-preview");
  const name = document.querySelector("[data-hulala-reference-name]");
  const status = document.querySelector("[data-hulala-reference-status]");
  if (image) {
    image.src = hulalaReferenceUrl;
    image.hidden = false;
  }
  if (name) name.textContent = file.name;
  if (status) status.textContent = "已选择；请将这张白底图与英文提示词一起提交给 AI 工具";
  persistPromptSettings();
  makeHulalaPrompt();
}

function clearReferenceFile() {
  hulalaReferenceFile = null;
  if (hulalaReferenceUrl) URL.revokeObjectURL(hulalaReferenceUrl);
  hulalaReferenceUrl = "";
  const input = document.querySelector("#hulala-reference-file");
  const image = document.querySelector("#hulala-reference-preview");
  const name = document.querySelector("[data-hulala-reference-name]");
  const status = document.querySelector("[data-hulala-reference-status]");
  if (input) input.value = "";
  if (image) {
    image.removeAttribute("src");
    image.hidden = true;
  }
  if (name) name.textContent = "尚未选择白底产品图";
  if (status) status.textContent = "仅在本机预览，不会上传";
  const settings = loadPromptSettings();
  delete settings.referenceName;
  savePromptSettings(settings);
  makeHulalaPrompt();
}

function bindTrainingTasks() {
  const saved = JSON.parse(localStorage.getItem("sixiao-training-tasks") || "{}");
  document.querySelectorAll("[data-training-task]").forEach((button) => {
    const id = button.dataset.trainingTask;
    if (saved[id]) button.classList.add("is-done");
    button.addEventListener("click", () => {
      saved[id] = !saved[id];
      button.classList.toggle("is-done", saved[id]);
      localStorage.setItem("sixiao-training-tasks", JSON.stringify(saved));
    });
  });
}

function renderHulalaPromptPanel() {
  const styleOptions = hulalaPromptLibrary.map((item) => '<option value="' + item.id + '">' + item.label + '</option>').join("");
  const productGroups = [...new Set(hulalaProducts.map(([, , , group]) => group))];
  const productOptions = productGroups.map((group) => '<optgroup label="' + group + '">' + hulalaProducts.filter(([, , , itemGroup]) => itemGroup === group).map(([, label]) => '<option value="' + label + '">' + label + '</option>').join("") + '</optgroup>').join("");
  const lightOptions = hulalaLights.map(([, label]) => '<option value="' + label + '">' + label + '</option>').join("");
  const cameraOptions = hulalaCameras.map(([, label]) => '<option value="' + label + '">' + label + '</option>').join("");
  const platformOptions = hulalaPlatforms.map(([, label]) => '<option value="' + label + '">' + label + '</option>').join("");
  const aspectOptions = hulalaAspects.map(([, label]) => '<option value="' + label + '">' + label + '</option>').join("");
  return '<article class="training-card training-card--prompt">' +
    '<div class="training-card-head"><div><h3>Hulala AI 提示词库</h3><p class="training-card-subtitle">按风格、产品、光线组合，一键生成多个可复用版本。</p></div><span>可复制 / 可改写</span></div>' +
    '<div class="product-reference"><div class="product-reference-preview"><img id="hulala-reference-preview" alt="白底产品图预览" hidden /></div><div class="product-reference-copy"><strong>产品参考图</strong><p>先选择产品白底图，提示词会按这张图生成场景，不重新设计产品。</p><span class="reference-status" data-hulala-reference-status>仅在本机预览，不会上传</span><span class="reference-name" data-hulala-reference-name>尚未选择白底产品图</span><div class="reference-actions"><label class="outline-button reference-file-button" for="hulala-reference-file">选择白底图</label><input id="hulala-reference-file" type="file" accept="image/jpeg,image/png,image/webp" hidden /><button class="text-button" id="clear-hulala-reference" type="button">清除</button></div></div></div>' +
    '<div class="prompt-library-grid">' +
    '<label>场景风格<select data-hulala-prompt data-hulala-style>' + styleOptions + '</select></label>' +
    '<label>产品类型<select data-hulala-prompt data-hulala-product>' + productOptions + '</select></label>' +
    '<label>光线环境<select data-hulala-prompt data-hulala-light>' + lightOptions + '</select></label>' +
    '<label>镜头语言<select data-hulala-prompt data-hulala-camera>' + cameraOptions + '</select></label>' +
    '<label>提示词版本<select data-hulala-prompt data-hulala-variation><option>主图场景版</option><option>品牌氛围版</option><option>细节材质版</option><option>社媒竖图版</option></select></label>' +
    '<label>提示词长度<select data-hulala-prompt data-hulala-length><option value="standard">标准版 · 信息完整</option><option value="compact">精简版 · 适合直接粘贴</option></select></label>' +
    '<label>使用平台<select data-hulala-prompt data-hulala-platform>' + platformOptions + '</select></label>' +
    '<label>画幅比例<select data-hulala-prompt data-hulala-aspect>' + aspectOptions + '</select></label>' +
    '<label>文字区域<select data-hulala-prompt data-hulala-foreground><option value="不预留文字区域">不预留文字区域</option><option value="画面左侧预留文字区域">左侧预留文字区域</option><option value="画面右侧预留文字区域">右侧预留文字区域</option><option value="画面上方预留文字区域">上方预留文字区域</option></select></label>' +
    '</div><div class="prompt-style-note" data-hulala-style-note>' + hulalaPromptLibrary[0].description + '</div>' +
    '<label class="prompt-constraint-label">产品真实性约束（英文，可修改）<textarea data-hulala-prompt data-hulala-facts rows="3">' + hulalaFacts + '</textarea></label>' +
    '<div class="prompt-output-meta"><span>生成结果</span><span data-hulala-prompt-count></span></div><div class="training-prompt-output" id="training-prompt-output"></div>' +
    '<div class="prompt-actions"><button class="solid-button" id="copy-training-prompt" type="button">复制当前提示词</button><button class="outline-button" id="favorite-training-prompt" type="button">收藏</button><button class="outline-button" id="copy-training-negative" type="button">复制负面提示词</button></div>' +
    '<div class="prompt-library-bar"><span>我的提示词</span><div id="prompt-library"><p class="prompt-library-empty">收藏或复制后会显示在这里。</p></div></div></article>';
}

function renderTraining(brand) {
  const item = trainingData[brand];
  const isHulala = brand === "hulala";
  const methodTitle = isHulala ? "不同产品的白底布光" : "实拍打光与控光";
  const methodHint = isHulala ? "先保证颜色与轮廓，再追求画面干净。" : "用反射、负补光和阴影塑造材质。";
  const promptPanel = isHulala ? renderHulalaPromptPanel() : "";
  trainingRoot.innerHTML = `<div class="training-intro"><p>${item.intro}</p><span>${isHulala ? "8 套风格 / 30 类产品 / 6 种光线" : "材质 / 轮廓 / 秩序"}</span></div><div class="training-grid">${promptPanel}<article class="training-card"><div class="training-card-head"><div><h3>${methodTitle}</h3><p class="training-card-subtitle">${methodHint}</p></div></div><div class="training-method-list">${item.methods.map(([title, setup, watch]) => `<details><summary>${title}<b>+</b></summary><p><strong>方法：</strong>${setup}<br /><strong>检查：</strong>${watch}</p></details>`).join("")}</div></article><article class="training-card training-card--tasks"><div class="training-card-head"><div><h3>训练任务</h3><p class="training-card-subtitle">完成后在工作记录里留下结果。</p></div></div><div class="training-task-list">${item.tasks.map((task, index) => `<button type="button" data-training-task="${brand}-${index}"><i></i><span>${task}</span></button>`).join("")}</div></article></div><div class="training-roadmap"><span>30 DAYS</span><strong>看懂标准</strong><span>60 DAYS</span><strong>稳定交付</strong><span>90 DAYS</span><strong>形成价值</strong></div>`;
  if (isHulala) bindHulalaPrompt();
  document.querySelector("#copy-training-negative")?.addEventListener("click", copyTrainingNegative);
  bindTrainingTasks();
  document.querySelector("[data-hulala-style]")?.addEventListener("change", () => {
    const selected = hulalaPromptLibrary.find((entry) => entry.id === document.querySelector("[data-hulala-style]").value);
    const note = document.querySelector("[data-hulala-style-note]");
    if (selected && note) note.textContent = selected.description;
  });
}

window.addEventListener("prompt-settings-restored", () => {
  if (activeTrainingBrand === "hulala") renderTraining(activeTrainingBrand);
});

document.querySelectorAll("[data-training-brand]").forEach((button) => button.addEventListener("click", () => {
  activeTrainingBrand = button.dataset.trainingBrand;
  document.querySelectorAll("[data-training-brand]").forEach((item) => item.classList.toggle("is-active", item === button));
  renderTraining(activeTrainingBrand);
}));

renderTraining(activeTrainingBrand);
