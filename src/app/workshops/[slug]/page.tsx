import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageReveal, Reveal } from "@/components/motion";
import { Art } from "@/components/ui/Art";
import { ButtonLink } from "@/components/ui/Button";
import { Cta } from "@/components/ui/Cta";
import { PageHero } from "@/components/ui/PageHero";
import { getCourse } from "@/content/courses";
import { getWorkshop, workshops } from "@/content/workshops";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => workshops.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const w = getWorkshop((await params).slug);
  return w ? pageMeta(w.title, w.summary, `/workshops/${w.slug}`) : {};
}

export default async function WorkshopDetail({ params }: Props) {
  const w = getWorkshop((await params).slug);
  if (!w) notFound();
  const next = workshops[(workshops.indexOf(w) + 1) % workshops.length];

  return (
    <>
      <PageHero title={w.title} text={w.summary}>
        <div className="mt-8"><ButtonLink href={`/contact?course=${w.courses[0]}`} tone="light">احجز مقعدك</ButtonLink></div>
      </PageHero>
      <div className="shell pt-12 md:pt-20">
        <ImageReveal className="aspect-[4/3] overflow-hidden rounded-[2rem] md:aspect-[21/10]">
          <Art art={w.art} />
        </ImageReveal>
      </div>
      <section className="shell section grid gap-14 lg:grid-cols-[1fr_2fr]">
        <dl className="space-y-6 text-lg">
          <div><dt className="text-muted">الموعد والمدة</dt><dd className="font-semibold">{w.when}</dd></div>
          <div><dt className="text-muted">نوع اللقاء</dt><dd className="font-semibold">{w.kind}</dd></div>
          <div>
            <dt className="text-muted">المادة</dt>
            <dd>
              <ul>
                {w.courses.map((slug) => (
                  <li key={slug}><Link className="inline-block py-1 font-semibold underline underline-offset-4" href={`/courses/${slug}`}>{getCourse(slug)?.name}</Link></li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
        <div className="space-y-14">
          <Reveal>
            <h2 className="text-3xl font-bold">لمن هذه الورشة</h2>
            <p className="lead mt-4">{w.audience}</p>
          </Reveal>
          <Reveal>
            <h2 className="text-3xl font-bold">برنامج الورشة</h2>
            <ul className="mt-4">
              {w.agenda.map((a) => <li key={a} className="border-b border-ink/15 py-4 text-lg">{a}</li>)}
            </ul>
          </Reveal>
          <Reveal>
            <div className="rounded-3xl bg-ink p-8 text-white md:p-12">
              <h2 className="text-3xl font-bold">بماذا تخرج منها</h2>
              <p className="lead mt-4">{w.outcome}</p>
            </div>
          </Reveal>
        </div>
      </section>
      <div className="shell">
        <Link href={`/workshops/${next.slug}`} className="group flex flex-col gap-2 border-y border-ink/20 py-10">
          <span className="text-muted">الورشة التالية</span>
          <span className="font-display text-2xl font-bold leading-normal underline-offset-8 group-hover:underline md:text-4xl">{next.title}</span>
        </Link>
      </div>
      <Cta />
    </>
  );
}
