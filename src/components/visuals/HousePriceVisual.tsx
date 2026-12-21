import ScaledCanvas from "./ScaledCanvas";
import VisualFrame from "./VisualFrame";

const points: [number, number][] = [
  [14, 76], [22, 70], [28, 66], [33, 62], [38, 60], [42, 54], [47, 56], [52, 48],
  [55, 44], [60, 46], [64, 38], [68, 40], [72, 34], [76, 30], [80, 32], [84, 24],
  [88, 26], [92, 20], [96, 18], [100, 14],
];

const netNodes: { x: number; ys: number[]; color: string }[] = [
  { x: 10, ys: [12, 20, 28, 36, 44, 52, 60], color: "#7cc4fa" },
  { x: 38, ys: [8, 16.5, 25, 33.5, 42, 50.5, 59, 67], color: "#ffd9a6" },
  { x: 66, ys: [14, 25, 36, 47, 58, 69], color: "#ffb454" },
  { x: 92, ys: [18, 31, 44, 57], color: "#ffb454" },
  { x: 118, ys: [39], color: "#ff7a45" },
];

export default function HousePriceVisual() {
  const netLines: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let i = 0; i < netNodes.length - 1; i++) {
    for (const y1 of netNodes[i].ys) {
      for (const y2 of netNodes[i + 1].ys) {
        netLines.push({ x1: netNodes[i].x, y1, x2: netNodes[i + 1].x, y2 });
      }
    }
  }

  return (
    <VisualFrame label="house price · mlp" status="3,137 params">
      <ScaledCanvas width={350} height={220} className="bg-[#090b0f]">
        <div className="relative h-full w-full overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(85% 80% at 85% 0%, rgba(255,180,84,0.12), transparent 55%), radial-gradient(70% 70% at 0% 100%, rgba(124,196,250,0.07), transparent 60%)",
            }}
          />

          <div className="relative flex h-full flex-col gap-2 p-3">
            <div className="grid min-h-0 flex-1 grid-cols-2 gap-2">
              <div className="flex flex-col rounded-xl border border-white/8 bg-white/[0.025] p-2.5">
                <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-faint">
                  Predicted vs actual
                </span>
                <svg viewBox="0 0 110 72" className="mt-1.5 min-h-0 w-full flex-1" aria-hidden>
                  <line x1="10" y1="66" x2="104" y2="66" stroke="rgba(243,239,230,0.14)" strokeWidth="1" />
                  <line x1="10" y1="66" x2="10" y2="6" stroke="rgba(243,239,230,0.14)" strokeWidth="1" />
                  <line x1="13" y1="64" x2="100" y2="8" stroke="rgba(243,239,230,0.25)" strokeWidth="1" strokeDasharray="2 3" />
                  {points.map(([x, y], i) => (
                    <circle key={i} cx={12 + x * 0.88} cy={4 + y * 0.74} r="2.1" fill="#ffb454" opacity={0.5 + (i % 4) * 0.13} />
                  ))}
                </svg>
                <div className="flex justify-between font-mono text-[6px] text-faint">
                  <span>actual →</span>
                  <span>fitted line</span>
                </div>
              </div>

              <div className="flex flex-col rounded-xl border border-white/8 bg-white/[0.025] p-2.5">
                <span className="font-mono text-[7px] uppercase tracking-[0.14em] text-faint">
                  MLP · 5 layers
                </span>
                <svg viewBox="0 0 128 76" className="mt-1.5 min-h-0 w-full flex-1" aria-hidden>
                  {netLines.map((l, i) => (
                    <line key={i} {...l} x1={l.x1 + 1} x2={l.x2 - 1} y1={l.y1 + 1} y2={l.y2 + 1} stroke="rgba(243,239,230,0.08)" strokeWidth="0.5" />
                  ))}
                  {netNodes.map((n, li) =>
                    n.ys.map((y, yi) => (
                      <circle key={`${li}-${yi}`} cx={n.x} cy={y + 1} r={li === 4 ? 3.2 : 2.2} fill={n.color} />
                    )),
                  )}
                </svg>
                <div className="flex justify-between font-mono text-[6.5px] text-faint">
                  <span>7</span>
                  <span>64</span>
                  <span>32</span>
                  <span>16</span>
                  <span className="text-amber-soft">1</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-lg border border-white/8 bg-white/[0.02] px-2.5 py-2">
              <div className="flex items-center gap-1.5 font-mono text-[7px] uppercase tracking-[0.1em] text-faint">
                <span className="rounded-full border border-white/8 px-1.5 py-0.5">MSE loss</span>
                <span className="rounded-full border border-white/8 px-1.5 py-0.5">Adam · 1e-3</span>
                <span className="rounded-full border border-white/8 px-1.5 py-0.5">100 epochs</span>
              </div>
              <span className="shrink-0 font-serif text-[11px] italic text-amber-soft/85">
                vs baselines
              </span>
            </div>
          </div>
        </div>
      </ScaledCanvas>
    </VisualFrame>
  );
}
