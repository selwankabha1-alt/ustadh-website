import type { ReactNode } from "react";
import { TextReveal } from "@/components/motion";

export function PageHero({ title, text, children, color = "#150F45", on = "#FFFFFF" }: { title: string; text: string; children?: ReactNode; color?: string; on?: string }) {
  return (
    <header className="relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-48" style={{ background: color, color: on }}>
      <svg aria-hidden viewBox="0 0 400 400" className="pointer-events-none absolute -left-24 -top-10 w-[34rem] max-w-[90%] opacity-20">
        <path d="M200 40 370 340H30z" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M200 110 312 305H88z" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      <div className="shell relative">
        <TextReveal as="h1" text={title} className="h-page max-w-5xl" />
        <p className="lead mt-6">{text}</p>
        {children}
      </div>
      <div aria-hidden className="spectrum absolute inset-x-0 bottom-0 h-2" />
    </header>
  );
}
