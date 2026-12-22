import Link from "next/link";
import type { ReactNode } from "react";

const tones = {
  ink: "bg-ink text-white before:bg-cobalt",
  light: "bg-white text-ink before:bg-amber",
  outline: "border-[1.5px] border-current before:bg-current/10",
};

export const buttonClass = (tone: keyof typeof tones = "ink") =>
  `relative isolate inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3 text-base font-semibold transition-transform duration-200 active:scale-[0.97] before:absolute before:inset-0 before:-z-10 before:origin-right before:scale-x-0 before:transition-transform before:duration-300 hover:before:scale-x-100 disabled:opacity-60 ${tones[tone]} ${tone === "ink" ? "hover:text-white" : ""}`;

export function ButtonLink({ href, tone = "ink", children }: { href: string; tone?: keyof typeof tones; children: ReactNode }) {
  return (
    <Link href={href} className={buttonClass(tone)}>
      {children}
    </Link>
  );
}
