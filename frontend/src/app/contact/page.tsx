import type { Metadata } from "next";
import { Reveal } from "@/animations/reveal";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ContactForm } from "@/app/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a campaign with VogueVissionWorlld.",
};
export default function ContactPage() {
  return (
    <div className="container py-16 sm:py-20">
      <Reveal>
        <h1 className="text-3xl font-semibold tracking-tight [font-family:var(--font-space)] sm:text-4xl">Contact</h1>
        <p className="mt-4 max-w-3xl text-sm text-muted-foreground sm:text-base">
          Tell us about your brand and what you want to build. We’ll reply within 24–48 hours.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>What you get</CardTitle>
              <CardDescription>Premium strategy + execution.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>• Campaign strategy tailored to your audience.</p>
              <p>• Creator selection + contracting support.</p>
              <p>• Production + edits built for the feed.</p>
              <p>• Reporting and iteration loops.</p>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal className="lg:col-span-3" delay={0.05}>
          <ContactForm />
        </Reveal>
      </div>
    </div>
  );
}
