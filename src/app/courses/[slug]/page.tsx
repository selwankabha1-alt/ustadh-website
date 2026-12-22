import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Lab } from "@/components/lab/Lab";
import { ImageReveal, Reveal } from "@/components/motion";
import { Art } from "@/components/ui/Art";
import { ButtonLink } from "@/components/ui/Button";
import { Cta } from "@/components/ui/Cta";
import { PageHero } from "@/components/ui/PageHero";
import { WorkshopCard } from "@/components/ui/WorkshopCard";
import { courses, getCourse } from "@/content/courses";
import { workshops } from "@/content/workshops";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => courses.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCourse((await params).slug);
  return c ? pageMeta(c.name, c.summary, `/courses/${c.slug}`) : {};
}

export default async function CourseDetail({ params }: Props) {
  const c = getCourse((await params).slug);
  if (!c) notFound();
  const related = workshops.filter((w) => w.courses.includes(c.slug)).slice(0, 2);
  const next = courses[(courses.indexOf(c) + 1) % courses.length];

  return (
    <>
      <PageHero title={c.name} text={c.intro} color={c.color} on={c.on}>
        <div className="mt-8"><ButtonLink href={`/contact?course=${c.slug}`} tone="outline">سجّل في هذه المادة</ButtonLink></div>
      </PageHero>
      <div className="shell pt-12 md:pt-20">
        <ImageReveal className="aspect-[4/3] overflow-hidden rounded-[2rem] md:aspect-[21/10]">
          <Art art={c.art} />
        </ImageReveal>
      </div>
      <section className="shell section grid gap-14 lg:grid-cols-2">
        <div>
          <h2 className="h-section">ماذا ستدرس</h2>
          <p className="lead mt-6 text-muted">هذا الكورس مناسب لك إذا كنت {c.fit}</p>
        </div>
        <ul>
          {c.deliverables.map((d) => (
            <li key={d} className="border-b border-ink/15 py-5">
              <Reveal className="flex items-center gap-4 text-xl font-semibold">
                <span className="grid size-9 shrink-0 place-items-center rounded-full" style={{ background: c.color, color: c.on }}><Check aria-hidden className="size-5" /></span>
                {d}
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      {(c.slug === "calculus" || c.slug === "statistics" || c.slug === "physics") && (
        <section className="bg-ink text-white">
          <div className="shell section">
            <h2 className="h-section mb-10">جرّب بنفسك</h2>
            <Lab only={c.slug} />
          </div>
        </section>
      )}
      <section className="bg-mist">
        <div className="shell section">
          <h2 className="h-section">كيف ندرسها</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {c.steps.map((step, i) => (
              <li key={step.title} className="border-t-4 pt-6 md:even:translate-y-8" style={{ borderColor: c.color }}>
                <Reveal delay={i * 0.1}>
                  <h3 className="text-2xl font-bold">{i + 1}. {step.title}</h3>
                  <p className="mt-3 text-lg leading-loose text-muted">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
      {related.length > 0 && (
        <section className="shell section">
          <h2 className="h-section mb-12">ورشات مرتبطة بالمادة</h2>
          <div className="grid gap-12 md:grid-cols-2">{related.map((w) => <WorkshopCard key={w.slug} workshop={w} />)}</div>
        </section>
      )}
      <div className="shell">
        <Link href={`/courses/${next.slug}`} className="block rounded-3xl p-8 md:p-12" style={{ background: next.color, color: next.on }}>
          <span className="text-lg">المادة التالية</span>
          <span className="mt-2 block font-display text-3xl font-bold leading-normal underline-offset-8 hover:underline md:text-4xl">{next.name}</span>
        </Link>
      </div>
      <Cta />
    </>
  );
}
