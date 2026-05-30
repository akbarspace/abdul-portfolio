export default function ProjectCard({
  title,
  description,
  image,
  tags = [],
  githubUrl,
  isPopular = false,
}) {
  return (
    <article
      className={`group flex h-full min-w-0 flex-col overflow-hidden rounded-lg border bg-surface-card transition-all duration-300 sm:rounded-xl md:rounded-2xl ${
        isPopular
          ? "border-accent/35 shadow-[0_0_20px_rgba(34,211,238,0.15),inset_0_0_0_1px_rgba(34,211,238,0.1)] hover:border-accent/50 hover:shadow-[0_0_32px_rgba(34,211,238,0.25)] md:shadow-[0_0_28px_rgba(34,211,238,0.18)]"
          : "border-white/5 hover:border-accent/25 hover:shadow-[0_8px_32px_rgba(0,0,0,0.35)] md:hover:shadow-[0_16px_48px_rgba(0,0,0,0.4)]"
      } hover:-translate-y-0.5 sm:hover:-translate-y-1 md:hover:-translate-y-2`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-white/5 sm:aspect-[3/2] md:aspect-video">
        <img
          src={image}
          alt={`${title} screenshot`}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-card/90 via-transparent to-transparent sm:from-surface-card/80"
          aria-hidden="true"
        />
        {isPopular && (
          <span className="absolute right-1 top-1 z-10 rounded bg-gradient-to-r from-cyan-400 via-accent to-teal-400 px-1 py-px text-[7px] font-bold uppercase tracking-wide text-surface shadow-[0_1px_8px_rgba(34,211,238,0.4)] sm:right-2 sm:top-2 sm:rounded-md sm:px-1.5 sm:py-0.5 sm:text-[9px] md:right-3 md:top-3 md:px-2.5 md:py-1 md:text-xs">
            POPULAR
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-grow flex-col p-2 sm:p-3.5 md:p-6">
        <h3 className="mb-1 line-clamp-2 font-display text-[11px] font-semibold leading-tight text-white transition-colors group-hover:text-accent sm:mb-2 sm:text-base md:text-lg">
          {title}
        </h3>
        <p className="mb-1.5 line-clamp-2 flex-grow text-[9px] leading-snug text-zinc-500 sm:mb-3 sm:line-clamp-3 sm:text-xs md:mb-5 md:line-clamp-none md:text-sm">
          {description}
        </p>
        {tags.length > 0 && (
          <ul className="mb-1.5 hidden flex-wrap gap-1 sm:mb-3 sm:flex md:mb-6 md:gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded bg-white/5 px-1.5 py-px text-[9px] font-medium text-zinc-400 sm:rounded-md sm:px-2 sm:py-0.5 sm:text-[10px] md:px-2.5 md:py-1 md:text-xs"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex w-full min-w-0 items-center justify-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 py-1.5 text-[9px] font-medium text-zinc-300 transition-all hover:border-accent/40 hover:bg-accent/10 hover:text-accent sm:gap-1.5 sm:rounded-lg sm:px-3 sm:py-2 sm:text-xs md:rounded-xl md:px-4 md:py-2.5 md:text-sm"
        >
          <GitHubIcon />
          <span className="truncate sm:hidden">GitHub</span>
          <span className="hidden truncate sm:inline">View on GitHub</span>
        </a>
      </div>
    </article>
  );
}

function GitHubIcon() {
  return (
    <svg
      className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}
