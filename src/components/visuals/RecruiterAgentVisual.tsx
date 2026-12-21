import ScaledCanvas from "./ScaledCanvas";
import VisualFrame from "./VisualFrame";

export default function RecruiterAgentVisual() {
  return (
    <VisualFrame label="recruiter-agent" status="human in loop">
      <ScaledCanvas width={640} height={400} className="bg-[#090b0f]">
        <div className="relative h-full w-full overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(90% 80% at 85% 0%, rgba(255,180,84,0.13), transparent 55%), radial-gradient(70% 70% at 0% 100%, rgba(143,227,192,0.07), transparent 60%)",
            }}
          />
          <div aria-hidden className="dot-grid absolute inset-0 opacity-20" />

          <div className="relative flex h-full flex-col gap-3 p-5">
            {/* intake + score */}
            <div className="grid min-h-0 flex-[1.15] grid-cols-2 gap-3">
              <div className="flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/[0.025] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-amber">
                    01 · Intake
                  </span>
                  <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-none stroke-faint">
                    <rect x="2" y="3.5" width="12" height="9" rx="1.8" strokeWidth="1.2" />
                    <path d="m2.8 4.8 5.2 4 5.2-4" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="mt-2.5 space-y-2">
                  <div className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.03] px-2.5 py-2">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-amber/12 font-mono text-[7.5px] font-semibold text-amber">
                      PDF
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[10.5px] font-medium text-paper/90">resume_priya.pdf</p>
                      <p className="truncate font-mono text-[7.5px] text-faint">Gmail attachment · parsed</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-white/[0.03] px-2.5 py-2">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-sky/12 font-mono text-[7.5px] font-semibold text-sky">
                      DOC
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[10.5px] font-medium text-paper/90">application.docx</p>
                      <p className="truncate font-mono text-[7.5px] text-faint">public /apply form · parsed</p>
                    </div>
                  </div>
                </div>
                <div className="mt-auto flex items-center gap-1.5 pt-1.5 font-mono text-[7.5px] uppercase tracking-[0.1em] text-faint">
                  <span className="text-amber-soft">→</span> extracted text · Gmail OAuth / upload
                </div>
              </div>

              <div className="flex items-center gap-4 overflow-hidden rounded-2xl border border-white/8 bg-white/[0.025] p-4">
                <div className="relative shrink-0">
                  <svg
                    viewBox="0 0 100 100"
                    className="h-[88px] w-[88px]"
                    role="img"
                    aria-label="Gemini match score 78 out of 100"
                  >
                    <defs>
                      <linearGradient id="score-grad" x1="0" y1="1" x2="1" y2="0">
                        <stop offset="0%" stopColor="#ffd9a6" />
                        <stop offset="100%" stopColor="#ff7a45" />
                      </linearGradient>
                    </defs>
                    <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(243,239,230,0.08)" strokeWidth="7" />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="url(#score-grad)"
                      strokeWidth="7"
                      strokeLinecap="round"
                      pathLength={100}
                      strokeDasharray="78 22"
                      transform="rotate(-90 50 50)"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-serif text-[1.65rem] leading-none text-paper">78</span>
                    <span className="font-mono text-[7px] tracking-[0.08em] text-faint">/100</span>
                  </div>
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-amber">
                    02 · Gemini score
                  </span>
                  <p className="mt-1.5 font-serif text-[1.2rem] leading-tight text-paper">Strong match</p>
                  <p className="mt-1.5 font-mono text-[7.5px] leading-relaxed text-faint">
                    Python · FastAPI · PyTorch
                    <br />
                    evidence-backed reasoning
                  </p>
                  <div className="mt-2.5 flex items-center gap-1.5">
                    <span className="rounded-full bg-mint/10 px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-mint">
                      above 65
                    </span>
                    <span className="font-mono text-[7px] text-faint">→ review</span>
                  </div>
                </div>
              </div>
            </div>

            {/* queues */}
            <div className="grid min-h-0 flex-[0.85] grid-cols-2 gap-4 overflow-hidden rounded-2xl border border-white/8 bg-[#0b0d12]/80 p-4">
              <div className="flex min-w-0 flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                  <span className="truncate font-mono text-[8px] uppercase tracking-[0.14em] text-amber">
                    03 · Approved — pending
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2 rounded-lg border border-amber/20 bg-amber/[0.05] p-2">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-amber/15 font-mono text-[8px] font-semibold text-amber">
                    PS
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[10px] font-medium text-paper/90">Priya Sharma</p>
                    <p className="font-mono text-[7.5px] text-faint">score 78 · awaiting click</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-amber px-2 py-1 font-mono text-[7.5px] font-semibold text-ink">
                    Approve
                  </span>
                </div>
                <p className="mt-2 font-mono text-[7px] leading-snug text-amber-soft/80">
                  Acceptance email is held until a human approves.
                </p>
              </div>

              <div className="flex min-w-0 flex-col border-l border-white/6 pl-4">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember/80" />
                  <span className="truncate font-mono text-[8px] uppercase tracking-[0.14em] text-mute">
                    Rejected — auto-sent
                  </span>
                </div>
                <div className="mt-2 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-white/6 bg-white/[0.02] px-2 py-1.5">
                    <span className="truncate text-[9.5px] text-mute">Arjun Kumar · 41</span>
                    <span className="shrink-0 font-mono text-[7px] uppercase tracking-[0.08em] text-faint">sent</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-white/6 bg-white/[0.02] px-2 py-1.5 opacity-70">
                    <span className="truncate text-[9.5px] text-mute">Neha Rao · 52</span>
                    <span className="shrink-0 font-mono text-[7px] uppercase tracking-[0.08em] text-faint">sent</span>
                  </div>
                </div>
                <p className="mt-auto pt-2 font-mono text-[7px] leading-snug text-faint">
                  Below threshold → email sent automatically.
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScaledCanvas>
    </VisualFrame>
  );
}
