import { CourseBands } from "@/components/home/CourseBands";
import { Cta } from "@/components/ui/Cta";
import { PageHero } from "@/components/ui/PageHero";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("الكورسات", "كورسات جامعية: التفاضل والتكامل، الإحصاء، البرمجة، الفيزياء، وكتابة البحث العلمي.", "/courses");

export default function Courses() {
  return (
    <>
      <PageHero title="الكورسات" text="لكل مادة لونها، ويرافقك في كل الموقع." />
      <div className="section"><CourseBands heading="h2" /></div>
      <Cta title="لم تجد مادتك؟ اكتب لنا اسمها." />
    </>
  );
}
