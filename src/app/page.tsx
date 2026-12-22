import Link from "next/link";
import { CourseBands } from "@/components/home/CourseBands";
import { Prism } from "@/components/home/Prism";
import { Process } from "@/components/home/Process";
import { Stats } from "@/components/home/Stats";
import { Symbols } from "@/components/home/Symbols";
import { Lab } from "@/components/lab/Lab";
import { Parallax, Reveal, ScrollText, TextReveal } from "@/components/motion";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { Cta } from "@/components/ui/Cta";
import { Quotes } from "@/components/ui/Quotes";
import { WorkshopCard } from "@/components/ui/WorkshopCard";
import { site } from "@/config/site";
import { faqs, reasons } from "@/content/company";
import { workshops } from "@/content/workshops";

export const metadata = { alternates: { canonical: "/" } };

const textLink = "inline-block py-2 text-lg font-semibold underline decoration-2 underline-offset-8 hover:decoration-magenta";

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-14 pt-28 text-white md:pb-16">
        <div aria-hidden className="pointer-events-none absolute -right-40 top-20 size-[40rem] rounded-full bg-violet/35 blur-3xl" />
        <Symbols />
        <div className="shell relative">
          <TextReveal as="h1" text="المادة الصعبة تدخل، والفكرة الواضحة تخرج." className="h-hero max-w-6xl" />
          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <p className="lead text-white/85">كورسات ومراجعات لطلاب الجامعة: نشرح من الأساس، ونتدرب على أسئلة تشبه الامتحان، ونتابع معك حتى آخر المادة.</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact" tone="light">سجّل الآن</ButtonLink>
              <ButtonLink href="/courses" tone="outline">تصفّح الكورسات</ButtonLink>
            </div>
          </div>
        </div>
        <div className="shell relative mt-10 max-md:px-0 md:mt-4">
          <Prism />
        </div>
      </section>

      <section className="shell section" aria-labelledby="intro-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_3fr]">
          <h2 id="intro-title" className="text-2xl font-bold">لماذا هذه الكورسات</h2>
          <div>
            <ScrollText className="font-display text-2xl font-medium leading-loose md:text-4xl md:leading-[1.8]" text="كثير من الطلاب لا تنقصهم القدرة، بل شرح يبدأ من حيث هم. نرجع إلى الأساس عند الحاجة، ونربط كل فكرة بما قبلها، حتى تصبح المادة طريقاً واحداً واضحاً لا قوائم للحفظ." />
            <Link href="/about" className={`${textLink} mt-10`}>تعرّف على الأستاذ</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="lab-title" className="relative overflow-hidden bg-ink text-white">
        <div aria-hidden className="pointer-events-none absolute -left-32 bottom-0 size-[36rem] rounded-full bg-cobalt/30 blur-3xl" />
        <div className="shell section relative">
          <h2 id="lab-title" className="h-section">جرّب الفكرة بيدك</h2>
          <p className="lead mb-10 mt-4 text-white/80">هكذا نشرح: تغيّر رقماً وترى أثره على الرسم، فتفهم القانون قبل أن تحفظه.</p>
          <Reveal>
            <Lab />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="courses-title" className="py-24">
        <div className="shell mb-12">
          <h2 id="courses-title" className="h-section max-w-3xl">خمس مواد، وطريقة واحدة في الشرح</h2>
        </div>
        <CourseBands />
      </section>

      <section className="bg-mist">
        <div className="shell section">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <TextReveal text="ورشات ومراجعات مكثفة" className="h-section" />
            <Link href="/workshops" className={textLink}>كل الورشات</Link>
          </div>
          <div className="mt-12 grid gap-12 md:grid-cols-12">
            <div className="md:col-span-7"><WorkshopCard workshop={workshops[0]} /></div>
            <Parallax className="md:col-span-5 md:pt-28"><WorkshopCard workshop={workshops[1]} tall /></Parallax>
            <Parallax className="md:col-span-5" distance={30}><WorkshopCard workshop={workshops[2]} tall /></Parallax>
            <div className="md:col-span-7 md:self-end"><WorkshopCard workshop={workshops[4]} /></div>
          </div>
        </div>
      </section>

      <section className="shell section grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <TextReveal text="ما الذي يميّز طريقتنا" className="h-section" />
          <p className="lead mt-6 text-muted">أربع عادات نلتزم بها في كل مادة.</p>
        </div>
        <ul>
          {reasons.map((r, i) => (
            <li key={r.title} className="border-t-4 py-8" style={{ borderColor: ["#FFB020", "#C81E74", "#6A38F0", "#00B8A0"][i] }}>
              <Reveal>
                <h3 className="text-2xl font-bold">{r.title}</h3>
                <p className="mt-3 max-w-lg text-lg leading-loose text-muted">{r.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {site.showStats && <Stats />}

      {site.showTestimonials && (
      <section className="bg-amber">
        <div className="shell section">
          <h2 className="mb-10 text-2xl font-bold">ماذا يقول الطلاب</h2>
          <Quotes />
          <Link href="/testimonials" className={`${textLink} mt-8`}>كل الآراء</Link>
        </div>
      </section>
      )}

      <section className="shell section grid gap-14 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <TextReveal text="كيف تسير الدراسة" className="h-section" />
          <p className="lead mt-6 text-muted">خمس مراحل من التسجيل حتى الامتحان.</p>
        </div>
        <Process />
      </section>

      <section className="border-t border-ink/15 bg-white">
        <div className="shell section grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="h-section">أسئلة يسألها الطلاب</h2>
            <Link href="/faq" className={`${textLink} mt-6`}>كل الأسئلة</Link>
          </div>
          <Accordion items={faqs.slice(0, 5)} />
        </div>
      </section>

      <Cta />
    </>
  );
}
