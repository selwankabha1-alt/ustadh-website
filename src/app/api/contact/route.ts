import { NextResponse } from "next/server";
import { site } from "@/config/site";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";

const reply = (status: number, error?: string) => NextResponse.json(error ? { error } : { ok: true }, { status });

/**
 * Delivers the enquiry through whichever provider is configured (see .env.example).
 * Returns null when none is configured.
 * Note: add rate limiting at your host or CDN before going live.
 */
async function deliver(data: Omit<ContactInput, "website" | "consent">): Promise<boolean | null> {
  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM, CONTACT_WEBHOOK_URL } = process.env;
  const signal = AbortSignal.timeout(10000);

  if (RESEND_API_KEY && CONTACT_TO && CONTACT_FROM) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal,
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: CONTACT_TO,
        reply_to: data.email,
        subject: `طلب تسجيل من ${data.name.replace(/[\r\n]+/g, " ")} - ${site.name}`,
        text: Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n"),
      }),
    });
    return res.ok;
  }

  if (CONTACT_WEBHOOK_URL) {
    const res = await fetch(CONTACT_WEBHOOK_URL, { method: "POST", signal, headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    return res.ok;
  }

  return null;
}

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 20_000) return reply(413, "الرسالة كبيرة جداً.");

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, "تعذّرت قراءة الطلب.");
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return reply(400, parsed.error.issues[0]?.message ?? "تحقق من النموذج وحاول مرة أخرى.");

  const { website, consent: _consent, ...data } = parsed.data;
  if (website) return reply(200); // bot filled the hidden field: accept and drop

  try {
    const sent = await deliver(data);
    if (sent === null) return reply(503, "استقبال الطلبات غير مفعّل في الموقع بعد، لذلك لم يُرسل شيء.");
    return sent ? reply(200) : reply(502, "رفضت خدمة البريد الرسالة، ولم يُرسل شيء.");
  } catch (error) {
    console.error("Contact delivery failed:", error instanceof Error ? error.message : error);
    return reply(502, "لم تستجب خدمة البريد، ولم يُرسل شيء.");
  }
}
