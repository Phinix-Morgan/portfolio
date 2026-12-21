import ScaledCanvas from "./ScaledCanvas";
import VisualFrame from "./VisualFrame";

const probs = [
  { word: "small", p: ".41", h: "88%" },
  { word: "tiny", p: ".27", h: "58%" },
  { word: "little", p: ".18", h: "39%" },
  { word: "brave", p: ".09", h: "20%" },
];

export default function EllaVisual() {
  return (
    <VisualFrame label="ella studio" status="46.1M params">
      <ScaledCanvas width={640} height={400} className="bg-[#090b0f]">
        <div className="relative h-full w-full overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(85% 80% at 12% 100%, rgba(255,180,84,0.14), transparent 58%), radial-gradient(70% 60% at 100% 0%, rgba(124,196,250,0.09), transparent 60%)",
            }}
          />
          <div
            aria-hidden
            className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-amber/10 blur-3xl"
          />

          <div className="relative flex h-full flex-col gap-3 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 font-mono text-[8.5px] uppercase tracking-[0.16em] text-faint">
                <span className="h-1.5 w-1.5 rounded-full bg-amber anim-pulse-soft" />
                Ella · story studio
              </span>
              <div className="flex gap-1.5">
                {["temp 0.8", "top-p 0.95", "512 ctx"].map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[7.5px] text-faint"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.025] px-3 py-2">
              <span className="shrink-0 font-mono text-[8px] uppercase tracking-[0.14em] text-amber">
                Prompt
              </span>
              <p className="truncate text-[10.5px] text-paper/75">
                Once upon a time, a tiny dragon named Pim…
              </p>
            </div>

            <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-white/8 bg-[#080a0e]/85 p-5">
              <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-amber/25 bg-amber/[0.07] px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.13em] text-amber">
                <span className="h-1 w-1 rounded-full bg-amber anim-pulse-soft" />
                streaming · SSE
              </span>
              <p className="mt-5 max-w-[38ch] font-serif text-[22px] leading-[1.42] tracking-[-0.005em] text-paper/90">
                Once upon a time, in a forest of whispers, there lived a tiny dragon named
                Pim. Every morning, Pim practiced one small flame —{" "}
                <span className="anim-blink text-amber">▍</span>
              </p>
              <p className="mt-auto flex items-center gap-2 pt-3 font-mono text-[7.5px] uppercase tracking-[0.14em] text-faint">
                <span aria-hidden className="h-px w-5 bg-amber/50" />
                12 layers · 8 heads · RoPE · tied embeddings
              </p>
            </div>

            <div className="flex items-end justify-between gap-3">
              <div className="flex items-end gap-3.5">
                <span className="pb-0.5 font-mono text-[7px] uppercase tracking-[0.14em] text-faint">
                  next token
                </span>
                {probs.map((t) => (
                  <div key={t.word} className="flex flex-col items-center gap-1">
                    <div className="flex h-7 w-3 items-end">
                      <div
                        className="w-full rounded-t-[3px] bg-gradient-to-t from-amber/25 to-amber"
                        style={{ height: t.h }}
                      />
                    </div>
                    <span className="font-mono text-[7px] text-faint">
                      {t.word} <span className="text-amber-soft/90">{t.p}</span>
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex shrink-0 gap-1.5">
                <span className="rounded-full border border-amber/25 bg-amber/[0.07] px-2 py-0.5 font-mono text-[8px] text-amber-soft">
                  val 1.3406
                </span>
                <span className="rounded-full border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[8px] text-faint">
                  step 11,000
                </span>
              </div>
            </div>
          </div>
        </div>
      </ScaledCanvas>
    </VisualFrame>
  );
}
