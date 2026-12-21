import ScaledCanvas from "./ScaledCanvas";
import VisualFrame from "./VisualFrame";

const stages = [
  { name: "Embedding", meta: "30k × 128" },
  { name: "Mean pool", meta: "masked" },
  { name: "MLP head", meta: "128 → 64 → 1" },
];

export default function ImdbVisual() {
  return (
    <VisualFrame label="imdb · classifier" status="89.03% acc">
      <ScaledCanvas width={350} height={220} className="bg-[#090b0f]">
        <div className="relative h-full w-full overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(85% 80% at 15% 0%, rgba(143,227,192,0.09), transparent 55%), radial-gradient(75% 70% at 100% 100%, rgba(255,180,84,0.1), transparent 60%)",
            }}
          />

          <div className="relative flex h-full flex-col gap-2 p-3">
            <div className="rounded-xl border border-white/8 bg-white/[0.025] p-3">
              <div className="flex items-center justify-between font-mono text-[7px] uppercase tracking-[0.14em] text-faint">
                <span>Review · test split</span>
                <span>49,582 samples</span>
              </div>
              <p className="mt-1.5 font-serif text-[12px] italic leading-[1.3] text-paper/90">
                “A quiet, devastating performance — the kind of film that stays with you for
                days.”
              </p>
              <p className="mt-1.5 font-mono text-[6.5px] text-faint">
                lowercase · 400-token sequence · vocab 30,002
              </p>
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1">
              {stages.map((s, i) => (
                <div key={s.name} className="contents">
                  <div className="rounded-lg border border-white/8 bg-white/[0.03] px-1.5 py-2 text-center">
                    <p className="truncate font-mono text-[7px] uppercase tracking-[0.08em] text-paper/85">
                      {s.name}
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[6.5px] text-faint">{s.meta}</p>
                  </div>
                  {i < stages.length - 1 ? (
                    <svg aria-hidden viewBox="0 0 10 10" className="h-2 w-2 fill-none stroke-amber/70">
                      <path d="M1.5 5h6M5.2 2.3 7.9 5 5.2 7.7" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : null}
                </div>
              ))}
            </div>

            <div className="mt-auto flex items-center justify-between gap-3 rounded-xl border border-mint/20 bg-mint/[0.05] px-3 py-2.5">
              <div className="min-w-0">
                <p className="font-mono text-[6.5px] uppercase tracking-[0.14em] text-faint">
                  Prediction
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[10px] font-medium text-mint">
                  positive
                  <span className="font-mono text-[7.5px] font-normal text-mint/70">0.97</span>
                </p>
              </div>
              <div className="h-7 w-px shrink-0 bg-white/8" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 font-mono text-[6.5px] uppercase tracking-[0.12em] text-faint">
                  <span>Test accuracy</span>
                  <span className="font-serif text-[13px] normal-case tracking-normal text-amber-soft">
                    89.03%
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/8">
                  <div className="h-full w-[89%] rounded-full bg-gradient-to-r from-amber-soft via-amber to-ember" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScaledCanvas>
    </VisualFrame>
  );
}
