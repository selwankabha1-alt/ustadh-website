import { NextResponse } from "next/server";
import { site } from "@/config/site";
import { courses } from "@/content/courses";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";

const reply = (status: number, error?: string) => NextResponse.json(error ? { error } : { ok: true }, { status });

/**
 * Delivers the enquiry through whichever provider is configured (see .env.example).
 * Returns null when none is configured.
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

// حدّ تقريبي للمحاولات: محفوظ في ذاكرة كل نسخة من الخادم. للحدّ الصارم استخدم جدار Vercel الناري.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

/** يرفض الطلبات التي يرسلها المتصفح من موقع آخر. */
function foreignOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  return URL.parse(origin)?.host !== request.headers.get("host");
}

export async function POST(request: Request) {
  if (foreignOrigin(request)) return reply(403, "الطلب مرفوض.");
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(ip)) return reply(429, "محاولات كثيرة. انتظر عشر دقائق ثم حاول مرة أخرى.");

  const raw = await request.text();
  if (raw.length > 20_000) return reply(413, "الرسالة كبيرة جداً.");

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, "تعذّرت قراءة الطلب.");
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message;
    return reply(400, message && !message.startsWith("Invalid") ? message : "تحقق من النموذج وحاول مرة أخرى.");
  }

  const { website, consent: _consent, ...data } = parsed.data;
  if (website) return reply(200); // bot filled the hidden field: accept and drop
  if (data.course !== "other" && !courses.some((c) => c.slug === data.course)) return reply(400, "اختر المادة.");

  try {
    const sent = await deliver(data);
    if (sent === null) return reply(503, "استقبال الطلبات غير مفعّل في الموقع بعد، لذلك لم يُرسل شيء.");
    return sent ? reply(200) : reply(502, "رفضت خدمة البريد الرسالة، ولم يُرسل شيء.");
  } catch (error) {
    console.error("Contact delivery failed:", error instanceof Error ? error.message : error);
    return reply(502, "لم تستجب خدمة البريد، ولم يُرسل شيء.");
  }
}
