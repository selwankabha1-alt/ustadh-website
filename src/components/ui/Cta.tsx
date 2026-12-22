import { phoneHref, site } from "@/config/site";
import { Reveal } from "@/components/motion";
import { ButtonLink } from "./Button";

export function Cta({ title = "جاهز تبدأ المادة بشكل مرتّب؟" }: { title?: string }) {
  return (
    <section className="shell section">
      <Reveal>
        <div className="spectrum rounded-[2.5rem] p-2">
          <div className="grid gap-8 rounded-[2rem] bg-ink px-6 py-14 text-white md:grid-cols-[1.6fr_1fr] md:items-end md:px-14 md:py-20">
            <h2 className="h-section">{title}</h2>
            <div>
              <p className="mb-6 text-white/80">أخبرنا بالمادة وموعد امتحانك، ونرد عليك بالمواعيد والتفاصيل.</p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/contact" tone="light">سجّل الآن</ButtonLink>
                <a href={phoneHref} className="inline-flex min-h-12 items-center px-2 font-semibold underline underline-offset-4"><bdi dir="ltr">{site.phone}</bdi></a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
