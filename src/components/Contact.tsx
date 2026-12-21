import Link from "next/link";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { site } from "@/data/site";
import CopyEmailButton from "./CopyEmailButton";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden pb-16 pt-20 md:pb-24 md:pt-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-56 left-1/2 -z-10 h-[620px] w-[900px] -translate-x-1/2 rounded-full opacity-70 blur-2xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,170,70,0.2), rgba(255,122,69,0.06) 50%, transparent 75%)",
        }}
      />
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-60" />

      <div className="shell">
        <div className="rule" />
        <Reveal className="mt-10 md:mt-14">
          <p className="eyebrow flex items-center gap-3">
            <span className="text-faint">05</span>
            <span aria-hidden className="h-px w-6 bg-amber/60" />
            Contact
          </p>
          <h2 className="mt-6 font-serif text-[clamp(3rem,7.4vw,6.4rem)] leading-[0.92] tracking-[-0.025em] text-balance">
            Have an idea worth{" "}
            <em className="italic text-amber-gradient">building</em>?
          </h2>

          <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <p className="max-w-md text-[15.5px] leading-relaxed text-mute">
                I&apos;m always up for conversations about language models, applied ML and
                products with real users behind them. The fastest way to reach me is email.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={`mailto:${site.email}`} className="btn-primary">
                  <Mail size={16} aria-hidden />
                  Say hello
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                  aria-label="GitHub profile (opens in a new tab)"
                >
                  <GithubIcon className="h-[15px] w-[15px]" />
                  GitHub
                  <ArrowUpRight size={13} aria-hidden className="text-mute" />
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                  aria-label="LinkedIn profile (opens in a new tab)"
                >
                  <LinkedinIcon className="h-[15px] w-[15px]" />
                  LinkedIn
                  <ArrowUpRight size={13} aria-hidden className="text-mute" />
                </a>
              </div>
            </div>

            <div className="md:col-span-6 lg:pl-10">
              <div className="panel rounded-2xl p-4 sm:p-5">
                <p className="mono-label">Direct line</p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${site.email}`}
                    className="break-all font-serif text-[clamp(1.25rem,2.4vw,1.7rem)] leading-tight tracking-[-0.01em] text-paper transition-colors hover:text-amber"
                  >
                    {site.email}
                  </a>
                  <CopyEmailButton email={site.email} />
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
                  <span className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-faint">
                    <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_8px_rgba(143,227,192,0.8)]" />
                    {site.location} · IST · UTC +5:30
                  </span>
                  <Link
                    href={site.resume}
                    className="inline-flex items-center gap-1.5 text-[13px] text-mute transition-colors hover:text-amber"
                  >
                    <FileText size={13} aria-hidden />
                    Résumé
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
