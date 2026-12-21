"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { heroStats, site } from "@/data/site";
import HeroSpecimen from "./HeroSpecimen";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.06 } },
  };

  const item: Variants = reduce
    ? {}
    : {
        hidden: { opacity: 0, y: 28 },
        show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
      };

  const visual: Variants = reduce
    ? {}
    : {
        hidden: { opacity: 0, y: 32, scale: 0.98 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 1.05, delay: 0.28, ease: EASE },
        },
      };

  return (
    <section id="top" className="relative isolate overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
      {/* atmosphere */}
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[620px] w-[620px] rounded-full opacity-70 blur-2xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,170,70,0.24), rgba(255,122,69,0.07) 50%, transparent 75%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-52 top-1/3 -z-10 h-[480px] w-[480px] rounded-full opacity-50 blur-2xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(124,196,250,0.14), transparent 70%)",
        }}
      />

      <div className="shell">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
          <motion.div
            className="lg:col-span-7"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.p variants={item} className="eyebrow flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-amber anim-pulse-soft" />
              AI / ML Engineer · Full-stack builder
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-6 font-serif text-[clamp(3.15rem,7.2vw,5.9rem)] leading-[0.93] tracking-[-0.025em] text-balance"
            >
              <span className="block">Language models</span>
              <span className="block">
                from <em className="italic text-amber-gradient">scratch</em>.
              </span>
              <span className="block text-paper/95">
                Products that <em className="italic text-amber-gradient">ship</em>.
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-7 max-w-[35rem] text-[1.02rem] leading-relaxed text-mute md:text-[1.08rem]"
            >
              I&apos;m <span className="font-medium text-paper">Shivansh</span> — a computer
              science undergrad who trains GPT-style language models in PyTorch and ships
              full-stack AI systems with FastAPI, React and Python.
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#work" className="btn-primary">
                Explore selected work
                <ArrowDown size={16} aria-hidden />
              </a>
              <a href={site.github} target="_blank" rel="noreferrer" className="btn-ghost">
                GitHub
                <ArrowUpRight size={15} aria-hidden />
              </a>
              <Link
                href={site.resume}
                className="ml-1 inline-flex items-center gap-2 text-sm text-mute transition-colors hover:text-amber"
              >
                <FileText size={14} aria-hidden />
                Résumé
              </Link>
            </motion.div>

            <motion.dl
              variants={item}
              className="mt-12 grid max-w-lg grid-cols-3 gap-5 border-t border-white/8 pt-7"
            >
              {heroStats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse gap-2">
                  <dt className="font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.13em] text-faint">
                    {stat.label}
                  </dt>
                  <dd className="font-serif text-[2rem] leading-none tracking-[-0.01em] text-paper md:text-[2.35rem]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          <motion.div className="lg:col-span-5" variants={visual} initial="hidden" animate="show">
            <HeroSpecimen />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
