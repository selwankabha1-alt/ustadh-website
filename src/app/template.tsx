"use client";

import { motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

// Stays false for the first page load, so server-rendered content is never covered.
let hasNavigated = false;

export default function Template({ children }: { children: ReactNode }) {
  const [wipe] = useState(() => hasNavigated);
  useEffect(() => {
    hasNavigated = true;
  }, []);
  return (
    <>
      {wipe && (
        <motion.div data-reveal aria-hidden className="pointer-events-none fixed inset-0 z-40 flex" initial="covered" animate="clear" variants={{ clear: { transitionEnd: { display: "none" } } }}>
          {["#FFB020", "#C81E74", "#6A38F0", "#2F3CFF", "#00B8A0"].map((c, i) => (
            <motion.div key={c} className="h-full flex-1 origin-top motion-reduce:hidden" style={{ background: c }} variants={{ covered: { scaleY: 1 }, clear: { scaleY: 0 } }} transition={{ duration: 0.5, delay: i * 0.045, ease: [0.76, 0, 0.24, 1] }} />
          ))}
        </motion.div>
      )}
      {children}
    </>
  );
}
