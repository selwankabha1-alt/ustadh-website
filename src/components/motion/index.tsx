"use client";

import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div data-reveal className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.7, delay, ease }}>
      {children}
    </motion.div>
  );
}

/** Masked word-by-word headline reveal. The text stays readable to assistive tech. */
export function TextReveal({ text, as: Tag = "h2", className, delay = 0 }: { text: string; as?: "h1" | "h2"; className?: string; delay?: number }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, i) => (
          <span key={i}>
            <span className="-my-[0.2em] inline-block overflow-hidden py-[0.2em] align-bottom">
              <motion.span data-reveal className="inline-block" initial={{ y: "115%" }} animate={{ y: inView ? "0%" : "115%" }} transition={{ duration: 0.8, delay: delay + i * 0.045, ease }}>
                {word}
              </motion.span>
            </span>{" "}
          </span>
        ))}
      </span>
    </Tag>
  );
}

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <>
      <motion.span data-reveal style={{ opacity }}>{word}</motion.span>{" "}
    </>
  );
}

/** Paragraph that lights up as the reader scrolls through it. */
export function ScrollText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  );
}

export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    // The observed wrapper is never clipped, so the in-view check can fire.
    <motion.div className={className} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.2 }}>
      <motion.div data-reveal className="h-full overflow-hidden rounded-[inherit]" variants={{ hidden: { clipPath: "inset(100% 0 0 0)" }, shown: { clipPath: "inset(0% 0 0 0)" } }} transition={{ duration: 0.9, ease }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

export function Parallax({ children, distance = 40, className }: { children: ReactNode; distance?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return (
    <div ref={ref} className={className}>
      <motion.div data-reveal style={{ y }}>{children}</motion.div>
    </div>
  );
}

/** Renders the real value on the server, then counts up once when scrolled into view. */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (!inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(0, value, { duration: 1.6, ease, onUpdate: (v) => setShown(Math.round(v)) });
    return () => controls.stop();
  }, [inView, value]);
  return (
    <span ref={ref}>
      <span className="sr-only">{value}{suffix}</span>
      <span aria-hidden="true" className="tabular-nums">{shown}{suffix}</span>
    </span>
  );
}
