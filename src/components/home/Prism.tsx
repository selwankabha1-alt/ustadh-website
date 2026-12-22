"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { courses } from "@/content/courses";

const ease = [0.22, 1, 0.36, 1] as const;
const light = ["#FFB020", "#FF4FA0", "#9B6BFF", "#5C6BFF", "#00D1B5"];
const ENDS = [62, 146, 230, 314, 398];

export function Prism() {
  const [active, setActive] = useState<number | null>(null);
  const pointer = useMotionValue(0);
  const tilt = useSpring(pointer, { stiffness: 60, damping: 16 });
  // Right-to-left: the beam enters from the right and fans out to the left.
  const beam = useTransform(tilt, (t) => `M1800 ${300 + t * 70} L828 ${250 + t * 8}`);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    pointer.set((e.clientY - box.top) / box.height - 0.5);
  };

  return (
    <>
      <div onPointerMove={onMove} onPointerLeave={() => pointer.set(0)} className="hidden md:block">
        <svg viewBox="0 20 1200 420" className="mx-auto max-h-[46vh] w-full overflow-visible" role="group" aria-label="المواد التي ندرّسها">
          <motion.path data-reveal d={beam} stroke="#fff" strokeWidth="7" fill="none" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, ease: "easeIn", delay: 0.3 }} />
          {courses.map((c, i) => (
            <Link key={c.slug} href={`/courses/${c.slug}`} aria-label={c.name} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} className="group">
              <motion.polygon
                data-reveal
                points={`${748 - i * 7},${214 + i * 17} 300,${ENDS[i] - 34} 300,${ENDS[i] + 34} ${744 - i * 7},${228 + i * 17}`}
                fill={light[i]}
                style={{ originX: 1, originY: 0.5 }}
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: active === null || active === i ? 1 : 0.28 }}
                transition={{ scaleX: { duration: 0.8, delay: 1.15 + i * 0.07, ease }, opacity: { duration: 0.25 } }}
              />
              <motion.g data-reveal initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 + i * 0.07 }}>
                <rect x="0" y={ENDS[i] - 34} width="300" height="68" rx="4" fill={active === i ? light[i] : "transparent"} />
                {/* direction is rtl, so the start anchor is the right edge of the text */}
                <text x="278" y={ENDS[i] + 9} direction="rtl" textAnchor="start" fontSize="27" fontWeight="700" fill={active === i ? "#150F45" : "#fff"} style={{ fontFamily: "var(--font-head)" }}>{c.name}</text>
              </motion.g>
              <rect x="0" y={ENDS[i] - 33} width="300" height="66" fill="none" stroke="#fff" strokeWidth="3" className="opacity-0 group-focus-visible:opacity-100" />
            </Link>
          ))}
          <motion.g data-reveal initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, ease }} aria-hidden>
            <path d="M780 70 635 360H925z" fill="#fff" fillOpacity="0.09" stroke="#fff" strokeOpacity="0.8" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M780 70 745 300 635 360M745 300 925 360" fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="1.5" />
          </motion.g>
          <path d="M828 250 745 222 738 300z" fill="#fff" fillOpacity="0.3" aria-hidden />
        </svg>
      </div>

      <div className="md:hidden">
        <svg aria-hidden viewBox="0 0 320 150" className="mx-auto w-full max-w-sm">
          <motion.path data-reveal d="M160 -40 160 62" stroke="#fff" strokeWidth="5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.3 }} />
          <path d="M160 20 235 148H85z" fill="#ffffff14" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
        </svg>
        <ul>
          {courses.map((c, i) => (
            <motion.li data-reveal key={c.slug} initial={{ clipPath: "inset(0 0 0 100%)" }} animate={{ clipPath: "inset(0 0 0 0%)" }} transition={{ delay: 0.8 + i * 0.08, duration: 0.6, ease }}>
              <Link href={`/courses/${c.slug}`} className="flex min-h-14 items-center px-6 font-display text-xl font-bold text-ink" style={{ background: light[i] }}>
                {c.name}
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </>
  );
}
