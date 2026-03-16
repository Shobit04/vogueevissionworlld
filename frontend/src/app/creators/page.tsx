import type { Metadata } from "next";
import { Reveal } from "@/animations/reveal";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CreatorApplyForm } from "@/app/creators/creator-apply-form";

export const metadata: Metadata = {
  title: "Creator Network",
  description: "Apply to collaborate with brands through VogueVissionWorlld.",
};

export default function CreatorsPage() {
  return (
    <div className="container py-16 sm:py-20">
      <Reveal>
        <h1 className="text-3xl font-semibold tracking-tight [font-family:var(--font-space)] sm:text-4xl">Creator Network</h1>
        <p className="mt-4 max-w-3xl text-sm text-muted-foreground sm:text-base">
          We connect creators with brands to build culture-first campaigns. Apply below to join our network.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>How it works</CardTitle>
              <CardDescription>Collaboration designed for creativity + results.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>1) Apply and share your platform + niche.</p>
              <p>2) We match you with brands aligned to your voice.</p>
              <p>3) You create — we support with creative direction and campaign structure.</p>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal className="lg:col-span-3" delay={0.05}>
          <CreatorApplyForm />
        </Reveal>
      </div>
    </div>
  );
}
