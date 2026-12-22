import { Cta } from "@/components/ui/Cta";
import { PageHero } from "@/components/ui/PageHero";
import { pageMeta } from "@/lib/seo";
import { WorkshopGrid } from "./WorkshopGrid";

export const metadata = pageMeta("الورشات", "ورشات عملية ومراجعات مكثفة لطلاب الجامعة.", "/workshops");

export default function Workshops() {
  return (
    <>
      <PageHero title="الورشات والمراجعات" text="لقاءات قصيرة ومركزة." />
      <section className="shell section"><WorkshopGrid /></section>
      <Cta title="تريد ورشة لمجموعتك؟ تواصل معنا." />
    </>
  );
}
