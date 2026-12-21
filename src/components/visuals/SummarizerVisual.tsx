import ScaledCanvas from "./ScaledCanvas";
import VisualFrame from "./VisualFrame";

const attention = [
  0.18, 0.42, 0.75, 0.34, 0.22, 0.58, 0.92, 0.61, 0.28, 0.47, 0.83, 0.55,
  0.15, 0.36, 0.68, 0.9, 0.52, 0.31, 0.64, 0.86, 0.44, 0.21, 0.57, 0.38,
  0.24, 0.49, 0.71, 0.3,
];

const summaryPoints = [
  "Inflation eased for a third straight month.",
  "Markets closed higher across major indexes.",
  "Analysts expect the trend to hold.",
];

export default function SummarizerVisual() {
  return (
    <VisualFrame label="summarizer · 7.5M" status="1,024 ctx">
      <ScaledCanvas width={350} height={220} className="bg-[#090b0f]">
        <div className="relative h-full w-full overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(85% 80% at 100% 0%, rgba(255,180,84,0.12), transparent 55%), radial-gradient(70% 70% at 0% 100%, rgba(124,196,250,0.07), transparent 60%)",
            }}
          />

          <div className="relative flex h-full flex-col gap-2 p-3">
            <div className="grid min-h-0 flex-1 grid-cols-[1.12fr_auto_1fr] items-stretch gap-1.5">
              <div className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-white/8 bg-white/[0.025] p-2.5">
                <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-faint">
                  Article · 842 tokens
                </span>
                <p className="mt-1.5 font-serif text-[11.5px] leading-[1.2] text-paper/90">
                  Global markets rally as inflation cools for a third straight month
                </p>
                <div className="mt-2 space-y-1.5">
                  <div className="h-1 w-full rounded-full bg-white/8" />
                  <div className="h-1 w-[92%] rounded-full bg-white/8" />
                  <div className="h-1 w-[96%] rounded-full bg-white/8" />
                  <div className="h-1 w-[64%] rounded-full bg-white/8" />
                  <div className="h-1 w-[82%] rounded-full bg-white/8" />
                </div>
              </div>

              <div className="grid place-items-center">
                <span className="grid h-5 w-5 place-items-center rounded-full border border-amber/30 bg-amber/10 text-amber">
                  <svg aria-hidden viewBox="0 0 12 12" className="h-2.5 w-2.5 fill-none stroke-current">
                    <path d="M1.5 6h8M6.5 2.8 9.7 6 6.5 9.2" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>

              <div className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-amber/25 bg-amber/[0.055] p-2.5">
                <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-amber">
                  Generated highlights
                </span>
                <ul className="mt-1.5 space-y-1.5">
                  {summaryPoints.map((point) => (
                    <li key={point} className="flex gap-1.5">
                      <span className="mt-[4px] h-1 w-1 shrink-0 rotate-45 bg-amber" />
                      <span className="text-[9px] leading-[1.3] text-paper/85">{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-center gap-1.5 pt-1.5 font-mono text-[6.5px] text-amber-soft/70">
                  <span className="anim-blink">▍</span> decoding · max 192 tokens
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-white/8 bg-white/[0.02] px-2.5 py-2">
              <div className="flex items-center justify-between font-mono text-[7px] uppercase tracking-[0.12em] text-faint">
                <span>Cross-attention · 1,024 tokens</span>
                <span className="text-amber-soft/85">val 5.4895</span>
              </div>
              <div className="mt-1.5 flex h-3 items-stretch gap-[2px]">
                {attention.map((v, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-[1.5px]"
                    style={{
                      background: `rgba(255, 180, 84, ${0.1 + v * 0.72})`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </ScaledCanvas>
    </VisualFrame>
  );
}
