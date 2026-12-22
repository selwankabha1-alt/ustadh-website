/** ورشات ومواعيد تجريبية — استبدلها بالحقيقية. */
import type { ArtName } from "@/components/ui/Art";

export type Workshop = {
  slug: string;
  title: string;
  kind: string;
  courses: string[];
  summary: string;
  audience: string;
  agenda: string[];
  outcome: string;
  art: ArtName;
  when: string;
};

export const workshops: Workshop[] = [
  {
    slug: "calculus-final-review",
    title: "مراجعة نهائية: التفاضل والتكامل",
    kind: "مراجعة قبل الامتحان",
    courses: ["calculus"],
    summary: "نراجع أهم أنواع المسائل ونحل امتحاناً تجريبياً كاملاً.",
    audience: "لمن أنهى المادة ويريد ترتيب أفكاره قبل الامتحان.",
    agenda: ["خريطة سريعة للمادة كلها.", "حل أنواع المسائل المتكررة.", "امتحان تجريبي بوقت محدد ثم تصحيحه."],
    outcome: "قائمة واضحة بنقاط ضعفك وخطة للأيام المتبقية.",
    art: "calculus",
    when: "السبت 9 كانون الثاني 2027، 3 ساعات",
  },
  {
    slug: "statistics-software",
    title: "التحليل الإحصائي على الحاسوب",
    kind: "ورشة عملية",
    courses: ["statistics", "research-writing"],
    summary: "من إدخال البيانات إلى قراءة النتائج وكتابتها في بحثك.",
    audience: "لطلاب مشاريع التخرج والأبحاث التي فيها استبانة أو بيانات.",
    agenda: ["تنظيف البيانات وترتيبها.", "اختيار الاختبار المناسب وتطبيقه.", "كتابة النتائج في جداول واضحة."],
    outcome: "تحليل أولي لبياناتك تستطيع شرحه بنفسك.",
    art: "statistics",
    when: "الأحد 17 كانون الثاني 2027، 4 ساعات",
  },
  {
    slug: "first-project",
    title: "مشروعك البرمجي الأول",
    kind: "ورشة عملية",
    courses: ["programming"],
    summary: "تبني برنامجاً صغيراً من الصفر وتعرف كيف تقسّم أي مشروع.",
    audience: "لمن يعرف أساسيات البرمجة ولم يبنِ برنامجاً كاملاً بعد.",
    agenda: ["تحديد الفكرة وتقسيمها.", "كتابة الكود على مراحل.", "الاختبار وإصلاح الأخطاء."],
    outcome: "برنامج يعمل تستطيع عرضه وشرحه.",
    art: "programming",
    when: "السبت 13 شباط 2027، 5 ساعات",
  },
  {
    slug: "physics-problems",
    title: "كيف تحل مسألة فيزياء",
    kind: "حلقة تدريب",
    courses: ["physics"],
    summary: "طريقة ثابتة تطبقها على أي مسألة جديدة.",
    audience: "لمن يفهم المحاضرة ويتعثر في المسائل.",
    agenda: ["قراءة المسألة واستخراج المعطيات.", "رسم المخطط.", "اختيار المعادلات وفحص الناتج."],
    outcome: "ورقة خطوات ترافقك في الدراسة.",
    art: "physics",
    when: "الثلاثاء 16 شباط 2027، ساعتان",
  },
  {
    slug: "presenting-your-project",
    title: "عرض مشروع التخرج",
    kind: "حلقة تدريب",
    courses: ["research-writing"],
    summary: "تبني عرضاً واضحاً وتتدرب على أسئلة اللجنة.",
    audience: "لطلاب السنة الأخيرة قبل المناقشة.",
    agenda: ["ترتيب القصة في شرائح قليلة.", "تدريب على الإلقاء.", "مناقشة تجريبية."],
    outcome: "عرض جاهز وثقة أكبر أمام اللجنة.",
    art: "presentation",
    when: "الخميس 20 أيار 2027، 3 ساعات",
  },
  {
    slug: "study-plan",
    title: "خطة دراسة للفصل",
    kind: "لقاء تمهيدي",
    courses: ["calculus", "physics"],
    summary: "توزيع المواد على أسابيع الفصل حتى لا يتكدس كل شيء في آخره.",
    audience: "لطلاب السنة الأولى، أو لمن تعثّر في الفصل السابق.",
    agenda: ["تحديد المواد والمواعيد.", "بناء جدول أسبوعي واقعي.", "طرق مراجعة تثبّت المعلومة."],
    outcome: "جدول أسبوعي خاص بك.",
    art: "plan",
    when: "السبت 6 شباط 2027، ساعة ونصف",
  },
];

export const getWorkshop = (slug: string) => workshops.find((w) => w.slug === slug);
