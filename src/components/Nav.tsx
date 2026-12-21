"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { site } from "@/data/site";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = site.nav
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? "border-b border-white/8 bg-ink/80 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-4 md:grid md:h-[72px] md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 justify-self-start"
          aria-label="Shivansh — home"
        >
          <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-gradient-to-br from-amber-soft to-amber font-serif text-[20px] leading-none text-ink shadow-[0_0_24px_-6px_rgba(255,180,84,0.65)] transition-transform duration-300 group-hover:-rotate-6">
            S
          </span>
          <span className="font-serif text-[1.3rem] leading-none tracking-[-0.01em] text-paper">
            Shivansh
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 rounded-full border border-white/8 bg-white/[0.025] p-1 md:flex"
        >
          {site.nav.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
                  isActive ? "text-paper" : "text-mute hover:text-paper"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/[0.07]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                ) : null}
                <span className="relative">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center justify-end gap-2 justify-self-end">
          <Link
            href={site.resume}
            className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-2 text-[12.5px] font-medium text-paper/90 transition-colors hover:border-amber/40 hover:text-amber sm:inline-flex"
          >
            <FileText size={13} aria-hidden />
            Résumé
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-paper transition-colors hover:border-amber/40 hover:text-amber md:hidden"
          >
            {open ? <X size={16} aria-hidden /> : <Menu size={16} aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/8 bg-ink/95 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile" className="shell flex flex-col py-4">
              {site.nav.map((item, i) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-white/6 py-3.5 last:border-0"
                >
                  <span className="font-serif text-2xl text-paper">{item.label}</span>
                  <span className="font-mono text-[10px] text-faint">0{i + 1}</span>
                </a>
              ))}
              <div className="mt-4 flex items-center gap-3">
                <Link
                  href={site.resume}
                  onClick={() => setOpen(false)}
                  className="btn-primary flex-1 py-3 text-sm"
                >
                  <FileText size={14} aria-hidden />
                  Résumé
                </Link>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost py-3 text-sm"
                >
                  GitHub
                  <ArrowUpRight size={14} aria-hidden />
                </a>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
