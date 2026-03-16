import type { Metadata } from "next";
import { Reveal } from "@/animations/reveal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About",
  description: "Mission, vision, and culture-driven branding philosophy.",
};

export default function AboutPage() {
  return (
    <div className="container py-16 sm:py-20">
      <Reveal>
        <h1 className="text-3xl font-semibold tracking-tight [font-family:var(--font-space)] sm:text-4xl">
          About VogueVissionWorlld
        </h1>
        <p className="mt-4 max-w-3xl text-sm text-muted-foreground sm:text-base">
          VogueVissionWorlld is a culture-first media agency where brands and creators build culture — together.
          We design premium storytelling, creator partnerships, and digital campaigns that feel cinematic and perform.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        <Reveal delay={0.05}>
          <Card>
            <CardHeader>
              <CardTitle>Our Story</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Built for the AI era: attention is earned through taste, speed, and authenticity. We pair creative
                direction with creator distribution to move culture.
              </p>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.1}>
          <Card>
            <CardHeader>
              <CardTitle>Our Vision</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                A world where brands collaborate with creators as co-authors — building narratives that feel native to
                the community and timeless in craft.
              </p>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={0.15}>
          <Card>
            <CardHeader>
              <CardTitle>Why Choose Us</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Strategy + production + creators under one roof. Premium aesthetics, clear messaging, and measurable
                growth loops.
              </p>
            </CardContent>
          </Card>
        </Reveal>
      </div>

      <Reveal delay={0.2}>
        <div className="mt-12 rounded-3xl border border-border/60 bg-card/40 p-8 backdrop-blur sm:p-10">
          <h2 className="text-xl font-semibold tracking-tight [font-family:var(--font-space)]">Culture-driven branding</h2>
          <p className="mt-3 max-w-3xl text-sm text-muted-foreground sm:text-base">
            We don’t chase trends — we translate culture into brand systems that scale: story, visuals, creator
            partnerships, and content pipelines that ship consistently.
          </p>
        </div>
      </Reveal>
    </div>
  );
}
