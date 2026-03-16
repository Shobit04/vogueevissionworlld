import type { Metadata } from "next";
import { Reveal } from "@/animations/reveal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Services",
  description: "Influencer marketing, strategy, production, growth, creative direction, and brand identity.",
};

const services = [
  {
    title: "Influencer Marketing",
    desc: "Creators as distribution — partnerships designed for attention and conversion.",
  },
  {
    title: "Brand Campaign Strategy",
    desc: "Insight → concept → rollout across platforms with a premium creative system.",
  },
  {
    title: "Content Production",
    desc: "Cinematic production and editing for short-form, long-form, and paid social.",
  },
  {
    title: "Social Media Growth",
    desc: "Content strategy, posting systems, analytics loops, and community-driven narratives.",
  },
  {
    title: "Creative Direction",
    desc: "World-building: visual identity, art direction, on-set guidance, and platform-native design.",
  },
  {
    title: "Brand Identity",
    desc: "Naming, messaging, brand voice, and design language that holds across contexts.",
  },
];

export default function ServicesPage() {
  return (
    <div className="container py-16 sm:py-20">
      <Reveal>
        <h1 className="text-3xl font-semibold tracking-tight [font-family:var(--font-space)] sm:text-4xl">Services</h1>
        <p className="mt-4 max-w-3xl text-sm text-muted-foreground sm:text-base">
          A premium, modern service stack built for creator-led storytelling and performance.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, idx) => (
          <Reveal key={s.title} delay={idx * 0.04}>
            <Card className="group h-full transition-transform duration-300 hover:-translate-y-1">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {s.title}
                  <span className="h-8 w-8 rounded-full bg-gradient-to-r from-[hsl(var(--primary)/0.35)] to-[hsl(var(--accent)/0.35)] opacity-50 blur-sm transition group-hover:opacity-100" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
