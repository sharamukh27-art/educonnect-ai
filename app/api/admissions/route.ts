import { createHmac, randomUUID } from "node:crypto";
import { enquirySchema, fieldErrors } from "@/lib/enquiry";
import { notifyN8n } from "@/lib/n8n";
import { countRecentLeads, insertLead, updateLead } from "@/lib/supabase";

const MAX_BODY_CHARS = 10_000;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

function json(body: unknown, status: number) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function hashIp(request: Request) {
  const secret = process.env.IP_HASH_SECRET;
  if (!secret) throw new Error("IP_HASH_SECRET is not set");
  // Vercel sets x-forwarded-for itself. On another host, check that visitors can't forge it.
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  return createHmac("sha256", secret).update(ip).digest("hex");
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_CHARS) return json({ error: "That message is too long." }, 413);
    body = JSON.parse(text);
  } catch {
    return json({ error: "The form could not be read. Reload the page and try again." }, 400);
  }

  // Honeypot: people never see this field, so anything in it came from a bot.
  // Answer as if it worked, so the bot learns nothing.
  if (typeof body === "object" && body !== null && "website" in body && body.website) {
    return json({ ok: true }, 200);
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return json({ error: "Check the highlighted fields.", fields: fieldErrors(parsed.error) }, 422);
  }

  const { consent: _consent, ...enquiry } = parsed.data;
  const id = randomUUID();
  const now = new Date();

  try {
    const ipHash = hashIp(request);
    const recent = await countRecentLeads(ipHash, new Date(now.getTime() - RATE_WINDOW_MS), RATE_LIMIT);
    if (recent >= RATE_LIMIT) {
      return json({ error: "Several enquiries have come from this connection. Try again in 10 minutes." }, 429);
    }
    if (process.env.NODE_ENV !== "production") {
      console.info("[admissions] saving lead", { leadId: id, rateLimitCount: recent });
    }
    await insertLead({
      id,
      ...enquiry,
      email: enquiry.email || null,
      message: enquiry.message || null,
      consent_at: now.toISOString(),
      ip_hash: ipHash,
    });
    if (process.env.NODE_ENV !== "production") {
      console.info("[admissions] lead saved", { leadId: id });
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown Supabase error";
    console.error("[admissions] lead save failed", { leadId: id, error: message });
    const body = { error: "Your enquiry was not saved. Try again in a minute." } as {
      error: string;
      debug?: { stage: "supabase"; message: string };
    };
    if (process.env.NODE_ENV !== "production") {
      body.debug = { stage: "supabase", message };
    }
    return json(body, 500);
  }

  // The lead is safe from here on. If n8n is down, the visitor still sees success and the
  // row is marked "failed" so staff can find it.
  const sent = await notifyN8n({ lead_id: id, submitted_at: now.toISOString(), ...enquiry });
  try {
    await updateLead(id, { automation_status: sent ? "sent" : "failed" });
    if (process.env.NODE_ENV !== "production") {
      console.info("[admissions] automation status updated", { leadId: id, status: sent ? "sent" : "failed" });
    }
  } catch (error) {
    console.error("[admissions] automation status update failed", {
      leadId: id,
      error: error instanceof Error ? error.message : "Unknown Supabase error",
    });
  }

  return json({ ok: true }, 201);
}
