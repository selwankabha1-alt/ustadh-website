"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks, phoneHref, site } from "@/config/site";
import { Dock } from "./Dock";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock scroll, hide the page behind it, close on Escape or on desktop resize.
  useEffect(() => {
    if (!open) return;
    const outside = document.querySelectorAll<HTMLElement>("main, footer");
    outside.forEach((el) => (el.inert = true));
    document.body.style.overflow = "hidden";
    panel.current?.querySelector("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      outside.forEach((el) => (el.inert = false));
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`shell transition-[padding] duration-300 ${scrolled ? "pt-2" : "pt-4"}`}>
        <div className="relative z-10 flex items-center justify-between glass rounded-full py-2 pe-2 ps-3 text-white sm:ps-5">
          <Logo />
          <nav aria-label="القائمة الرئيسية" className="hidden lg:block">
            <Dock
              items={navLinks.map((l) => ({
                key: l.href,
                node: (
                  <Link href={l.href} aria-current={isActive(l.href) ? "page" : undefined} className="relative block rounded-full px-4 py-2.5 text-[0.95rem] font-medium text-white/90 transition-colors hover:bg-white/15 hover:text-white aria-[current=page]:text-ink">
                    {isActive(l.href) && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white shadow-md" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                    <span className="relative">{l.label}</span>
                  </Link>
                ),
              }))}
            />
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/contact" className="hidden rounded-full bg-amber px-5 py-2.5 font-semibold text-ink transition-transform hover:scale-105 sm:block">
              سجّل الآن
            </Link>
            <button ref={toggle} type="button" className="grid size-11 place-items-center rounded-full bg-white/10 lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "إغلاق القائمة" : "فتح القائمة"} onClick={() => setOpen((o) => !o)}>
              {open ? <X aria-hidden /> : <Menu aria-hidden />}
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" ref={panel} className="fixed inset-0 overflow-y-auto bg-[linear-gradient(160deg,#3b2a8c,#150f45_55%,#1d1a6e)] px-5 pb-10 pt-28 text-white lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <nav aria-label="قائمة الهاتف">
              <span aria-hidden className="drift bubble pointer-events-none left-4 top-32 size-20" />
              <span aria-hidden className="drift bubble pointer-events-none bottom-24 left-16 size-10 [animation-delay:-3s]" />
              <ul className="space-y-2">
                {[{ href: "/", label: "الرئيسية" }, ...navLinks, { href: "/contact", label: "سجّل الآن" }].map((l, i) => (
                  <motion.li key={l.href} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.04 }} whileTap={{ scale: 1.05 }}>
                    <Link href={l.href} onClick={() => setOpen(false)} aria-current={pathname === l.href ? "page" : undefined} className="glass block rounded-full px-6 py-3 font-display text-2xl font-bold aria-[current=page]:text-amber">
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <a href={phoneHref} className="mt-8 block text-lg underline underline-offset-4"><bdi dir="ltr">{site.phone}</bdi></a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
