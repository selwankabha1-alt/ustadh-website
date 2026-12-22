import type { ReactNode } from "react";
import { site } from "@/config/site";
import { PageHero } from "./PageHero";

export function Legal({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHero title={title} text={`آخر تحديث: ${site.legalUpdated}`} />
      <article className="shell section">
        <div className="max-w-3xl">
          <p className="rounded-2xl bg-amber p-5 font-semibold">هذا نموذج أولي وليس استشارة قانونية. اعرضه على محامٍ ليلائم نشاطك وبلدك قبل النشر.</p>
          <div className="prose-legal">{children}</div>
        </div>
      </article>
    </>
  );
}
