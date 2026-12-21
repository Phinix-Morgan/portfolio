import ScaledCanvas from "./ScaledCanvas";
import VisualFrame from "./VisualFrame";

const destinations = [
  { name: "Spiti Valley", price: "₹24,800", bg: "linear-gradient(135deg,#1d2a3f,#3d2c22)" },
  { name: "Meghalaya", price: "₹18,200", bg: "linear-gradient(135deg,#12302b,#1e3f36)" },
  { name: "Kerala", price: "₹15,900", bg: "linear-gradient(135deg,#1b2d24,#364a2d)" },
];

export default function DeepTravelVisual() {
  return (
    <VisualFrame label="hubsafari" status="in production">
      <ScaledCanvas width={640} height={400} className="bg-[#090b0f]">
        <div className="relative h-full w-full overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 90% at 10% 0%, rgba(255,180,84,0.15), transparent 55%), radial-gradient(90% 80% at 100% 100%, rgba(124,196,250,0.08), transparent 60%)",
            }}
          />
          <div aria-hidden className="dot-grid absolute inset-0 opacity-25" />

          <div className="relative grid h-full grid-cols-12 gap-3 p-5">
            {/* storefront */}
            <div className="col-span-7 flex flex-col rounded-2xl border border-white/8 bg-white/[0.025] p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-md bg-amber font-serif text-[13px] leading-none text-ink">
                    H
                  </span>
                  <span className="font-serif text-[15px] leading-none tracking-tight text-paper">
                    Hubsafari
                  </span>
                </div>
                <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-faint">
                  Explore · Trips · Sign in
                </span>
              </div>

              <div className="relative mt-3 flex-1 overflow-hidden rounded-xl border border-white/8">
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(150deg,#101a2c 0%,#2a2436 46%,#5c3827 100%)",
                  }}
                />
                <svg
                  aria-hidden
                  viewBox="0 0 400 180"
                  preserveAspectRatio="xMidYMax slice"
                  className="absolute inset-0 h-full w-full"
                >
                  <circle cx="304" cy="46" r="24" fill="#ffb454" opacity="0.55" />
                  <circle cx="304" cy="46" r="38" fill="#ffb454" opacity="0.12" />
                  <path
                    d="M0 180 L70 96 L118 138 L176 76 L240 150 L292 112 L340 150 L400 118 L400 180 Z"
                    fill="#0c1018"
                    opacity="0.75"
                  />
                  <path
                    d="M0 180 L54 132 L106 160 L168 118 L232 170 L300 140 L360 166 L400 150 L400 180 Z"
                    fill="#07090d"
                    opacity="0.94"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-amber-soft">
                    Featured expedition
                  </span>
                  <div className="mt-1 flex items-end justify-between gap-2">
                    <div>
                      <p className="font-serif text-[30px] leading-none text-paper">
                        Himalayan Circuit
                      </p>
                      <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-paper/60">
                        7 days · Manali → Spiti
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber px-2.5 py-1.5 text-[10px] font-medium text-ink">
                      Book seat →
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {destinations.map((d) => (
                  <div
                    key={d.name}
                    className="overflow-hidden rounded-lg border border-white/8 bg-white/[0.02]"
                  >
                    <div className="h-10" style={{ background: d.bg }} />
                    <div className="px-2 py-1">
                      <p className="truncate text-[9.5px] font-medium text-paper/85">{d.name}</p>
                      <p className="font-mono text-[8px] text-faint">{d.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* checkout + admin */}
            <div className="col-span-5 flex flex-col gap-3">
              <div className="flex flex-1 flex-col rounded-2xl border border-white/8 bg-[#0b0d12]/90 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-[8.5px] uppercase tracking-[0.16em] text-faint">
                    Booking · HS-2041
                  </span>
                  <span className="rounded-full bg-amber/12 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-amber">
                    Held
                  </span>
                </div>
                <p className="mt-2 font-serif text-[34px] leading-none text-paper">₹24,800</p>
                <div className="mt-3 space-y-1.5">
                  <div className="flex items-center justify-between text-[9.5px] text-mute">
                    <span>Seat hold</span>
                    <span className="font-mono text-amber-soft">09:42</span>
                  </div>
                  <div className="h-1 overflow-hidden rounded-full bg-white/8">
                    <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-amber to-ember" />
                  </div>
                </div>
                <div className="mt-3 space-y-1.5 border-t border-white/6 pt-2.5 font-mono text-[8.5px] text-faint">
                  <div className="flex justify-between">
                    <span>2 seats × ₹11,500</span>
                    <span className="text-paper/70">₹23,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST + fees</span>
                    <span className="text-paper/70">₹1,800</span>
                  </div>
                </div>
                <div className="mt-auto flex items-center gap-1.5 rounded-lg border border-mint/20 bg-mint/[0.06] px-2.5 py-1.5">
                  <svg aria-hidden viewBox="0 0 16 16" className="h-3 w-3 shrink-0 fill-none stroke-mint">
                    <circle cx="8" cy="8" r="6.5" strokeWidth="1.2" opacity="0.5" />
                    <path d="M5 8.2 7.1 10.3 11 6" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="truncate text-[9px] font-medium text-mint">Signature verified</span>
                  <span className="ml-auto font-mono text-[8px] text-mint/70">Razorpay</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/8 bg-white/[0.025] p-3">
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">Bookings</p>
                  <p className="mt-1 font-serif text-[1.35rem] leading-none text-paper">Live</p>
                  <p className="mt-1.5 font-mono text-[7.5px] leading-tight text-mint">
                    catalogue → seat → paid
                  </p>
                </div>
                <div className="rounded-xl border border-white/8 bg-white/[0.025] p-3">
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">Refunds</p>
                  <p className="mt-1 font-serif text-[1.35rem] leading-none text-paper">Auto</p>
                  <p className="mt-1.5 font-mono text-[7.5px] leading-tight text-amber-soft">
                    triggered on cancel
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScaledCanvas>
    </VisualFrame>
  );
}
