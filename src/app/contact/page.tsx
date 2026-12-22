import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/ui/PageHero";
import { phoneHref, site } from "@/config/site";
import { getCourse } from "@/content/courses";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("التسجيل والتواصل", "سجّل في كورس أو اسأل عن المواعيد.", "/contact");

export default async function Contact({ searchParams }: { searchParams: Promise<{ course?: string | string[] }> }) {
  const { course } = await searchParams;
  const preset = typeof course === "string" && getCourse(course) ? course : "";
  const rows = [
    { icon: Phone, label: "واتساب وهاتف", value: site.phone, href: phoneHref, ltr: true },
    { icon: Mail, label: "البريد الإلكتروني", value: site.email, href: `mailto:${site.email}`, ltr: true },
    { icon: MapPin, label: "المكان", value: site.address },
    { icon: Clock, label: "أوقات التواصل", value: site.hours },
  ].filter((row) => row.value);
  return (
    <>
      <PageHero title="سجّل في كورس" text="عبّئ النموذج وسنتواصل معك بالمواعيد والتفاصيل." />
      <section className="shell section grid gap-14 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="sr-only">نموذج التسجيل</h2>
          <ContactForm key={preset} defaultCourse={preset} />
        </div>
        <aside className="self-start rounded-3xl bg-mist p-8">
          <h2 className="text-2xl font-bold">طرق أخرى للتواصل</h2>
          <ul className="mt-6 space-y-6">
            {rows.map(({ icon: Icon, label, value, href, ltr }) => (
              <li key={label} className="flex gap-4">
                <Icon aria-hidden className="mt-1 size-6 shrink-0 text-cobalt" />
                <div className="min-w-0 [overflow-wrap:anywhere]">
                  <p className="text-muted">{label}</p>
                  {href ? <a className="inline-block py-1 font-semibold underline underline-offset-4" href={href}><bdi dir={ltr ? "ltr" : undefined}>{value}</bdi></a> : <p className="font-semibold">{value}</p>}
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </>
  );
}
