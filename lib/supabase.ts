/**
 * Server-only. A small client for Supabase's REST API.
 * It uses the secret key, so never import this from a "use client" file.
 */
const TABLE = "admission_leads";

function request(path: string, init: RequestInit = {}) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url) throw new Error("SUPABASE_URL is not set");
  if (!key) throw new Error("SUPABASE_SECRET_KEY is not set");

  return fetch(`${url.replace(/\/$/, "")}/rest/v1/${path}`, {
    ...init,
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
  });
}

async function check(res: Response, action: string) {
  if (!res.ok) {
    const payload = await res.json().catch(() => null) as
      | { code?: string; message?: string; details?: string; hint?: string }
      | null;
    const code = payload?.code ? ` (${payload.code})` : "";
    const detail = payload?.message
      ? `: ${payload.message}`
      : payload?.details
        ? `: ${payload.details}`
        : payload?.hint
          ? `: ${payload.hint}`
          : "";
    throw new Error(`Supabase ${action} failed: HTTP ${res.status}${code}${detail}`);
  }
  return res;
}

export async function insertLead(row: Record<string, unknown>) {
  await check(await request(TABLE, { method: "POST", body: JSON.stringify(row) }), "insert");
}

export async function updateLead(id: string, patch: Record<string, unknown>) {
  const query = `${TABLE}?id=eq.${encodeURIComponent(id)}`;
  await check(await request(query, { method: "PATCH", body: JSON.stringify(patch) }), "update");
}

export async function countRecentLeads(ipHash: string, since: Date, limit: number) {
  const query = new URLSearchParams({
    select: "id",
    ip_hash: `eq.${ipHash}`,
    created_at: `gte.${since.toISOString()}`,
    limit: String(limit),
  });
  const res = await check(await request(`${TABLE}?${query}`), "count");
  return ((await res.json()) as unknown[]).length;
}
