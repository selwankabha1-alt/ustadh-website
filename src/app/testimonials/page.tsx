import { Reveal } from "@/components/motion";
import { site } from "@/config/site";
import { Cta } from "@/components/ui/Cta";
import { PageHero } from "@/components/ui/PageHero";
import { testimonials } from "@/content/company";
import { getCourse } from "@/content/courses";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("آراء الطلاب", "ماذا يقول الطلاب عن الكورسات.", "/testimonials");

export default function Testimonials() {
  if (!site.showTestimonials) {
    return (
      <>
        <PageHero title="آراء الطلاب" text="سننشر هنا آراء طلابنا قريباً." color="#FFB020" on="#150F45" />
        <Cta />
      </>
    );
  }
  return (
    <>
      <PageHero title="بكلمات الطلاب" text="آراء من درسوا معنا." color="#FFB020" on="#150F45" />
      <ul className="shell section space-y-8">
        {testimonials.map((t, i) => {
          const c = getCourse(t.course)!;
          return (
            <li key={i} className={`max-w-4xl ${i % 2 ? "ms-auto" : ""}`}>
              <Reveal>
                <figure className="rounded-[2rem] p-8 md:p-12" style={{ background: c.color, color: c.on }}>
                  <blockquote className="font-display text-xl leading-loose md:text-3xl md:leading-loose">«{t.quote}»</blockquote>
                  <figcaption className="mt-8">
                    <strong className="block text-lg">{t.name}</strong>
                    {t.role}. المادة: {c.name}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          );
        })}
      </ul>
      <Cta />
    </>
  );
}
