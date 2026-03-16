import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") || "").trim();
  const perPage = Number(searchParams.get("per_page") || "12");

  if (!q) {
    return NextResponse.json({ error: "Missing query param 'q'" }, { status: 400 });
  }

  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey) {
    return NextResponse.json(
      {
        error: "Missing UNSPLASH_ACCESS_KEY",
        hint: "Add UNSPLASH_ACCESS_KEY to frontend/.env.local (server-only) to enable Unsplash image loading.",
      },
      { status: 500 }
    );
  }

  const normalizedPerPage = Number.isFinite(perPage) ? Math.min(24, Math.max(1, perPage)) : 12;

  const url = new URL("https://api.unsplash.com/search/photos");
  url.searchParams.set("query", q);
  url.searchParams.set("per_page", String(normalizedPerPage));
  url.searchParams.set("orientation", "landscape");
  url.searchParams.set("content_filter", "high");

  const res = await fetch(url, {
    headers: {
      Authorization: `Client-ID ${accessKey}`,
      "Accept-Version": "v1",
    },
    // Cache on the server; revalidate periodically.
    next: { revalidate: 60 * 60 },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    return NextResponse.json(
      { error: "Unsplash request failed", status: res.status, detail: text.slice(0, 4000) },
      { status: 502 }
    );
  }

  const json = (await res.json()) as {
    results: Array<{
      id: string;
      alt_description: string | null;
      description: string | null;
      urls: { raw: string; full: string; regular: string; small: string; thumb: string };
      user: { name: string; links: { html: string } };
      links: { html: string };
      width: number;
      height: number;
    }>;
  };

  const images = json.results.map((img) => ({
    id: img.id,
    alt: img.alt_description || img.description || "Unsplash image",
    url: img.urls.regular,
    width: img.width,
    height: img.height,
    authorName: img.user.name,
    authorUrl: img.user.links.html,
    photoUrl: img.links.html,
  }));

  return NextResponse.json({ images });
}
