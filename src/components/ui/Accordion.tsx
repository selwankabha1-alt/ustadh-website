"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useId, useState } from "react";

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className="border-t border-ink/20">
      {items.map((item, i) => {
        const expanded = open === i;
        return (
          <div key={item.q} className="border-b border-ink/20">
            <h3>
              <button type="button" id={`${id}-b${i}`} aria-expanded={expanded} aria-controls={`${id}-p${i}`} onClick={() => setOpen(expanded ? null : i)} className="flex w-full items-center justify-between gap-4 py-6 text-start font-sans text-lg font-semibold md:text-xl">
                {item.q}
                <Plus aria-hidden className={`size-6 shrink-0 transition-transform duration-300 ${expanded ? "rotate-45 text-magenta" : ""}`} />
              </button>
            </h3>
            {/* The panel stays in the DOM so answers are indexable and aria-controls always resolves. */}
            <div id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-b${i}`} inert={!expanded}>
              <motion.div initial={false} animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }} transition={{ duration: 0.35 }} className="overflow-hidden">
                <p className="max-w-2xl pb-6 leading-relaxed text-muted">{item.a}</p>
              </motion.div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
