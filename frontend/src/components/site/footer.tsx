import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="container flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold [font-family:var(--font-space)]">VogueVissionWorlld</p>
          <p className="mt-1 text-sm text-muted-foreground">Where brands and creators build culture.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <Link className="hover:text-foreground" href="/services">
            Services
          </Link>
          <Link className="hover:text-foreground" href="/portfolio">
            Portfolio
          </Link>
          <Link className="hover:text-foreground" href="/creators">
            Creator Network
          </Link>
          <Link className="hover:text-foreground" href="/contact">
            Contact
          </Link>
        </div>
        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} VogueVissionWorlld</p>
      </div>
    </footer>
  );
}
