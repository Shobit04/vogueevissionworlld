export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string };

export function getApiBaseUrl() {
  return process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";
}

export async function postJson<TResponse>(path: string, body: unknown): Promise<ApiResult<TResponse>> {
  try {
    const res = await fetch(`${getApiBaseUrl()}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const text = await res.text();
    const json = text ? (JSON.parse(text) as unknown) : undefined;

    if (!res.ok) {
      const hasDetail = json && typeof json === "object" && json !== null && "detail" in (json as any);
      const msg = hasDetail
        ? JSON.stringify((json as any).detail)
        : `Request failed (${res.status})`;
      return { ok: false, error: msg };
    }

    return { ok: true, data: json as TResponse };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Unknown error" };
  }
}
