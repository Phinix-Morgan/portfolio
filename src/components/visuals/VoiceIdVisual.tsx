import ScaledCanvas from "./ScaledCanvas";
import VisualFrame from "./VisualFrame";

const bars = [5, 9, 14, 8, 18, 11, 6, 20, 14, 9, 16, 22, 12, 7, 19, 13, 8, 17, 10, 6, 15, 21, 9, 12, 18, 7, 11, 16, 8, 5, 13, 19, 10, 6, 14, 9, 7, 12, 5, 8];

const pipeline = ["VAD", "Diarize", "ECAPA-TDNN", "Gemini ASR", "Align"];

export default function VoiceIdVisual() {
  return (
    <VisualFrame label="voice-id · speakers" status="live demo">
      <ScaledCanvas width={640} height={400} className="bg-[#090b0f]">
        <div className="relative h-full w-full overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(90% 70% at 18% 0%, rgba(255,180,84,0.13), transparent 55%), radial-gradient(80% 80% at 100% 100%, rgba(124,196,250,0.1), transparent 60%)",
            }}
          />

          <div className="relative flex h-full flex-col gap-3 p-4">
            {/* player */}
            <div className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.025] px-3 py-2.5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-amber shadow-[0_0_24px_-4px_rgba(255,180,84,0.6)]">
                <svg aria-hidden viewBox="0 0 12 12" className="ml-0.5 h-3 w-3 fill-ink">
                  <path d="M2.5 1.2v9.6L10.6 6z" />
                </svg>
              </span>
              <div className="relative flex h-8 flex-1 items-center gap-[2px] overflow-hidden">
                {bars.map((h, i) => {
                  const active = i >= 9 && i < 22;
                  return (
                    <span
                      key={i}
                      className={`w-[2.5px] shrink-0 rounded-full ${active ? "bg-amber" : "bg-white/18"}`}
                      style={{ height: `${h + 4}px` }}
                    />
                  );
                })}
                <span className="absolute inset-y-0 left-[55%] w-px bg-amber-soft/80" />
              </div>
              <span className="shrink-0 font-mono text-[8.5px] tracking-[0.08em] text-faint">
                00:41 / 02:18
              </span>
            </div>

            <div className="grid min-h-0 flex-1 grid-cols-5 gap-3">
              {/* lanes + transcript */}
              <div className="col-span-3 flex min-h-0 flex-col gap-3">
                <div className="rounded-xl border border-white/8 bg-white/[0.025] p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
                      Diarization
                    </span>
                    <span className="font-mono text-[8px] text-faint">2 speakers</span>
                  </div>
                  <div className="mt-2 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="w-7 shrink-0 font-mono text-[7.5px] tracking-[0.06em] text-amber">SPK A</span>
                      <div className="relative h-3.5 flex-1 overflow-hidden rounded-[4px] bg-white/[0.04]">
                        <span className="absolute inset-y-0 left-0 w-[22%] rounded-[3px] bg-amber/75" />
                        <span className="absolute inset-y-0 left-[38%] w-[16%] rounded-[3px] bg-amber/75" />
                        <span className="absolute inset-y-0 left-[62%] w-[20%] rounded-[3px] bg-amber/75" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-7 shrink-0 font-mono text-[7.5px] tracking-[0.06em] text-sky">SPK B</span>
                      <div className="relative h-3.5 flex-1 overflow-hidden rounded-[4px] bg-white/[0.04]">
                        <span className="absolute inset-y-0 left-[24%] w-[12%] rounded-[3px] bg-sky/70" />
                        <span className="absolute inset-y-0 left-[56%] w-[4%] rounded-[3px] bg-sky/70" />
                        <span className="absolute inset-y-0 left-[84%] w-[12%] rounded-[3px] bg-sky/70" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="min-h-0 flex-1 rounded-xl border border-white/8 bg-white/[0.025] p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
                      Aligned transcript
                    </span>
                    <span className="font-mono text-[8px] text-faint">gemini · timestamped</span>
                  </div>
                  <div className="mt-3 space-y-3">
                    <div className="flex gap-2.5">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                      <div className="min-w-0">
                        <p className="font-mono text-[7.5px] uppercase tracking-[0.12em] text-amber/90">
                          Speaker A · 00:12
                        </p>
                        <p className="mt-0.5 text-[10.5px] leading-snug text-paper/80">
                          “Let’s walk through the pipeline before we record anything.”
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2.5">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sky" />
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 font-mono text-[7.5px] uppercase tracking-[0.12em] text-sky/90">
                          Speaker B · 00:17
                          <span className="rounded-full border border-mint/30 bg-mint/10 px-1.5 py-px text-[6.5px] text-mint">
                            new identity
                          </span>
                        </p>
                        <p className="mt-0.5 text-[10.5px] leading-snug text-paper/80">
                          “Sure — I’ll introduce myself and explain how we got here.”
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2.5">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                      <div className="min-w-0">
                        <p className="font-mono text-[7.5px] uppercase tracking-[0.12em] text-amber/90">
                          Speaker A · 00:23
                        </p>
                        <p className="mt-0.5 text-[10.5px] leading-snug text-paper/80">
                          “Every line stays tied to a voice, even the ones we’ve never heard.”
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* identities */}
              <div className="col-span-2 flex min-h-0 flex-col rounded-xl border border-white/8 bg-[#0b0d12]/85 p-3">
                <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
                  Identity match
                </span>
                <div className="mt-3 space-y-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-amber/40 bg-amber/15 font-mono text-[10px] font-semibold text-amber">
                      A
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10.5px] font-medium text-paper/90">Registered · Aarav</p>
                      <div className="mt-1.5 flex items-center gap-1.5">
                        <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/8">
                          <div className="h-full w-[94%] rounded-full bg-amber" />
                        </div>
                        <span className="font-mono text-[7.5px] text-amber-soft">0.94</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-sky/40 bg-sky/15 font-mono text-[10px] font-semibold text-sky">
                      B
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10.5px] font-medium text-paper/90">Unknown · clustered</p>
                      <div className="mt-1.5 flex items-center gap-1.5">
                        <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/8">
                          <div className="h-full w-[71%] rounded-full bg-sky" />
                        </div>
                        <span className="font-mono text-[7.5px] text-sky/90">cluster</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-lg border border-white/6 bg-white/[0.02] p-2.5">
                  <div className="flex items-center justify-between font-mono text-[7.5px] uppercase tracking-[0.12em] text-faint">
                    <span>Aligned turns</span>
                    <span className="text-mint">ready</span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-1 font-mono text-[7px] uppercase tracking-[0.06em] text-faint">
                    <span className="text-amber-soft">A</span>
                    <span>0:02–0:11</span>
                    <span className="text-faint/60">·</span>
                    <span className="text-sky">B</span>
                    <span>0:12–0:19</span>
                  </div>
                </div>

                <div className="mt-auto border-t border-white/6 pt-2.5">
                  <span className="font-mono text-[7.5px] uppercase tracking-[0.14em] text-faint">
                    Pipeline
                  </span>
                  <div className="mt-2 flex flex-wrap items-center gap-x-1 gap-y-1.5 font-mono text-[7px] text-mute/80">
                    {pipeline.map((step, i) => (
                      <span key={step} className="inline-flex items-center gap-1">
                        <span className={i <= 2 ? "text-amber-soft" : "text-mute/80"}>{step}</span>
                        {i < pipeline.length - 1 ? <span className="text-faint">→</span> : null}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScaledCanvas>
    </VisualFrame>
  );
}
