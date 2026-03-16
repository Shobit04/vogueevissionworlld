"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { postJson } from "@/lib/api";

type ContactResponse = { ok: true; id: string };

export function ContactForm() {
  const [status, setStatus] = React.useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = React.useState<string>("");

  const [form, setForm] = React.useState({
    name: "",
    email: "",
    brand_name: "",
    message: "",
  });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const result = await postJson<ContactResponse>("/contact", form);

    if (!result.ok) {
      setStatus("error");
      setError(result.error);
      return;
    }

    setStatus("success");
    setForm({ name: "", email: "", brand_name: "", message: "" });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Work With Us</CardTitle>
        <CardDescription>Submit the form — it posts to FastAPI.</CardDescription>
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

          <div className="grid gap-2">
            <Label htmlFor="brand">Brand Name</Label>
            <Input
              id="brand"
              value={form.brand_name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setForm((f) => ({ ...f, brand_name: e.target.value }))
              }
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              value={form.message}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                setForm((f) => ({ ...f, message: e.target.value }))
              }
              required
              placeholder="Goals, timeline, deliverables, budget range (optional)…"
            />
          </div>

          <Button type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Sending…" : "Submit"}
          </Button>

          {status === "success" ? (
            <p className="text-sm text-foreground">Message received. We’ll get back to you soon.</p>
          ) : null}
          {status === "error" ? <p className="text-sm text-red-500">{error}</p> : null}

          <p className="text-xs text-muted-foreground">API: set `NEXT_PUBLIC_API_BASE_URL` to your FastAPI URL.</p>
        </form>
      </CardContent>
    </Card>
  );
}
