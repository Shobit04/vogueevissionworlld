import type { Metadata } from "next";
import { Reveal } from "@/animations/reveal";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Campaigns and content systems built for culture and performance.",
};

const projects = [
  {
    brand: "NEON ATHLETICS",
    desc: "Creator-led launch campaign with cinematic product storytelling.",
    preview: "Short-form series + creator collabs",
  },
  {
    brand: "AURORA BEAUTY",
    desc: "Culture-first brand refresh for Gen-Z social platforms.",
    preview: "Identity + content system",
  },
  {
    brand: "HYPERTECH",
    desc: "Paid social + organic content engine built for performance.",
    preview: "UGC + performance edits",
  },
  {
    brand: "MIDNIGHT MUSIC",
    desc: "Story-led rollout for a playlist + artist ecosystem.",
    preview: "Narrative arc + creator distribution",
  },
  {
    brand: "LUXE STREET",
    desc: "Drop campaign with creator seeding and pop culture hooks.",
    preview: "Seeding + launch content",
  },
  {
    brand: "NOVA FOOD LAB",
    desc: "Social-first creative that made products feel cinematic.",
    preview: "Recipe shorts + creator formats",
  },
];

export default function PortfolioPage() {
  return (
    <div className="container py-16 sm:py-20">
      <Reveal>
        <h1 className="text-3xl font-semibold tracking-tight [font-family:var(--font-space)] sm:text-4xl">Portfolio</h1>
        <p className="mt-4 max-w-3xl text-sm text-muted-foreground sm:text-base">
          A preview of the kind of work we build: premium storytelling, creator distribution, and performance-grade edits.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, idx) => (
          <Reveal key={p.brand} delay={idx * 0.03}>
            <Card className="group h-full overflow-hidden transition-transform duration-300 hover:-translate-y-1">
              <div className="relative h-40 w-full">
                <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--primary)/0.22)] via-transparent to-[hsl(var(--accent)/0.22)]" />
                <div className="absolute inset-0 opacity-70 [background:radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.45),transparent_55%),radial-gradient(circle_at_80%_70%,hsl(var(--accent)/0.35),transparent_55%)]" />
                <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
              </div>
              <CardHeader>
                <CardTitle className="text-base tracking-wide">{p.brand}</CardTitle>
                <CardDescription>{p.desc}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground/90">Media preview:</span> {p.preview}
                </p>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
