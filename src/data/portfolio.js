export const profile = {
  name: "林予白",
  title: "视觉/UI 设计师",
  location: "Shanghai / Remote",
  email: "hello@linyubai.design",
  tagline: "用清晰的信息结构、克制的视觉系统和恰到好处的动效，把产品体验做得更容易被理解。",
  resumeUrl: "/resume-placeholder.pdf",
  socials: [
    { label: "Behance", href: "https://www.behance.net/" },
    { label: "Dribbble", href: "https://dribbble.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ],
};

export const skills = [
  "UI Design",
  "Visual System",
  "Interaction",
  "Prototype",
  "Design QA",
  "Motion",
  "Figma",
  "After Effects",
  "Framer",
];

export const highlights = [
  { value: "6+", label: "完整项目案例" },
  { value: "3", label: "核心设计方向" },
  { value: "24h", label: "可替换真实作品" },
];

export const projects = [
  {
    slug: "aurora-bank",
    title: "Aurora Bank",
    type: "金融 App UI",
    year: "2026",
    summary: "为年轻用户重构移动银行首页、资产总览和消费洞察，让复杂数据更轻、更可信。",
    cover: "/covers/aurora-bank.svg",
    accent: "#e7502f",
    role: "UI 设计 / 视觉系统 / 高保真原型",
    tags: ["Mobile UI", "Finance", "Design System"],
    brief:
      "项目聚焦金融产品的信息密度与信任感，减少用户理解资产状态时的跳转成本，并通过模块化卡片承载账户、账单、预算和权益信息。",
    process: [
      "梳理首页任务路径，确定资产查看、消费回顾、风险提醒三类高频场景。",
      "建立 8pt 间距、数据色彩、卡片层级和图表状态规范。",
      "输出移动端关键页面、交互动效说明和可复用组件库。",
    ],
    outcome: "占位成果：关键任务路径减少 30%，首页信息扫描更清晰，视觉系统可扩展到后续理财模块。",
  },
  {
    slug: "moss-studio",
    title: "Moss Studio",
    type: "品牌视觉 / 官网",
    year: "2025",
    summary: "为可持续生活方式品牌设计视觉识别、活动页和内容发布模板。",
    cover: "/covers/moss-studio.svg",
    accent: "#8bb7a2",
    role: "品牌视觉 / Web UI / 版式系统",
    tags: ["Branding", "Web", "Editorial"],
    brief:
      "以自然材质和编辑式排版为核心，形成适合品牌官网、社媒封面、活动招募页复用的轻量视觉体系。",
    process: [
      "定义品牌关键词、色彩比例和摄影方向。",
      "设计官网首页、活动专题页、文章详情页与社媒模板。",
      "建立标题、图文比例、按钮与图像裁切规范。",
    ],
    outcome: "占位成果：内容发布效率提升，品牌在不同渠道保持一致但不过度模板化。",
  },
  {
    slug: "orbit-dashboard",
    title: "Orbit Dashboard",
    type: "SaaS 数据看板",
    year: "2025",
    summary: "为运营团队设计高信息密度的数据分析界面，强调扫描效率和异常识别。",
    cover: "/covers/orbit-dashboard.svg",
    accent: "#2f5f9f",
    role: "B 端 UI / 信息架构 / Design QA",
    tags: ["Dashboard", "SaaS", "Data Viz"],
    brief:
      "在不牺牲信息完整度的前提下，优化指标分组、筛选方式和状态表达，让团队可以快速定位业务波动。",
    process: [
      "重组指标层级，区分核心指标、诊断指标和辅助维度。",
      "制定图表、表格、筛选器、空状态和告警状态规则。",
      "和前端协作校对响应式断点与组件边界状态。",
    ],
    outcome: "占位成果：减少跨页面查找，异常数据的发现和定位更直接。",
  },
  {
    slug: "salt-travel",
    title: "Salt Travel",
    type: "旅行服务 App",
    year: "2024",
    summary: "围绕灵感收集、路线规划和预订决策，设计更具情绪价值的移动体验。",
    cover: "/covers/salt-travel.svg",
    accent: "#b8684f",
    role: "App UI / 交互原型 / 视觉探索",
    tags: ["Travel", "Mobile", "Motion"],
    brief:
      "旅行产品需要兼顾探索感和决策效率，本案例通过沉浸式图像、清晰筛选和保存机制连接灵感与行动。",
    process: [
      "拆分旅行前的灵感、对比、收藏、预订四个阶段。",
      "设计目的地卡片、路线日程、价格对比和收藏夹体验。",
      "补充转场、收藏反馈和图片浏览动效说明。",
    ],
    outcome: "占位成果：让浏览体验更有吸引力，同时保持预订路径足够明确。",
  },
  {
    slug: "nora-care",
    title: "Nora Care",
    type: "健康管理界面",
    year: "2024",
    summary: "设计一套温和但可信的健康记录体验，覆盖数据录入、趋势查看和提醒。",
    cover: "/covers/nora-care.svg",
    accent: "#d3a148",
    role: "UI 设计 / 组件规范 / 可访问性",
    tags: ["Healthcare", "A11y", "Mobile"],
    brief:
      "健康数据需要稳定、清楚和低压力的表达方式。设计重点放在阅读层级、输入容错和异常提醒的语气控制。",
    process: [
      "梳理记录、提醒、趋势解读三个核心场景。",
      "设计适合长周期数据的趋势图和状态标签。",
      "检查颜色对比、字号层级和触控尺寸。",
    ],
    outcome: "占位成果：降低记录负担，让用户更容易理解长期变化。",
  },
  {
    slug: "pixel-gallery",
    title: "Pixel Gallery",
    type: "作品展示网站",
    year: "2023",
    summary: "为独立插画师设计线上展览页面，强化作品浏览节奏和购买转化。",
    cover: "/covers/pixel-gallery.svg",
    accent: "#7c5a9f",
    role: "Web UI / 视觉叙事 / 响应式设计",
    tags: ["Portfolio", "E-commerce", "Web"],
    brief:
      "通过横向策展感、作品局部放大和清晰的购买路径，让个人创作者的网站兼具展示与商业转化。",
    process: [
      "定义首页策展节奏和系列作品分组方式。",
      "设计作品详情、购买浮层、艺术家介绍和移动端瀑布流。",
      "预留上新、限量编号和售罄状态。",
    ],
    outcome: "占位成果：提升作品浏览完整度，也为后续电商功能留出清晰接口。",
  },
];

export const timeline = [
  {
    year: "2026",
    title: "自由接案 / 作品集升级",
    detail: "聚焦 UI 视觉系统、品牌网页和移动端体验设计，持续完善可复用设计流程。",
  },
  {
    year: "2025",
    title: "产品视觉设计师",
    detail: "参与多端产品界面、设计系统维护、运营活动视觉和上线前设计验收。",
  },
  {
    year: "2024",
    title: "UI 设计实习",
    detail: "支持 App 改版、组件整理、竞品分析和高保真原型输出。",
  },
];
