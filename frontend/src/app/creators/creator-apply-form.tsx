"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { postJson } from "@/lib/api";

type CreatorApplyResponse = { ok: true; id: string };

export function CreatorApplyForm() {
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = React.useState<string>("");

  const [form, setForm] = React.useState({
    name: "",
    email: "",
    platform: "",
    handle: "",
    niche: "",
    message: "",
  });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const result = await postJson<CreatorApplyResponse>("/creator-apply", form);

    if (!result.ok) {
      setStatus("error");
      setError(result.error);
      return;
    }

    setStatus("success");
    setForm({ name: "", email: "", platform: "", handle: "", niche: "", message: "" });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Apply as Creator</CardTitle>
        <CardDescription>We reply within 48–72 hours.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={form.name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setForm((f) => ({ ...f, name: e.target.value }))
              }
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={form.email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setForm((f) => ({ ...f, email: e.target.value }))
              }
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="platform">Platform</Label>
              <Input
                id="platform"
                placeholder="Instagram / YouTube / TikTok"
                value={form.platform}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setForm((f) => ({ ...f, platform: e.target.value }))
                }
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="handle">Handle</Label>
              <Input
                id="handle"
                placeholder="@yourname"
                value={form.handle}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setForm((f) => ({ ...f, handle: e.target.value }))
                }
                required
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="niche">Niche</Label>
            <Input
              id="niche"
              placeholder="Fashion, tech, beauty, fitness…"
              value={form.niche}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setForm((f) => ({ ...f, niche: e.target.value }))
              }
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              placeholder="Tell us what you create and what brands you love working with."
              value={form.message}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                setForm((f) => ({ ...f, message: e.target.value }))
              }
              required
            />
          </div>

          <Button type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Submitting…" : "Submit application"}
          </Button>

          {status === "success" ? (
            <p className="text-sm text-foreground">Application received. We’ll be in touch.</p>
          ) : null}
          {status === "error" ? <p className="text-sm text-red-500">{error}</p> : null}

          <p className="text-xs text-muted-foreground">API: set `NEXT_PUBLIC_API_BASE_URL` to your FastAPI URL.</p>
        </form>
      </CardContent>
    </Card>
  );
}
