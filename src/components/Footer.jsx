import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_.8fr] lg:px-8">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-paper/50">Available for UI design roles</p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold sm:text-5xl">
            需要一个能把审美、结构和落地都接住的设计师。
          </h2>
        </div>
        <div className="flex flex-col justify-end gap-4 md:items-end">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 text-xl font-semibold text-paper hover:text-signal"
          >
            {profile.email}
            <ArrowUpRight size={20} />
          </a>
          <div className="flex flex-wrap gap-3 text-sm text-paper/62 md:justify-end">
            {profile.socials.map((item) => (
              <a key={item.label} href={item.href} className="hover:text-paper">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
