/**
 * معلومات الموقع. الحقل الفارغ لا يظهر في الموقع.
 */
export const site = {
  name: "الأستاذ عصام أبو شريف",
  legalName: "عصام أبو شريف",
  tagline: "كورسات لطلاب الجامعة",
  description: "كورسات ومراجعات لطلاب الجامعة مع الأستاذ عصام أبو شريف: شرح يبدأ من الأساس، وتدريب على أسئلة تشبه الامتحان، ومتابعة حتى آخر المادة.",
  // على Vercel يُعرف رابط الموقع تلقائياً. اضبط NEXT_PUBLIC_SITE_URL فقط إن ربطت دوميناً خاصاً.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  phone: "0553344999",
  /** مفتاح الدولة بلا + أو أصفار (مثل 966 أو 972). عند تعبئته يصبح الرقم رابط واتساب مباشراً. */
  countryCode: "972",
  email: "info@example.com",
  address: "مركز الطلبة، مقابل البوابة الرئيسية للجامعة، الطابق الثاني",
  hours: "الأحد إلى الخميس، من 10 صباحاً حتى 8 مساءً",
  legalUpdated: "كانون الأول 2026",
  /** الموقع يعرض محتوى تجريبياً. اجعلها false بعد وضع المحتوى الحقيقي. */
  demo: true,
  /** إظهار قسم الأرقام */
  showStats: true,
  /** إظهار آراء الطلاب */
  showTestimonials: true,
};

/** رابط واتساب إن عُرف مفتاح الدولة، وإلا رابط اتصال. */
export const phoneHref = site.countryCode ? `https://wa.me/${site.countryCode}${site.phone.replace(/^0/, "")}` : `tel:${site.phone}`;

export const navLinks = [
  { href: "/about", label: "عن الأستاذ" },
  { href: "/courses", label: "الكورسات" },
  { href: "/workshops", label: "الورشات" },
  ...(site.showTestimonials ? [{ href: "/testimonials", label: "آراء الطلاب" }] : []),
  { href: "/faq", label: "الأسئلة الشائعة" },
];
