import Link from "next/link";
import { ThemeToggle } from "@/components/site/theme-toggle";

const nav = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/creators", label: "Creator Network" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/55 backdrop-blur supports-[backdrop-filter]:bg-background/40">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="group inline-flex items-baseline gap-2">
          <span className="font-semibold tracking-tight [font-family:var(--font-space)]">
            VogueVissionWorlld
          </span>
          <span className="text-xs text-muted-foreground">Agency</span>
          <span className="ml-2 hidden h-1 w-10 rounded-full bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--accent))] opacity-70 transition group-hover:opacity-100 sm:inline-block" />
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden rounded-full bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--accent))] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 sm:inline-flex"
          >
            Work With Us
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
