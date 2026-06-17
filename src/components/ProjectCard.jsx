import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function ProjectCard({ project, featured = false }) {
  return (
    <Link
      to={`/work/${project.slug}`}
      className={`group block overflow-hidden border border-ink/10 bg-white/45 shadow-soft transition duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-lift ${
        featured ? "md:grid md:grid-cols-[1.1fr_.9fr]" : ""
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-shell">
        <img
          src={project.cover}
          alt={`${project.title} 项目封面`}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span
          className="absolute left-4 top-4 h-3 w-14 origin-left animate-pulsebar"
          style={{ backgroundColor: project.accent }}
        />
      </div>
      <div className="flex min-h-64 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm uppercase tracking-[0.18em] text-ink/45">{project.type}</p>
            <ArrowUpRight
              size={20}
              className="shrink-0 text-ink/45 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ink"
            />
          </div>
          <h3 className="mt-4 font-display text-3xl font-semibold text-ink">{project.title}</h3>
          <p className="mt-4 text-base leading-7 text-ink/68">{project.summary}</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="border border-ink/10 px-3 py-1 text-xs uppercase tracking-[0.15em] text-ink/55">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
