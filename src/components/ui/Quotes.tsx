"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { testimonials } from "@/content/company";

export function Quotes() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const go = (d: number) => setI((n) => (n + d + testimonials.length) % testimonials.length);
  return (
    <div>
      <div aria-live="polite" className="min-h-[18rem] sm:min-h-[14rem] lg:min-h-[17rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure key={i} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }} transition={{ duration: 0.35 }}>
            <blockquote className="max-w-5xl font-display text-2xl font-medium leading-snug sm:text-3xl lg:text-5xl lg:leading-[1.15]">«{t.quote}»</blockquote>
            <figcaption className="mt-6 text-lg">
              <strong>{t.name}</strong>، {t.role}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="mt-8 flex items-center gap-3">
        <button type="button" onClick={() => go(-1)} aria-label="الرأي السابق" className="grid size-12 place-items-center rounded-full border-[1.5px] border-current transition-colors hover:bg-ink hover:text-white">
          <ChevronRight aria-hidden />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="الرأي التالي" className="grid size-12 place-items-center rounded-full border-[1.5px] border-current transition-colors hover:bg-ink hover:text-white">
          <ChevronLeft aria-hidden />
        </button>
        <p className="ms-2 tabular-nums">{i + 1} من {testimonials.length}</p>
      </div>
    </div>
  );
}
