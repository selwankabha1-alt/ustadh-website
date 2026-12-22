"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { buttonClass } from "@/components/ui/Button";
import { phoneHref, site } from "@/config/site";
import { courses } from "@/content/courses";
import { contactSchema, modes, type ContactInput } from "@/lib/contact-schema";

type Status = { type: "idle" } | { type: "success" } | { type: "error"; message: string };

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="mt-2 font-medium text-magenta">{error}</p>}
    </div>
  );
}

export function ContactForm({ defaultCourse }: { defaultCourse: string }) {
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const statusRef = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", university: "", course: defaultCourse, mode: "لم أقرر بعد", message: "", consent: false, website: "" },
  });

  useEffect(() => {
    if (status.type !== "idle") statusRef.current?.focus();
  }, [status]);

  const onSubmit = handleSubmit(async (values) => {
    setStatus({ type: "idle" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values), signal: AbortSignal.timeout(20000) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) return setStatus({ type: "error", message: data.error ?? "تعذّر إرسال الطلب. حاول مرة أخرى." });
      reset();
      setStatus({ type: "success" });
    } catch {
      setStatus({ type: "error", message: "تعذّر إرسال الطلب. تأكد من اتصالك بالإنترنت ثم حاول مرة أخرى." });
    }
  });

  const aria = (name: keyof ContactInput) => ({ "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${name}-error` : undefined });

  if (status.type === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-3xl bg-teal p-8 md:p-12">
        <CircleCheck aria-hidden className="size-12" />
        <h2 className="mt-4 text-3xl font-bold">وصلنا طلبك</h2>
        <p className="mt-3 text-lg">شكراً لك. سنتواصل معك لتأكيد التفاصيل.</p>
        <button type="button" className={`${buttonClass("ink")} mt-6`} onClick={() => setStatus({ type: "idle" })}>إرسال طلب آخر</button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-6">
      {status.type === "error" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="flex gap-4 rounded-2xl border-2 border-magenta bg-white p-5">
          <CircleAlert aria-hidden className="size-6 shrink-0 text-magenta" />
          <p>
            {status.message} يمكنك التواصل على واتساب: <a className="font-semibold underline" href={phoneHref}><bdi dir="ltr">{site.phone}</bdi></a>
          </p>
        </div>
      )}
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="الاسم الكامل" error={errors.name?.message}>
          <input id="name" className="field" autoComplete="name" {...register("name")} {...aria("name")} />
        </Field>
        <Field id="email" label="البريد الإلكتروني" error={errors.email?.message}>
          <input id="email" type="email" dir="ltr" className="field" autoComplete="email" {...register("email")} {...aria("email")} />
        </Field>
        <Field id="phone" label="رقم الهاتف أو واتساب (اختياري)" error={errors.phone?.message}>
          <input id="phone" type="tel" dir="ltr" className="field" autoComplete="tel" {...register("phone")} {...aria("phone")} />
        </Field>
        <Field id="university" label="الجامعة والتخصص (اختياري)" error={errors.university?.message}>
          <input id="university" className="field" {...register("university")} {...aria("university")} />
        </Field>
        <Field id="course" label="المادة" error={errors.course?.message}>
          <select id="course" className="field" {...register("course")} {...aria("course")}>
            <option value="">اختر المادة</option>
            {courses.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            <option value="other">مادة أخرى</option>
          </select>
        </Field>
        <Field id="mode" label="طريقة الدراسة" error={errors.mode?.message}>
          <select id="mode" className="field" {...register("mode")} {...aria("mode")}>
            {modes.map((m) => <option key={m}>{m}</option>)}
          </select>
        </Field>
      </div>
      <Field id="message" label="ملاحظاتك (موعد الامتحان، ما يصعب عليك)" error={errors.message?.message}>
        <textarea id="message" rows={6} className="field" {...register("message")} {...aria("message")} />
      </Field>
      <div aria-hidden className="absolute size-px overflow-hidden opacity-0">
        <label htmlFor="website">اتركه فارغاً</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <div>
        <label className="flex items-start gap-3">
          <input type="checkbox" className="mt-1 size-5 accent-cobalt" {...register("consent")} {...aria("consent")} />
          <span>أوافق على استخدام هذه المعلومات للرد عليّ كما في <Link href="/privacy" className="underline">سياسة الخصوصية</Link>.</span>
        </label>
        {errors.consent && <p id="consent-error" className="mt-2 font-medium text-magenta">{errors.consent.message}</p>}
      </div>
      <button type="submit" disabled={isSubmitting} className={`${buttonClass("ink")} w-full sm:w-auto`}>
        {isSubmitting && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
        {isSubmitting ? "جارٍ الإرسال" : "إرسال طلب التسجيل"}
      </button>
    </form>
  );
}
