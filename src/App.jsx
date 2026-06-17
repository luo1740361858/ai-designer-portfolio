import {
  ArrowDownToLine,
  ArrowUpRight,
  BadgeCheck,
  Bot,
  BrainCircuit,
  Contact,
  Layers3,
  Mail,
  MonitorUp,
  Palette,
  Sparkles,
  Wand2,
} from "lucide-react";
import "./styles.css";

const profile = {
  name: "罗跃进",
  title: "视觉设计师 / AI 设计师 / 品牌设计师",
  resume: "/罗跃进-电商美工(2).pdf",
  email: "your-email@example.com",
  phone: "请替换手机号",
  location: "China / Remote",
  intro:
    "从电商视觉与品牌美工出发，延展到 AI 辅助创意、商业海报、产品视觉和品牌页面设计。擅长把品牌调性、销售目标和视觉表现整合成可上线、可复用、可持续迭代的设计资产。",
};

const nav = ["首页", "经历", "项目", "优势", "联系"];

const stats = [
  { value: "30+", label: "商业视觉项目" },
  { value: "8+", label: "品牌/电商类目经验" },
  { value: "AI", label: "生成式设计工作流" },
];

const projects = [
  {
    title: "AI 电商主视觉系统",
    category: "AI Visual / E-commerce",
    cover: "/ai-projects/ai-commerce.svg",
    desc: "围绕产品卖点生成视觉概念，完成首页 KV、详情首屏、社媒海报和活动延展。",
  },
  {
    title: "品牌视觉升级",
    category: "Brand Design",
    cover: "/ai-projects/brand-upgrade.svg",
    desc: "从字体、色彩、图形语言到页面版式建立统一识别，让品牌表达更高级克制。",
  },
  {
    title: "智能硬件海报实验",
    category: "Poster / AI Retouch",
    cover: "/ai-projects/smart-poster.svg",
    desc: "用科技感光影、产品场景合成和 AI 辅助修图，提高商业海报的质感与转化力。",
  },
  {
    title: "电商详情页视觉",
    category: "Detail Page",
    cover: "/ai-projects/detail-page.svg",
    desc: "拆解卖点、组织信息层级，设计适合投放与转化的产品详情页视觉结构。",
  },
];

const strengths = [
  {
    icon: Palette,
    title: "商业视觉表达",
    text: "能把产品卖点转化成清晰、有吸引力的画面语言，兼顾审美和销售目标。",
  },
  {
    icon: Bot,
    title: "AI 创意工作流",
    text: "使用 AI 辅助概念生成、场景探索、素材延展和视觉提效，让设计产出更快更丰富。",
  },
  {
    icon: Layers3,
    title: "品牌系统意识",
    text: "关注字体、颜色、图形、版式和物料延展的一致性，避免作品只停留在单张图。",
  },
  {
    icon: MonitorUp,
    title: "电商落地经验",
    text: "理解首页、详情页、活动页、主图和平台规范，能将视觉方案推进到实际上线。",
  },
];

export default function App() {
  return (
    <main className="min-h-screen bg-[#05070a] text-zinc-100">
      <Hero />
      <Experience />
      <Projects />
      <Strengths />
      <ContactSection />
    </main>
  );
}

