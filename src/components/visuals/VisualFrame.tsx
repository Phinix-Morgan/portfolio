import type { ReactNode } from "react";

type VisualFrameProps = {
  label: string;
  status?: string;
  children: ReactNode;
  className?: string;
};

export default function VisualFrame({
  label,
  status,
  children,
  className = "",
}: VisualFrameProps) {
  return (
    <div className={`group relative ${className}`}>
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-5 rounded-[36px] bg-[radial-gradient(closest-side,rgba(255,180,84,0.16),transparent)] opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
      />
      <div className="relative overflow-hidden rounded-[22px] border border-white/8 bg-[#090b0f] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.95)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
        <div className="flex items-center justify-between gap-3 border-b border-white/6 bg-white/[0.02] px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-3">
            <span aria-hidden className="flex shrink-0 gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/12" />
              <span className="h-2 w-2 rounded-full bg-white/12" />
              <span className="h-2 w-2 rounded-full bg-amber/60" />
            </span>
            <span className="truncate font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
              {label}
            </span>
          </div>
          {status ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.13em] text-mute">
              <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_8px_rgba(143,227,192,0.9)]" />
              {status}
            </span>
          ) : null}
        </div>
        <div className="relative">{children}</div>
      </div>
    </div>
  );
}
