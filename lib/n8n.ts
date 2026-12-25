/** Server-only. Hands a saved lead to n8n. Returns false if n8n did not accept it. */
export async function notifyN8n(payload: Record<string, unknown>): Promise<boolean> {
  const url = process.env.N8N_WEBHOOK_URL;
  const secret = process.env.N8N_WEBHOOK_SECRET;
  if (!url || !secret) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[n8n] webhook is not configured; lead remains saved");
    }
    return false;
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-educonnect-secret": secret },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) console.error(`n8n webhook returned ${res.status}`);
    return res.ok;
  } catch (error) {
    console.error("n8n webhook failed:", error instanceof Error ? error.message : error);
    return false;
  }
}
