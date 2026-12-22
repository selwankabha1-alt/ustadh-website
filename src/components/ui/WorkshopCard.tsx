import Link from "next/link";
import { ImageReveal } from "@/components/motion";
import { getCourse } from "@/content/courses";
import type { Workshop } from "@/content/workshops";
import { Art } from "./Art";

export function WorkshopCard({ workshop, tall = false, heading: Heading = "h3" }: { workshop: Workshop; tall?: boolean; heading?: "h2" | "h3" }) {
  return (
    <Link href={`/workshops/${workshop.slug}`} className="group block">
      <ImageReveal className={`overflow-hidden rounded-3xl ${tall ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
        <div className="h-full transition-transform duration-700 group-hover:scale-[1.06]">
          <Art art={workshop.art} />
        </div>
      </ImageReveal>
      <Heading className="mt-5 text-xl font-bold leading-relaxed decoration-2 underline-offset-8 group-hover:underline md:text-2xl">{workshop.title}</Heading>
      <p className="mt-1 text-muted">
        {workshop.kind}: {workshop.courses.map((c) => getCourse(c)?.name).join("، ")}
      </p>
    </Link>
  );
}
