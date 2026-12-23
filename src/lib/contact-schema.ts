import { z } from "zod";

// يمنع Zod من تجربة eval التي تحظرها سياسة أمان المحتوى.
z.config({ jitless: true });

export const modes = ["لم أقرر بعد", "حضوري", "أونلاين مباشر", "مسجّل"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "اكتب اسمك، حرفين على الأقل.").max(80, "الاسم أطول من 80 حرفاً."),
  email: z.string().trim().max(120, "البريد الإلكتروني طويل جداً.").email("اكتب بريداً صحيحاً مثل name@example.com"),
  phone: z.string().trim().max(25, "رقم الهاتف طويل جداً."),
  university: z.string().trim().max(100, "اختصر اسم الجامعة والتخصص."),
  course: z.string().min(1, "اختر المادة.").max(40),
  mode: z.enum(modes),
  message: z.string().trim().min(10, "اكتب لنا أكثر قليلاً، 10 أحرف على الأقل.").max(3000, "الرسالة أطول من 3000 حرف."),
  consent: z.boolean().refine((v) => v, "ضع علامة حتى نستطيع الرد عليك."),
  website: z.string().max(200), // فخ للبرامج الآلية: لا يراه الزائر
});

export type ContactInput = z.infer<typeof contactSchema>;
