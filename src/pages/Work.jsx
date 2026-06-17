import ProjectCard from "../components/ProjectCard";
import ScrollReveal from "../components/ScrollReveal";
import { projects } from "../data/portfolio";

export default function Work() {
  return (
    <main className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
      <section className="mb-12 grid gap-8 border-b border-ink/10 pb-12 lg:grid-cols-[.85fr_1.15fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-ink/45">Work Archive</p>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-none text-ink sm:text-7xl">作品集</h1>
        </div>
        <p className="max-w-3xl text-xl leading-9 text-ink/70">
          这里先用占位案例覆盖 UI、品牌、数据看板、移动端和作品展示网站。后续替换真实项目时，只需要更新封面、文案和案例过程即可。
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ScrollReveal key={project.slug} className={index === 0 ? "md:col-span-2" : ""}>
            <ProjectCard project={project} featured={index === 0} />
          </ScrollReveal>
        ))}
      </div>
    </main>
  );
}
