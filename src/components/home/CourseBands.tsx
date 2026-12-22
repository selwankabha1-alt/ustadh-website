import { ArrowUpLeft } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { courses } from "@/content/courses";

/** صفوف بعرض الصفحة تمتلئ بلون المادة عند المرور أو التركيز. */
export function CourseBands({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <ul className="border-t border-ink/20">
      {courses.map((c) => (
        <li key={c.slug} className="border-b border-ink/20">
          <Reveal>
            <Link href={`/courses/${c.slug}`} className="group relative isolate block overflow-hidden">
              <span aria-hidden className="absolute inset-0 -z-10 origin-bottom scale-y-0 transition-transform duration-500 ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100" style={{ background: c.color }} />
              <span aria-hidden className="absolute inset-y-0 start-0 w-2 md:w-3" style={{ background: c.color }} />
              <span className="shell grid gap-3 py-8 transition-colors duration-300 group-hover:text-(--on) group-focus-visible:text-(--on) md:grid-cols-[1.1fr_1fr_auto] md:items-center md:py-11" style={{ "--on": c.on } as React.CSSProperties}>
                <Heading className="text-2xl font-bold md:text-4xl">{c.name}</Heading>
                <span className="max-w-md text-lg">{c.summary}</span>
                <ArrowUpLeft aria-hidden className="size-9 justify-self-end transition-transform duration-300 group-hover:-rotate-45" />
              </span>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
