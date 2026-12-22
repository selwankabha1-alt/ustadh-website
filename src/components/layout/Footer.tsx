import Link from "next/link";
import { navLinks, phoneHref, site } from "@/config/site";
import { courses } from "@/content/courses";

const link = "inline-block py-1 text-white/75 underline-offset-4 hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-ink text-white">
      <div aria-hidden className="spectrum h-2" />
      <div className="shell grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <p className="max-w-sm font-display text-xl leading-loose">{site.description}</p>
        <nav aria-label="روابط الموقع">
          <h2 className="mb-3 font-sans text-base font-bold">الموقع</h2>
          <ul>
            {navLinks.map((l) => <li key={l.href}><Link className={link} href={l.href}>{l.label}</Link></li>)}
            <li><Link className={link} href="/contact">التسجيل والتواصل</Link></li>
          </ul>
        </nav>
        <nav aria-label="الكورسات">
          <h2 className="mb-3 font-sans text-base font-bold">الكورسات</h2>
          <ul>
            {courses.map((c) => <li key={c.slug}><Link className={link} href={`/courses/${c.slug}`}>{c.name}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 font-sans text-base font-bold">تواصل معنا</h2>
          <address className="not-italic leading-8 text-white/75">
            <a className={link} href={phoneHref}>واتساب: <bdi dir="ltr">{site.phone}</bdi></a>
            {site.email && <a className={`${link} block`} href={`mailto:${site.email}`}><bdi dir="ltr">{site.email}</bdi></a>}
            {site.address && <p>{site.address}</p>}
            {site.hours && <p>{site.hours}</p>}
          </address>
        </div>
      </div>
      <p aria-hidden className="shell select-none whitespace-nowrap font-display text-[9vw] font-bold leading-[1.5] text-white/10 2xl:text-[8rem]">{site.name}</p>
      <div className="shell flex flex-wrap justify-between gap-3 border-t border-white/15 pb-24 pt-6 text-sm text-white/75">
        <p>© {new Date().getFullYear()} {site.name}. جميع الحقوق محفوظة.{site.demo && " موقع تجريبي: الأرقام والآراء والمواعيد للعرض فقط."}</p>
        <p className="flex gap-6">
          <Link className={link} href="/privacy">سياسة الخصوصية</Link>
          <Link className={link} href="/terms">الشروط والأحكام</Link>
        </p>
      </div>
    </footer>
  );
}
