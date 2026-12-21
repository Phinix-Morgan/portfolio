export default function HeroSpecimen() {
  return (
    <div className="relative mx-auto w-full max-w-[480px] lg:max-w-none">
      <div
        aria-hidden
        className="amber-glow pointer-events-none absolute -inset-x-14 -inset-y-16 opacity-70"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-5 rounded-[38px] border border-white/[0.05]"
      />

      <div className="relative">
        <div className="panel relative overflow-hidden rounded-[26px] p-2 shadow-[0_50px_120px_-40px_rgba(0,0,0,1)] backdrop-blur-xl">
          <div className="overflow-hidden rounded-[19px] border border-white/6 bg-[#080a0e]/95">
            {/* title bar */}
            <div className="flex items-center justify-between gap-3 border-b border-white/6 px-4 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span aria-hidden className="flex shrink-0 gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-white/12" />
                  <span className="h-2 w-2 rounded-full bg-white/12" />
                  <span className="h-2 w-2 rounded-full bg-amber/70" />
                </span>
                <span className="truncate font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
                  ella_best.pt
                </span>
              </div>
              <span className="shrink-0 rounded-full border border-amber/25 bg-amber/[0.07] px-2.5 py-1 font-mono text-[9px] tracking-[0.06em] text-amber-soft">
                val 1.3406
              </span>
            </div>

            <div className="px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-mute">
                  <span className="h-1.5 w-1.5 rounded-full bg-mint shadow-[0_0_10px_rgba(143,227,192,0.8)]" />
                  Training run · Ella
                </span>
                <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-faint">
                  46.1M GPT
                </span>
              </div>

              {/* loss curve */}
              <div className="mt-4 overflow-hidden rounded-2xl border border-white/8 bg-white/[0.02] p-3 sm:p-4">
                <div className="flex items-center justify-between font-mono text-[8.5px] uppercase tracking-[0.14em] text-faint">
                  <span>Validation loss</span>
                  <span className="text-mint">converging ↓</span>
                </div>
                <svg
                  viewBox="0 0 420 150"
                  className="mt-2 w-full"
                  role="img"
                  aria-label="Validation loss curve descending from above 5 to 1.3406 at step 11,000"
                >
                  <defs>
                    <linearGradient id="hero-loss-area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ffb454" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#ffb454" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="hero-loss-line" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#ffd9a6" />
                      <stop offset="100%" stopColor="#ff8a4c" />
                    </linearGradient>
                  </defs>
                  {[30, 68, 106].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="420"
                      y2={y}
                      stroke="rgba(243,239,230,0.06)"
                      strokeWidth="1"
                    />
                  ))}
                  {[105, 210, 315].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="0"
                      x2={x}
                      y2="150"
                      stroke="rgba(243,239,230,0.04)"
                      strokeWidth="1"
                    />
                  ))}
                  <path
                    d="M2 26 C 46 22, 60 66, 104 82 S 168 108, 214 118 S 300 132, 350 136 S 398 141, 416 143 L 416 150 L 2 150 Z"
                    fill="url(#hero-loss-area)"
                  />
                  <path
                    d="M2 26 C 46 22, 60 66, 104 82 S 168 108, 214 118 S 300 132, 350 136 S 398 141, 416 143"
                    fill="none"
                    stroke="url(#hero-loss-line)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    pathLength={1}
                    className="loss-path"
                  />
                  <circle
                    cx="416"
                    cy="143"
                    r="4"
                    fill="#ffd9a6"
                    stroke="#ffb454"
                    strokeOpacity="0.4"
                    strokeWidth="6"
                  />
                  <circle
                    cx="416"
                    cy="143"
                    r="6"
                    fill="none"
                    stroke="#ffb454"
                    strokeWidth="1.2"
                    style={{
                      transformBox: "fill-box",
                      transformOrigin: "center",
                      animation: "pulse-ring 2.6s ease-out 1.8s infinite",
                    }}
                  />
                </svg>
                <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.12em] text-faint">
                  <span>step 0</span>
                  <span>best checkpoint · step 11,000</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/6 pt-4">
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
                    Parameters
                  </p>
                  <p className="mt-1.5 font-serif text-[1.45rem] leading-none text-paper">46.1M</p>
                </div>
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
                    Depth · width
                  </p>
                  <p className="mt-1.5 font-serif text-[1.45rem] leading-none text-paper">
                    12L · 512d
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
                    Vocabulary
                  </p>
                  <p className="mt-1.5 font-serif text-[1.45rem] leading-none text-paper">16,384</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/6 px-4 py-3 font-mono text-[8.5px] text-faint">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-amber anim-pulse-soft" />
                PyTorch · CUDA · mixed precision
              </span>
              <span className="hidden sm:inline">RTX 3050 / Colab T4</span>
            </div>
          </div>
        </div>

        {/* floating chips */}
        <div className="panel anim-float absolute -top-11 left-4 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-2xl backdrop-blur-xl sm:flex">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-sky/10 font-mono text-[9px] font-semibold text-sky">
            BPE
          </span>
          <div>
            <p className="font-mono text-[9.5px] text-paper/90">tokenizer.json</p>
            <p className="font-mono text-[8px] text-faint">16,384 byte-level merges</p>
          </div>
        </div>

        <div className="panel anim-float absolute -bottom-9 -right-3 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-2xl backdrop-blur-xl [animation-delay:1.4s] sm:flex lg:-right-6">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-amber/12">
            <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-none stroke-amber">
              <path d="M2 8.5 5.6 5l2.7 2.6L11.5 4l2.5 2.4" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 12.5h12" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
            </svg>
          </span>
          <div>
            <p className="font-mono text-[9.5px] text-paper/90">Ella Studio</p>
            <p className="font-mono text-[8px] text-faint">FastAPI · SSE streaming</p>
          </div>
        </div>
      </div>
    </div>
  );
}
