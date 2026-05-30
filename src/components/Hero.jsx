export default function Hero() {
  return (
    <section className="mx-auto w-full max-w-5xl px-3 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 md:pb-28 md:pt-24">
      <p
        className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-accent opacity-0 animate-fade-in sm:mb-4 sm:text-sm sm:tracking-[0.2em]"
        style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
      >
        Frontend Developer & Bug Fixer
      </p>
      <h1
        className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-white opacity-0 animate-fade-up sm:text-5xl md:text-6xl lg:text-7xl"
        style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
      >
        Abdul Rahman
      </h1>
      <div
        className="mt-4 opacity-0 animate-fade-up sm:mt-5"
        style={{ animationDelay: "0.28s", animationFillMode: "forwards" }}
      >
        <span className="relative inline-flex items-center rounded-full border border-accent/30 bg-accent/5 px-3 py-1.5 text-xs font-medium text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.25)] sm:px-4 sm:py-2 sm:text-sm">
          <span
            className="absolute -inset-px rounded-full bg-gradient-to-r from-cyan-400/20 to-teal-400/20 blur-sm"
            aria-hidden="true"
          />
          <span
            className="relative mr-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_8px_rgba(34,211,238,0.9)]"
            aria-hidden="true"
          />
          <span className="relative">Currently Learning: Python</span>
        </span>
      </div>
      <p
        className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-400 opacity-0 animate-fade-up sm:mt-6 sm:text-xl"
        style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}
      >
        Building sleek interfaces & fixing the web&apos;s toughest bugs.
      </p>
      <div
        className="mt-10 flex flex-wrap gap-4 opacity-0 animate-fade-up"
        style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
      >
        <a
          href="#projects"
          className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-surface transition-all hover:bg-cyan-300 hover:shadow-[0_0_32px_rgba(34,211,238,0.35)]"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="inline-flex items-center rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-zinc-300 transition-all hover:border-accent/50 hover:text-white"
        >
          Get in Touch
        </a>
      </div>
      <div
        className="mt-16 h-px w-full max-w-md glow-line opacity-0 animate-fade-in"
        style={{ animationDelay: "0.65s", animationFillMode: "forwards" }}
      />
    </section>
  );
}
