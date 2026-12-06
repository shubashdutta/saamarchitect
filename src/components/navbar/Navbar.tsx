import Link from "next/link";

const NAV_LINKS = [
  { label: "Studio", href: "#studio" },
  { label: "About", href: "#about" },
  { label: "Why Us", href: "#why-choose-us" },
  { label: "Inquire", href: "#project-inquiry" },
];

export default function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-30">
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10 lg:px-16">
          <Link
            href="/"
            className="text-[10px] font-medium tracking-[0.12em] text-foreground sm:text-sm sm:tracking-[0.2em]"
          >
            SAMIR <span className="text-accent">ARCHITECTURE</span>
          </Link>
          <div className="flex items-center gap-2.5 text-[9px] uppercase tracking-[0.06em] text-foreground/75 sm:gap-8 sm:text-xs sm:tracking-[0.12em]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
