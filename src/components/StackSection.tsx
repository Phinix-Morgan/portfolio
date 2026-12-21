import { marqueeItems, stackGroups } from "@/data/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function StackSection() {
  return (
    <section id="stack" className="relative py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Toolkit"
            title={
              <>
                From training loop to{" "}
                <em className="italic text-amber-gradient">production</em>.
              </>
            }
            description="Libraries I reach for when training a model, querying a database or shipping an interface — used across the projects above."
          />
        </Reveal>

        <Reveal className="mt-12 md:mt-16">
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {stackGroups.map((group, groupIndex) => (
              <div key={group.label}>
                <div className="flex items-center gap-2.5 border-b border-white/12 pb-3">
                  <span className="font-mono text-[9px] text-faint">
                    0{groupIndex + 1}
                  </span>
                  <h3 className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-amber">
                    {group.label}
                  </h3>
                </div>
                <ul>
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="group flex items-center justify-between gap-2 border-b border-white/6 py-2.5 text-[14.5px] text-paper/85 transition-colors hover:text-amber"
                    >
                      <span>{item}</span>
                      <span
                        aria-hidden
                        className="h-1 w-1 rotate-45 bg-amber/0 transition-colors group-hover:bg-amber"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <div
        aria-hidden
        className="marquee-mask mt-16 overflow-hidden border-y border-white/8 py-5 md:mt-20"
      >
        <div className="anim-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-8">
              {marqueeItems.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className="flex items-center gap-8 font-serif text-[1.55rem] italic leading-none text-paper/70"
                >
                  {item}
                  <span className="inline-block h-1.5 w-1.5 rotate-45 bg-amber/60" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
