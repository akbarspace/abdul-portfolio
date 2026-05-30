import { skills } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto w-full max-w-5xl px-3 py-12 sm:px-6 sm:py-16 md:py-20">
      <div className="mb-6 sm:mb-12">
        <h2 className="font-display text-xl font-bold text-white sm:text-2xl md:text-3xl">
          Skills
        </h2>
        <p className="mt-1.5 text-sm text-zinc-500 sm:mt-2">
          What I use to ship polished frontends and squash bugs.
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-4">
        {skills.map((skill, index) => (
          <li
            key={skill.name}
            className="group rounded-xl border border-white/5 bg-surface-card p-3 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_8px_40px_rgba(34,211,238,0.08)] sm:rounded-2xl sm:p-6"
            style={{ animationDelay: `${index * 0.08}s` }}
          >
            <span
              className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-base text-accent transition-colors group-hover:bg-accent/20 sm:mb-4 sm:h-10 sm:w-10 sm:rounded-xl sm:text-lg"
              aria-hidden="true"
            >
              {skill.icon}
            </span>
            <h3 className="font-display text-sm font-semibold text-white sm:text-lg">
              {skill.name}
            </h3>
            <p className="mt-1 line-clamp-3 text-[10px] leading-relaxed text-zinc-500 sm:mt-2 sm:line-clamp-none sm:text-sm">
              {skill.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
