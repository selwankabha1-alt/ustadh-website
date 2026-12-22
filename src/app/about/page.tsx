import { Parallax, Reveal, ScrollText } from "@/components/motion";
import { Art } from "@/components/ui/Art";
import { ButtonLink } from "@/components/ui/Button";
import { Cta } from "@/components/ui/Cta";
import { PageHero } from "@/components/ui/PageHero";
import { values } from "@/content/company";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("عن الأستاذ", "من هو الأستاذ، وكيف يدرّس، وبماذا يؤمن.", "/about");

export default function About() {
  return (
    <>
      <PageHero title="عصام أبو شريف، يشرح حتى تصل الفكرة" text="التدريس عندنا ليس قراءة شرائح، بل فهم أين يتعثر الطالب ومساعدته على تجاوز ذلك." />
      <section className="shell section grid items-center gap-12 lg:grid-cols-2">
        <Parallax>
          <div className="aspect-square overflow-hidden rounded-[2.5rem]">
            <Art art="teaching" />
          </div>
        </Parallax>
        <div>
          <h2 className="h-section">نبذة</h2>
          <ScrollText className="mt-6 text-xl leading-loose" text="يحمل الأستاذ عصام أبو شريف درجة الماجستير في الرياضيات التطبيقية، ويدرّس طلاب الجامعة منذ اثني عشر عاماً. بدأ الكورسات حين لاحظ أن أغلب من يتعثرون لا تنقصهم القدرة، بل شرح يبدأ من الأساس ويربط القانون بصورة يفهمونها. واليوم يقدّم بنفسه التفاضل والتكامل، والإحصاء، والبرمجة، والفيزياء العامة، وكتابة البحث العلمي." />
          <div className="mt-8"><ButtonLink href="/courses">تصفّح الكورسات</ButtonLink></div>
        </div>
      </section>
      <section className="bg-ink text-white">
        <div className="shell section">
          <h2 className="h-section max-w-2xl">ما نلتزم به</h2>
          <ul className="mt-14 space-y-14">
            {values.map((v, i) => (
              <li key={v.title} style={{ paddingInlineStart: `clamp(0px, ${i * 14}vw, ${i * 14}rem)` }}>
                <Reveal>
                  <h3 className="text-3xl font-bold leading-normal md:text-4xl" style={{ color: ["#FFB020", "#FF4FA0", "#00D1B5"][i] }}>{v.title}</h3>
                  <p className="lead mt-4 text-white/80">{v.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Cta />
    </>
  );
}
