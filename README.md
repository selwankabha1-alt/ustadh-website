# موقع الأستاذ عصام أبو شريف — كورسات لطلاب الجامعة

## التشغيل

    npm install
    npm run dev        # http://localhost:3000

## أين تعدّل المحتوى

| المحتوى | الملف |
|---|---|
| الاسم ومعلومات التواصل | `src/config/site.ts` |
| المواد | `src/content/courses.ts` |
| الورشات | `src/content/workshops.ts` |
| الأرقام وآراء الطلاب والأسئلة | `src/content/company.ts` |
| عنوان الصفحة الرئيسية | `src/app/page.tsx` |
| نبذة الأستاذ | `src/app/about/page.tsx` |

## استقبال طلبات التسجيل

انسخ `.env.example` إلى `.env.local` واملأ إعدادات Resend أو رابط webhook.
من دون ذلك يخبر النموذج الزائر أن الطلب لم يُرسل.

## قبل النشر

ضع `NEXT_PUBLIC_SITE_URL`، وأضف حداً لعدد الطلبات على `/api/contact`، وراجع الصفحات القانونية.
