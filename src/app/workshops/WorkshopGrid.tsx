"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { WorkshopCard } from "@/components/ui/WorkshopCard";
import { courses } from "@/content/courses";
import { workshops } from "@/content/workshops";

export function WorkshopGrid() {
  const [filter, setFilter] = useState("all");
  const list = workshops.filter((w) => filter === "all" || w.courses.includes(filter));
  return (
    <>
      <div role="group" aria-label="تصفية الورشات حسب المادة" className="flex flex-wrap gap-2">
        {[{ slug: "all", name: "الكل" }, ...courses].map((c) => (
          <button key={c.slug} type="button" aria-pressed={filter === c.slug} onClick={() => setFilter(c.slug)} className="min-h-11 rounded-full border-[1.5px] border-ink/30 px-5 font-semibold transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white">
            {c.name}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-6 text-muted">عدد الورشات: {list.length}</p>
      <motion.ul layout className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((w) => (
            <motion.li key={w.slug} layout className="md:even:mt-24" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}>
              <WorkshopCard workshop={w} heading="h2" />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
