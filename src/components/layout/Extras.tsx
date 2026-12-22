"use client";

import { motion, useScroll } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { phoneHref } from "@/config/site";

/** Reading progress bar and a WhatsApp button that stays within reach. */
export function Extras() {
  const { scrollYProgress } = useScroll();
  return (
    <>
      <motion.div aria-hidden className="spectrum fixed inset-x-0 top-0 z-[55] h-1 origin-right" style={{ scaleX: scrollYProgress }} />
      <aside aria-label="تواصل سريع">
        <motion.a href={phoneHref} target="_blank" rel="noopener" aria-label="راسلنا على واتساب" className="fixed bottom-5 left-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-ink shadow-xl shadow-ink/30" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.2, type: "spring" }} whileHover={{ scale: 1.1 }}>
          <MessageCircle aria-hidden className="size-7" />
        </motion.a>
      </aside>
    </>
  );
}
