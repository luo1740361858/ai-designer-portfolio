import { Download, Mail } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import { profile, skills, timeline } from "../data/portfolio";

export default function About() {
  return (
    <main className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8">
      <section className="grid gap-10 border-b border-ink/10 pb-14 lg:grid-cols-[.95fr_1.05fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-ink/45">About</p>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-none text-ink sm:text-7xl">关于我</h1>
        </div>
        <div>
          <p className="text-2xl leading-10 text-ink/76">
            我是一名视觉/UI 设计师，擅长把模糊需求整理成可执行的界面方案，并用视觉系统、组件规范和动效细节提升产品表达。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 bg-ink px-5 py-3 text-sm font-semibold text-paper"
            >
              联系我
              <Mail size={18} />
            </a>
            <a
              href={profile.resumeUrl}
              className="inline-flex items-center gap-2 border border-ink/15 bg-white/55 px-5 py-3 text-sm font-semibold text-ink"
            >
              下载简历
              <Download size={18} />
            </a>
          </div>
        </div>
      </section>

      <section className="grid gap-8 py-16 lg:grid-cols-[.8fr_1.2fr]">
        <ScrollReveal>
          <h2 className="font-display text-4xl font-semibold text-ink">能力标签</h2>
        </ScrollReveal>
        <ScrollReveal>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span key={skill} className="border border-ink/10 bg-white/55 px-4 py-3 text-sm font-semibold text-ink/72">
                {skill}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="grid gap-8 border-t border-ink/10 pt-16 lg:grid-cols-[.8fr_1.2fr]">
        <ScrollReveal>
          <h2 className="font-display text-4xl font-semibold text-ink">经历时间线</h2>
        </ScrollReveal>
        <div className="space-y-5">
          {timeline.map((item) => (
            <ScrollReveal key={item.title}>
              <article className="grid gap-5 border border-ink/10 bg-white/45 p-6 sm:grid-cols-[6rem_1fr]">
                <p className="font-display text-3xl font-semibold text-signal">{item.year}</p>
                <div>
                  <h3 className="text-xl font-semibold text-ink">{item.title}</h3>
                  <p className="mt-3 leading-7 text-ink/65">{item.detail}</p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </main>
  );
}
