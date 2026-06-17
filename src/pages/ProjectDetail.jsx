import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import { projects } from "../data/portfolio";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return <Navigate to="/work" replace />;
  }

  return (
    <main className="pt-24">
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <Link to="/work" className="inline-flex items-center gap-2 text-sm font-semibold text-ink/65 hover:text-ink">
          <ArrowLeft size={17} />
          返回作品集
        </Link>

        <div className="mt-10 grid gap-10 lg:grid-cols-[.92fr_1.08fr] lg:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-ink/45">
              {project.type} / {project.year}
            </p>
            <h1 className="mt-4 font-display text-6xl font-semibold leading-none text-ink sm:text-8xl">
              {project.title}
            </h1>
          </div>
          <p className="max-w-3xl text-xl leading-9 text-ink/72">{project.summary}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden border border-ink/10 bg-shell">
          <img src={project.cover} alt={`${project.title} 项目展示图`} className="h-full w-full object-cover" />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-20 sm:px-6 lg:grid-cols-[.7fr_1.3fr] lg:px-8">
        <aside className="space-y-6">
          <ScrollReveal>
            <div className="border border-ink/10 bg-white/45 p-6">
              <p className="text-sm uppercase tracking-[0.22em] text-ink/45">Role</p>
              <p className="mt-3 text-lg font-semibold text-ink">{project.role}</p>
            </div>
          </ScrollReveal>
          <ScrollReveal>
            <div className="border border-ink/10 bg-white/45 p-6">
              <p className="text-sm uppercase tracking-[0.22em] text-ink/45">Tags</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="bg-ink px-3 py-1 text-xs uppercase tracking-[0.15em] text-paper">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </aside>

        <div className="space-y-12">
          <ScrollReveal>
            <CaseSection title="项目背景">
              <p>{project.brief}</p>
            </CaseSection>
          </ScrollReveal>

          <ScrollReveal>
            <CaseSection title="设计过程">
              <ol className="space-y-4">
                {project.process.map((item, index) => (
                  <li key={item} className="grid gap-4 border-t border-ink/10 pt-4 sm:grid-cols-[3rem_1fr]">
                    <span className="font-display text-3xl font-semibold text-ink/30">{String(index + 1).padStart(2, "0")}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </CaseSection>
          </ScrollReveal>

          <ScrollReveal>
            <CaseSection title="关键界面">
              <div className="grid gap-4 md:grid-cols-3">
                {["Flow", "Screen", "System"].map((label, index) => (
                  <div key={label} className="min-h-52 border border-ink/10 bg-white/50 p-4">
                    <div
                      className="h-24"
                      style={{ backgroundColor: index === 0 ? project.accent : index === 1 ? "#151515" : "#eee4d5" }}
                    />
                    <p className="mt-4 text-sm uppercase tracking-[0.18em] text-ink/45">{label}</p>
                    <p className="mt-2 text-base font-semibold text-ink">替换为真实界面截图</p>
                  </div>
                ))}
              </div>
            </CaseSection>
          </ScrollReveal>

          <ScrollReveal>
            <CaseSection title="成果占位">
              <p>{project.outcome}</p>
              <a href="#" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-signal">
                预留外部作品链接
                <ArrowUpRight size={17} />
              </a>
            </CaseSection>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}

function CaseSection({ title, children }) {
  return (
    <section>
      <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">{title}</h2>
      <div className="mt-5 text-lg leading-9 text-ink/72">{children}</div>
    </section>
  );
}