function Hero() {
  return (
    <section id="首页" className="hero-section relative flex min-h-screen overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-52"
        autoPlay
        loop
        muted
        playsInline
        poster="/ai-projects/ai-commerce.svg"
      >
        <source src="/hero-ai-loop.webm" type="video/webm" />
        <source src="/hero-ai-loop.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(58,134,255,.28),transparent_34%),linear-gradient(90deg,rgba(5,7,10,.92),rgba(5,7,10,.52)_48%,rgba(5,7,10,.9))]" />
      <div className="absolute inset-0 tech-grid opacity-45" />

      <nav className="absolute left-1/2 top-0 z-20 flex w-full max-w-[1700px] -translate-x-1/2 items-center justify-between px-6 py-7 lg:px-10">
        <a href="#首页" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center border border-white/15 bg-white/8 text-sm font-semibold backdrop-blur">
            LYJ
          </span>
          <span className="hidden text-xs uppercase tracking-[0.34em] text-zinc-300 sm:block">AI Visual Portfolio</span>
        </a>
        <div className="hidden items-center gap-7 rounded-full border border-white/10 bg-black/24 px-6 py-3 text-sm text-zinc-300 backdrop-blur-xl lg:flex">
          {nav.map((item) => (
            <a key={item} href={`#${item}`} className="transition hover:text-white">
              {item}
            </a>
          ))}
        </div>
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 border border-cyan-300/35 bg-cyan-300/10 px-4 py-3 text-sm font-medium text-cyan-100 backdrop-blur transition hover:bg-cyan-300/18"
        >
          联系我
          <ArrowUpRight size={17} />
        </a>
      </nav>

      <div className="relative z-10 mx-auto flex w-full max-w-[1700px] items-end px-6 pb-14 pt-32 lg:px-10 lg:pb-20">
        <div className="grid w-full gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 border border-white/12 bg-white/8 px-4 py-2 text-xs uppercase tracking-[0.26em] text-cyan-100 backdrop-blur">
              <Sparkles size={15} />
              Visual Design / AI Design / Brand
            </p>
            <h1 className="max-w-6xl text-[clamp(4.2rem,9.2vw,12.5rem)] font-semibold leading-[0.86] tracking-[-0.06em] text-white">
              AI Driven
              <span className="block text-zinc-500">Visual Design</span>
            </h1>
          </div>

          <div className="max-w-2xl justify-self-start lg:justify-self-end">
            <p className="text-lg leading-8 text-zinc-300 lg:text-xl">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#项目" className="inline-flex items-center gap-2 bg-white px-5 py-3 text-sm font-semibold text-black">
                查看精选项目
                <ArrowUpRight size={17} />
              </a>
              <a
                href={profile.resume}
                className="inline-flex items-center gap-2 border border-white/15 bg-white/8 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/14"
              >
                下载简历
                <ArrowDownToLine size={17} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="经历" className="section-wrap border-t border-white/10 bg-[#070a0f]">
      <div className="mx-auto grid max-w-[1700px] gap-10 px-6 py-24 lg:grid-cols-[.72fr_1.28fr] lg:px-10">
        <div className="relative min-h-[560px] overflow-hidden border border-white/10 bg-zinc-950">
          <div className="absolute inset-0 portrait-mesh" />
          <div className="absolute inset-x-8 bottom-8 border border-white/12 bg-black/45 p-6 backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.32em] text-cyan-200">Designer Profile</p>
            <h2 className="mt-4 text-5xl font-semibold tracking-[-0.04em] text-white">{profile.name}</h2>
            <p className="mt-3 text-zinc-400">{profile.title}</p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-12">
          <div>
            <SectionLabel icon={BrainCircuit} text="Experience" />
            <h2 className="mt-6 max-w-5xl text-5xl font-semibold leading-[1.02] tracking-[-0.05em] text-white lg:text-7xl">
              有电商落地经验，也有面向未来的 AI 视觉表达。
            </h2>
            <p className="mt-8 max-w-4xl text-xl leading-9 text-zinc-400">
              以电商视觉设计为起点，持续扩展到品牌识别、产品主视觉、活动页面与 AI 辅助创意流程。擅长在商业目标、视觉质感和执行效率之间建立清晰关系，让作品既能被快速理解，也能服务真实转化。
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {stats.map((item) => (
              <div key={item.label} className="border border-white/10 bg-white/[0.045] p-6">
                <p className="text-5xl font-semibold tracking-[-0.05em] text-white">{item.value}</p>
                <p className="mt-4 text-sm uppercase tracking-[0.18em] text-zinc-500">{item.label}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <InfoLine icon={Mail} label="Email" value={profile.email} />
            <InfoLine icon={Contact} label="Phone" value={profile.phone} />
            <InfoLine icon={BadgeCheck} label="Location" value={profile.location} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="项目" className="section-wrap bg-[#05070a]">
      <div className="mx-auto max-w-[1700px] px-6 py-24 lg:px-10">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel icon={Wand2} text="Selected Projects" />
            <h2 className="mt-6 text-5xl font-semibold leading-none tracking-[-0.05em] text-white lg:text-7xl">
              精选项目
            </h2>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-zinc-400">
            作品方向覆盖电商主视觉、品牌升级、AI 海报实验和详情页设计。每个项目卡片都预留了后续替换真实截图与案例说明的位置。
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="group overflow-hidden border border-white/10 bg-white/[0.035]">
              <div className="aspect-[16/9] overflow-hidden bg-zinc-900">
                <img
                  src={project.cover}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-6 p-7 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/70">{project.category}</p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white">{project.title}</h3>
                  <p className="mt-4 max-w-2xl leading-7 text-zinc-400">{project.desc}</p>
                </div>
                <button className="grid h-12 w-12 shrink-0 place-items-center border border-white/12 text-zinc-300 transition group-hover:border-cyan-200/50 group-hover:text-cyan-100">
                  <ArrowUpRight size={20} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Strengths() {
  return (
    <section id="优势" className="section-wrap border-y border-white/10 bg-[#080b12]">
      <div className="mx-auto max-w-[1700px] px-6 py-24 lg:px-10">
        <SectionLabel icon={Layers3} text="Capabilities" />
        <div className="mt-6 grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <h2 className="text-5xl font-semibold leading-none tracking-[-0.05em] text-white lg:text-7xl">
            个人优势
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {strengths.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="border border-white/10 bg-white/[0.045] p-7 transition hover:border-cyan-200/35 hover:bg-white/[0.065]">
                  <Icon className="text-cyan-200" size={30} />
                  <h3 className="mt-8 text-2xl font-semibold tracking-[-0.03em] text-white">{item.title}</h3>
                  <p className="mt-4 leading-7 text-zinc-400">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="联系" className="relative flex min-h-screen items-center overflow-hidden bg-black">
      <div className="absolute inset-0 contact-glow" />
      <div className="absolute inset-0 tech-grid opacity-30" />
      <div className="relative mx-auto grid w-full max-w-[1700px] gap-10 px-6 py-24 lg:grid-cols-[1.15fr_.85fr] lg:px-10">
        <div>
          <p className="text-sm uppercase tracking-[0.34em] text-cyan-200">Contact</p>
          <h2 className="mt-8 max-w-6xl text-[clamp(4rem,8vw,10rem)] font-semibold leading-[0.88] tracking-[-0.07em] text-white">
            Let design
            <span className="block text-zinc-600">be executable.</span>
          </h2>
        </div>
        <div className="self-end border border-white/10 bg-white/[0.055] p-8 backdrop-blur-xl">
          <p className="text-xl leading-8 text-zinc-300">
            如果你正在寻找视觉设计、品牌设计、电商美工或 AI 创意方向的人选，可以通过邮件联系我。真实联系方式可在这里替换。
          </p>
          <div className="mt-8 space-y-4">
            <a href={`mailto:${profile.email}`} className="flex items-center justify-between border border-white/10 p-5 text-white transition hover:border-cyan-200/40">
              {profile.email}
              <ArrowUpRight size={19} />
            </a>
            <a href={profile.resume} className="flex items-center justify-between border border-white/10 p-5 text-white transition hover:border-cyan-200/40">
              下载简历 PDF
              <ArrowDownToLine size={19} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionLabel({ icon: Icon, text }) {
  return (
    <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-cyan-200/75">
      <Icon size={16} />
      {text}
    </p>
  );
}

function InfoLine({ icon: Icon, label, value }) {
  return (
    <div className="border border-white/10 bg-white/[0.035] p-5">
      <Icon size={20} className="text-cyan-200" />
      <p className="mt-5 text-xs uppercase tracking-[0.22em] text-zinc-500">{label}</p>
      <p className="mt-2 text-sm text-zinc-200">{value}</p>
    </div>
  );
}
