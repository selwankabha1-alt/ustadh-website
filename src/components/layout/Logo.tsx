import Link from "next/link";
import { site } from "@/config/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 whitespace-nowrap font-display text-base font-bold sm:text-xl ">
      <svg aria-hidden viewBox="0 0 32 32" className="size-7 -scale-x-100">
        <path d="M16 3 30 28H2z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M0 18h11" stroke="currentColor" strokeWidth="2.5" />
        <path d="m19 17 13-4" stroke="#ffb020" strokeWidth="2.5" />
        <path d="m20 20 12 1" stroke="#ff4fa0" strokeWidth="2.5" />
        <path d="m21 23 11 6" stroke="#00b8a0" strokeWidth="2.5" />
      </svg>
      {site.name}
    </Link>
  );
}
