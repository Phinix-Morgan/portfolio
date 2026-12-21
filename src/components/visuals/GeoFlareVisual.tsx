import ScaledCanvas from "./ScaledCanvas";
import VisualFrame from "./VisualFrame";

const hotspots = [
  { x: 112, y: 118, r: 3.2, tone: "#ffb454", delay: "0s" },
  { x: 204, y: 98, r: 2.6, tone: "#ff7a45", delay: "0.7s" },
  { x: 172, y: 164, r: 3.8, tone: "#ffb454", delay: "1.3s" },
  { x: 236, y: 190, r: 2.4, tone: "#ffd9a6", delay: "0.3s" },
  { x: 92, y: 194, r: 2.8, tone: "#ff7a45", delay: "1.8s" },
  { x: 146, y: 84, r: 2.2, tone: "#ffb454", delay: "2.1s" },
];

const features = [
  { label: "Brightness Δ", width: "78%", tone: "from-amber to-ember" },
  { label: "Land cover", width: "54%", tone: "from-sky/80 to-sky/40" },
  { label: "Confidence", width: "93%", tone: "from-amber-soft to-amber" },
];

export default function GeoFlareVisual() {
  return (
    <VisualFrame label="geoflare" status="risk engine">
      <ScaledCanvas width={640} height={400} className="bg-[#070b11]">
        <div className="relative h-full w-full overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(90% 80% at 28% 45%, rgba(32,86,130,0.35), transparent 62%), radial-gradient(70% 60% at 100% 0%, rgba(255,180,84,0.12), transparent 60%)",
            }}
          />
          <div aria-hidden className="grid-lines absolute inset-0 opacity-50" />

          <div className="relative flex h-full items-stretch gap-4 p-5">
            {/* globe */}
            <div className="relative flex-1">
              <div className="absolute left-0 top-0 z-10 flex gap-1.5">
                <span className="rounded-full border border-white/10 bg-black/40 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-sky/90 backdrop-blur">
                  NASA FIRMS · VIIRS
                </span>
                <span className="rounded-full border border-white/10 bg-black/40 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-faint backdrop-blur">
                  24h window
                </span>
              </div>

              <svg
                viewBox="0 0 340 340"
                className="absolute left-1/2 top-1/2 h-[120%] w-auto -translate-x-1/2 -translate-y-1/2"
                role="img"
                aria-label="Animated globe with pulsing thermal anomaly hotspots"
              >
                <defs>
                  <radialGradient id="globe-fill" cx="35%" cy="28%" r="80%">
                    <stop offset="0%" stopColor="#173a56" />
                    <stop offset="48%" stopColor="#0c2036" />
                    <stop offset="100%" stopColor="#060c15" />
                  </radialGradient>
                  <radialGradient id="globe-rim" cx="50%" cy="50%" r="50%">
                    <stop offset="80%" stopColor="rgba(124,196,250,0)" />
                    <stop offset="96%" stopColor="rgba(124,196,250,0.28)" />
                    <stop offset="100%" stopColor="rgba(124,196,250,0)" />
                  </radialGradient>
                  <clipPath id="globe-clip">
                    <circle cx="170" cy="170" r="116" />
                  </clipPath>
                </defs>

                <circle cx="170" cy="170" r="142" fill="none" stroke="rgba(243,239,230,0.12)" strokeDasharray="2 8" />
                <circle cx="170" cy="170" r="116" fill="url(#globe-fill)" />
                <circle cx="170" cy="170" r="116" fill="url(#globe-rim)" />

                <g clipPath="url(#globe-clip)" fill="none" stroke="rgba(124,196,250,0.2)" strokeWidth="0.8">
                  {[-78, -52, -26, 0, 26, 52, 78].map((rx) => (
                    <ellipse key={rx} cx="170" cy="170" rx={Math.abs(rx)} ry="116" />
                  ))}
                  {[-84, -56, -28, 0, 28, 56, 84].map((dy) => (
                    <ellipse key={dy} cx="170" cy={170 + dy} rx="116" ry="14" opacity={dy === 0 ? 0.9 : 0.55} />
                  ))}
                </g>

                <circle cx="170" cy="170" r="116" fill="none" stroke="rgba(124,196,250,0.3)" strokeWidth="1" />

                <path
                  d="M170 54 A116 116 0 0 1 170 286 A74 116 0 0 0 170 54 Z"
                  fill="rgba(0,0,0,0.35)"
                  clipPath="url(#globe-clip)"
                />

                {hotspots.map((h) => (
                  <g key={`${h.x}-${h.y}`}>
                    <circle cx={h.x} cy={h.y} r={h.r + 5} fill={h.tone} opacity="0.12" />
                    <circle cx={h.x} cy={h.y} r={h.r} fill={h.tone} />
                    <circle
                      cx={h.x}
                      cy={h.y}
                      r={h.r + 2}
                      fill="none"
                      stroke={h.tone}
                      strokeWidth="1"
                      style={{
                        transformBox: "fill-box",
                        transformOrigin: "center",
                        animation: `pulse-ring 2.8s ease-out ${h.delay} infinite`,
                      }}
                    />
                  </g>
                ))}

                <polyline
                  points="172,164 206,132 246,132"
                  fill="none"
                  stroke="rgba(255,217,166,0.55)"
                  strokeWidth="0.9"
                  strokeDasharray="2 3"
                />
                <text
                  x="250"
                  y="129"
                  fill="#ffd9a6"
                  fontSize="8.5"
                  style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                >
                  EVT-4F2
                </text>
                <text
                  x="250"
                  y="140"
                  fill="rgba(243,239,230,0.5)"
                  fontSize="7.5"
                  style={{ fontFamily: "var(--font-jetbrains-mono)" }}
                >
                  risk 0.82
                </text>
              </svg>

              <div className="absolute bottom-0 left-0 z-10 flex items-center gap-3 font-mono text-[8px] uppercase tracking-[0.12em] text-faint">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber" /> thermal anomaly
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember" /> high confidence
                </span>
              </div>
            </div>

            {/* side panel */}
            <div className="flex w-[236px] shrink-0 flex-col gap-2">
              <div className="rounded-2xl border border-white/8 bg-[#0b0d12]/85 p-3.5 backdrop-blur-sm">
                <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
                  Fire risk · region
                </span>
                <div className="mt-2 flex items-end justify-between gap-2">
                  <p className="font-serif text-[38px] leading-none text-paper">0.82</p>
                  <span className="mb-1 rounded-full border border-amber/30 bg-amber/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-amber">
                    High
                  </span>
                </div>
                <svg viewBox="0 0 120 40" className="mt-2 h-12 w-full" aria-hidden>
                  <defs>
                    <linearGradient id="risk-grad" x1="0" x2="1">
                      <stop offset="0%" stopColor="#8fe3c0" />
                      <stop offset="45%" stopColor="#ffb454" />
                      <stop offset="100%" stopColor="#ff7a45" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M8 34 A52 34 0 0 1 112 34"
                    fill="none"
                    stroke="rgba(243,239,230,0.09)"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8 34 A52 34 0 0 1 112 34"
                    fill="none"
                    stroke="url(#risk-grad)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray="1"
                    strokeDashoffset="0.18"
                  />
                </svg>
                <div className="mt-3 space-y-2 border-t border-white/6 pt-3">
                  {features.map((f) => (
                    <div key={f.label} className="flex items-center gap-2">
                      <span className="w-[80px] shrink-0 font-mono text-[7.5px] uppercase tracking-[0.1em] text-faint">
                        {f.label}
                      </span>
                      <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/8">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${f.tone}`}
                          style={{ width: f.width }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex min-h-0 flex-1 flex-col justify-center gap-2.5 rounded-2xl border border-white/8 bg-[#0b0d12]/85 p-4 backdrop-blur-sm">
                <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
                  Event feed
                </span>
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber anim-pulse-soft" />
                  <div className="min-w-0">
                    <p className="truncate font-mono text-[8.5px] text-paper/80">NEW · 28.61°N 77.21°E</p>
                    <p className="font-mono text-[7.5px] text-faint">VIIRS · 367 K · risk 0.82</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ember/80" />
                  <div className="min-w-0">
                    <p className="truncate font-mono text-[8.5px] text-paper/70">CLUSTER · 3 events</p>
                    <p className="font-mono text-[7.5px] text-faint">uncertainty 0.11</p>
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
