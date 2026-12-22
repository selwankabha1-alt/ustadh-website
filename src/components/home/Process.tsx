"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/motion";
import { process } from "@/content/company";

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
  return (
    <ol ref={ref} className="relative">
      <span aria-hidden className="absolute bottom-0 start-6 top-0 w-1 bg-ink/10" />
      <motion.span data-reveal aria-hidden className="absolute bottom-0 start-6 top-0 w-1 origin-top bg-cobalt" style={{ scaleY }} />
      {process.map((p, i) => (
        <li key={p.title} className="relative pb-14 ps-20 last:pb-0">
          <span aria-hidden className="absolute start-0 top-0 grid size-13 place-items-center rounded-full border-4 border-paper bg-ink font-display text-xl font-bold text-white">{i + 1}</span>
          <Reveal>
            <h3 className="pt-2 text-2xl font-bold md:text-3xl">{p.title}</h3>
            <p className="mt-3 max-w-lg text-lg text-muted">{p.text}</p>
            <p className="mt-3 font-semibold">تحصل على: {p.output}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
