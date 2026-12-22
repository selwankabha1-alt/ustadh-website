"use client";

import { useEffect } from "react";
import { ButtonLink, buttonClass } from "@/components/ui/Button";

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => console.error(error), [error]);
  return (
    <section role="alert" className="grid min-h-screen place-items-center bg-ink px-6 py-32 text-center text-white">
      <div>
        <h1 className="h-page">لم تُحمّل الصفحة</h1>
        <p className="lead mx-auto mt-6">حاول تحميلها مرة أخرى، وإن تكرر الأمر فارجع إلى الصفحة الرئيسية.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className={buttonClass("light")}>حاول مرة أخرى</button>
          <ButtonLink href="/" tone="outline">الصفحة الرئيسية</ButtonLink>
        </div>
      </div>
    </section>
  );
}
