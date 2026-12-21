import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer>
      <div className="shell">
        <div className="rule" />
        <div className="flex flex-col gap-5 py-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-amber-soft to-amber font-serif text-[17px] leading-none text-ink">
              S
            </span>
            <span className="text-[13px] text-mute">
              Designed &amp; built by <span className="text-paper">Shivansh</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[9.5px] uppercase tracking-[0.13em] text-faint">
            <span>Next.js · Tailwind · Motion</span>
            <span className="hidden sm:inline">© 2026</span>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-mute transition-colors hover:text-amber"
            >
              Back to top
              <ArrowUp size={12} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
