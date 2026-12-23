"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useRef, type ReactNode } from "react";

const REACH = 120; // مسافة تأثير المؤشر بالبكسل

/** عنصر يكبر وينزل قليلاً كلما اقترب المؤشر منه. */
function DockItem({ x, children }: { x: MotionValue<number>; children: ReactNode }) {
  const ref = useRef<HTMLLIElement>(null);
  const near = useTransform(x, (pointer) => {
    const box = ref.current?.getBoundingClientRect();
    if (!box) return 0;
    const t = Math.max(0, 1 - Math.abs(pointer - (box.left + box.width / 2)) / REACH);
    return t * t * (3 - 2 * t);
  });
  const smooth = useSpring(near, { stiffness: 320, damping: 22 });
  const scale = useTransform(smooth, [0, 1], [1, 1.18]);
  const y = useTransform(smooth, [0, 1], [0, 7]);
  return (
    <motion.li ref={ref} style={{ scale, y, originY: 0 }}>
      {children}
    </motion.li>
  );
}

export function Dock({ items }: { items: { key: string; node: ReactNode }[] }) {
  const x = useMotionValue(-1e4);
  const reduced = useReducedMotion();
  return (
    <ul
      className="flex gap-1"
      onPointerMove={(e) => !reduced && e.pointerType === "mouse" && x.set(e.clientX)}
      onPointerLeave={() => x.set(-1e4)}
    >
      {items.map((i) => (
        <DockItem key={i.key} x={x}>
          {i.node}
        </DockItem>
      ))}
    </ul>
  );
}
