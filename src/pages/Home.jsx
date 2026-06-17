import { ArrowRight, Download, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import ScrollReveal from "../components/ScrollReveal";
import { highlights, profile, projects, skills } from "../data/portfolio";

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <>
      <section className="relative min-h-[92vh] overflow-hidden border-b border-ink/10 pt-24">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-70" />
        <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 animate-drift border border-ink/10 bg-mint/35" />
        <div className="pointer-events-none absolute bottom-12 left-8 hidden h-28 w-52 animate-drift bg-signal/90 mix-blend-multiply md:block" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.08fr_.92fr] lg:px-8 lg:pt-20">
          <div className="flex flex-col justify-between">
            <div>
              <p className="animate-rise-in text-sm font-semibold uppercase tracking-[0.28em] text-ink/52">
                Visual UI Designer / Portfolio
              </p>
              <h1 className="mt-8 animate-rise-in font-display text-[clamp(3.6rem,11vw,9.5rem)] font-semibold leading-[0.88] text-ink [animation-delay:90ms]">
                {profile.name}
              </h1>
              <div className="mt-8 flex max-w-3xl flex-wrap items-center gap-3 animate-rise-in [animation-delay:180ms]">
                <span className="bg-ink px-4 py-2 text-sm font-semibold text-paper">{profile.title}</span>
                <span className="border border-ink/15 bg-white/45 px-4 py-2 text-sm text-ink/70">{profile.location}</span>
                <span className="inline-flex items-center gap-2 border border-ink/15 bg-white/45 px-4 py-2 text-sm text-ink/70">
                  <Sparkles size={15} />
                  Motion-ready
                </span>
              </div>
              <p className="mt-8 max-w-2xl animate-rise-in text-xl leading-9 text-ink/72 [animation-delay:260ms]">
                {profile.tagline}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3 animate-rise-in [animation-delay:340ms]">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 bg-ink px-5 py-3 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5"
              >
                查看精选作品
                <ArrowRight size={18} />
              </Link>
              <a
                href={profile.resumeUrl}
                className="inline-flex items-center gap-2 border border-ink/15 bg-white/60 px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-white"
              >
                下载简历
                <Download size={18} />
              </a>
            </div>
          </div>

          <div className="relative animate-fade-in [animation-delay:260ms]">
            <div className="hero-panel min-h-[520px] overflow-hidden border border-ink/10 bg-ink p-5 text-paper shadow-lift">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-paper/50">
                <span>Selected Interface</span>
                <span>2026</span>
              </div>
              <div className="mt-10 grid gap-4">
                <div className="h-36 bg-paper p-4 text-ink">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-ink/40">Case preview</p>
                      <p className="mt-3 text-3xl font-semibold">Product clarity</p>
                    </div>
                    <span className="h-12 w-12 bg-signal" />
                  </div>
                  <div className="mt-8 grid grid-cols-4 gap-2">
                    <span className="h-2 bg-ink" />
                    <span className="h-2 bg-mint" />
                    <span className="h-2 bg-cobalt" />
                    <span className="h-2 bg-clay" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-44 border border-paper/12 bg-paper/8 p-4">
                    <p className="text-sm text-paper/55">Design system</p>
                    <div className="mt-8 grid grid-cols-3 gap-2">
                      {Array.from({ length: 9 }).map((_, index) => (
                        <span key={index} className="aspect-square bg-paper/70" />
                      ))}
                    </div>
                  </div>
                  <div className="h-44 border border-paper/12 bg-paper/8 p-4">
                    <p className="text-sm text-paper/55">Motion spec</p>
                    <div className="mt-8 space-y-3">
                      <span className="block h-3 w-11/12 bg-signal" />
                      <span className="block h-3 w-8/12 bg-mint" />
                      <span className="block h-3 w-10/12 bg-paper" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="font-display text-6xl font-semibold leading-none">UI</p>
                  <p className="text-sm uppercase tracking-[0.25em] text-paper/45">Portfolio draft</p>
                </div>
                <div className="h-24 w-24 rounded-full border border-paper/35" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden border-b border-ink/10 bg-ink py-4 text-paper">
        <div className="flex w-[200%] animate-marquee gap-8 whitespace-nowrap text-sm uppercase tracking-[0.22em] text-paper/60">
          {[...skills, ...skills, ...skills].map((skill, index) => (
            <span key={`${skill}-${index}`}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid gap-6 md:grid-cols-3">
            {highlights.map((item) => (
              <div key={item.label} className="border border-ink/10 bg-white/45 p-6">
                <p className="font-display text-5xl font-semibold text-ink">{item.value}</p>
                <p className="mt-3 text-sm uppercase tracking-[0.18em] text-ink/52">{item.label}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-ink/45">Selected Works</p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-6xl">先看最能打的项目。</h2>
          </div>
          <Link to="/work" className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-signal">
            全部作品
            <ArrowRight size={17} />
          </Link>
        </ScrollReveal>
        <div className="grid gap-6">
          <ScrollReveal>
            <ProjectCard project={featured[0]} featured />
          </ScrollReveal>
          <div className="grid gap-6 md:grid-cols-2">
            {featured.slice(1).map((project) => (
              <ScrollReveal key={project.slug}>
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
