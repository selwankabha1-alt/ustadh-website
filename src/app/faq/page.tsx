import { Accordion } from "@/components/ui/Accordion";
import { Cta } from "@/components/ui/Cta";
import { PageHero } from "@/components/ui/PageHero";
import { faqs } from "@/content/company";
import { jsonLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta("الأسئلة الشائعة", "إجابات عن التسجيل والدراسة والدفع.", "/faq");

export default function Faq() {
  const groups = [...new Set(faqs.map((f) => f.group))];
  return (
    <>
      <PageHero title="الأسئلة الشائعة" text="إجابات قصيرة. وإن لم تجد سؤالك فاسألنا مباشرة." />
      <div className="shell section space-y-16">
        {groups.map((g) => (
          <section key={g} className="grid gap-6 lg:grid-cols-[1fr_2.2fr]">
            <h2 className="text-3xl font-bold">{g}</h2>
            <Accordion items={faqs.filter((f) => f.group === g)} />
          </section>
        ))}
      </div>
      {/* الإجابات التي ما زالت بين أقواس لا تُرسل لمحركات البحث */}
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.filter((f) => !f.a.startsWith("[")).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) })} />
      <Cta title="بقي عندك سؤال؟" />
    </>
  );
}
