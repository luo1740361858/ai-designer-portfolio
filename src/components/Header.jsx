import { NavLink } from "react-router-dom";
import { ArrowDownToLine, Mail } from "lucide-react";
import { profile } from "../data/portfolio";

const navItems = [
  { label: "首页", to: "/" },
  { label: "作品", to: "/work" },
  { label: "关于", to: "/about" },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="group flex items-center gap-3" aria-label="返回首页">
          <span className="grid h-9 w-9 place-items-center bg-ink text-sm font-semibold text-paper transition-transform duration-300 group-hover:rotate-3">
            LY
          </span>
          <span className="hidden text-sm font-semibold uppercase tracking-[0.22em] text-ink/80 sm:block">
            Portfolio
          </span>
        </NavLink>

        <nav className="flex items-center gap-1 rounded-full border border-ink/10 bg-white/45 p-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-3 py-2 text-sm transition-colors sm:px-4 ${
                  isActive ? "bg-ink text-paper" : "text-ink/70 hover:text-ink"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <a
            href={`mailto:${profile.email}`}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 text-ink transition-colors hover:bg-ink hover:text-paper"
            aria-label="发送邮件"
            title="发送邮件"
          >
            <Mail size={18} />
          </a>
          <a
            href={profile.resumeUrl}
            className="grid h-10 w-10 place-items-center rounded-full bg-signal text-white transition-transform hover:-translate-y-0.5"
            aria-label="下载简历"
            title="下载简历"
          >
            <ArrowDownToLine size={18} />
          </a>
        </div>
      </div>
    </header>
  );
}
