import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="grid min-h-screen place-items-center bg-ink px-6 py-32 text-center text-white">
      <div>
        <h1 className="h-page">الصفحة غير موجودة</h1>
        <p className="lead mx-auto mt-6">ربما كُتب العنوان خطأ، أو نُقلت الصفحة.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" tone="light">الصفحة الرئيسية</ButtonLink>
          <ButtonLink href="/courses" tone="outline">تصفّح الكورسات</ButtonLink>
        </div>
      </div>
    </section>
  );
}
