const links = [
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-surface/80 backdrop-blur-md">
      <nav className="mx-auto flex w-full max-w-5xl items-center justify-between px-3 py-3 sm:px-6 sm:py-4">
        <a
          href="#"
          className="font-display text-sm font-bold tracking-tight text-white"
        >
          AR<span className="text-accent">.</span>
        </a>
        <ul className="flex gap-4 sm:gap-6 md:gap-8">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="text-xs text-zinc-400 transition-colors hover:text-accent sm:text-sm"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
