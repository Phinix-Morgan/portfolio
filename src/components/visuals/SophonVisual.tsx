import ScaledCanvas from "./ScaledCanvas";
import VisualFrame from "./VisualFrame";

export default function SophonVisual() {
  return (
    <VisualFrame label="sophon · chat model" status="from zero">
      <ScaledCanvas width={448} height={280} className="bg-[#090b0f]">
        <div className="relative h-full w-full overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(85% 70% at 80% 10%, rgba(124,196,250,0.11), transparent 58%), radial-gradient(70% 70% at 0% 100%, rgba(255,180,84,0.11), transparent 60%)",
            }}
          />

          <div className="relative flex h-full flex-col gap-2.5 p-3.5">
            {/* loss chart */}
            <div className="flex h-[98px] shrink-0 flex-col overflow-hidden rounded-xl border border-white/8 bg-white/[0.025] p-2.5">
              <div className="flex shrink-0 items-center justify-between">
                <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
                  Training loss
                </span>
                <div className="flex items-center gap-2.5 font-mono text-[7px] text-faint">
                  <span className="flex items-center gap-1">
                    <span className="h-0.5 w-3 rounded-full bg-amber" /> train
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="h-0.5 w-3 rounded-full bg-sky/80" /> val
                  </span>
                </div>
              </div>
              <div className="mt-1.5 min-h-0 flex-1">
                <svg
                  viewBox="0 0 300 96"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                  aria-hidden
                >
                  {[24, 48, 72].map((y) => (
                    <line key={y} x1="0" y1={y} x2="300" y2={y} stroke="rgba(243,239,230,0.06)" strokeWidth="1" />
                  ))}
                  <path
                    d="M2 12 C 26 11, 34 34, 58 42 S 104 58, 140 66 S 210 78, 250 82 S 284 86, 298 87"
                    fill="none"
                    stroke="#7cc4fa"
                    strokeWidth="1.4"
                    strokeDasharray="3 4"
                    opacity="0.75"
                  />
                  <path
                    pathLength={1}
                    className="loss-path"
                    d="M2 8 C 24 7, 32 28, 54 36 S 98 52, 132 60 S 200 74, 244 79 S 282 83, 298 84"
                    fill="none"
                    stroke="#ffb454"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <circle cx="298" cy="84" r="2.6" fill="#ffd9a6" />
                </svg>
              </div>
            </div>

            {/* chat */}
            <div className="flex min-h-0 flex-1 flex-col rounded-xl border border-white/8 bg-[#080a0e]/80 p-2.5">
              <div className="flex shrink-0 items-center justify-between">
                <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
                  Chat UI
                </span>
                <span className="font-mono text-[7px] text-faint">
                  DailyDialog + PersonaChat
                </span>
              </div>
              <div className="flex min-h-0 flex-1 flex-col justify-end gap-1.5 pt-1.5">
                <div className="max-w-[82%] self-end rounded-2xl rounded-br-sm border border-amber/20 bg-amber/10 px-3 py-1.5 text-[10px] leading-snug text-amber-soft">
                  hey, how’s your day going?
                </div>
                <div className="max-w-[88%] self-start rounded-2xl rounded-bl-sm border border-white/8 bg-white/[0.045] px-3 py-1.5 text-[10px] leading-snug text-paper/85">
                  pretty good — I spent all week learning how people actually talk. how about
                  you?
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center justify-between font-mono text-[7.5px] text-faint">
              <span>16,002 BPE · 512 ctx · response masking · packing</span>
              <span className="text-amber-soft/80">4 notebooks</span>
            </div>
          </div>
        </div>
      </ScaledCanvas>
    </VisualFrame>
  );
}
