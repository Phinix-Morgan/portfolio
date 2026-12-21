import { certifications, timeline } from "@/data/site";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="shell">
        <div className="rule" />
        <div className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow flex items-center gap-3">
                <span className="text-faint">04</span>
                <span aria-hidden className="h-px w-6 bg-amber/60" />
                About
              </p>
              <h2 className="mt-5 font-serif text-[clamp(2.5rem,5vw,4.1rem)] leading-[0.98] tracking-[-0.015em] text-balance">
                Engineer by training,{" "}
                <em className="italic text-amber-gradient">builder</em> by obsession.
              </h2>

              <div className="mt-8 rounded-2xl border border-white/8 bg-white/[0.02] p-5">
                <p className="mono-label flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber anim-pulse-soft" />
                  Currently exploring
                </p>
                <p className="mt-2.5 text-[14px] leading-relaxed text-paper/85">
                  Object-centric world models, causal reasoning and 3D scene understanding.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <div className="space-y-5 text-[15.5px] leading-relaxed text-mute">
              <p>
                <span className="text-paper">I&apos;m Shivansh</span>, a B.Tech Computer Science
                student at Lovely Professional University (2024–present). Most of my time goes
                into the part of AI that&apos;s hardest to fake: building the model, the
                tokenizer and the training loop myself. That&apos;s how I ended up training
                40M+ parameter transformers on a 6 GB laptop GPU and a free Colab T4.
              </p>
              <p>
                Alongside research, I like shipping products people can actually click — a
                travel platform with real payments, a fire-risk dashboard fed by satellite
                data, a speaker-ID pipeline and a recruiting agent. If it has an API, a model
                and an interface, I&apos;ve probably tried to wire all three together.
              </p>
            </div>

            <div className="mt-10">
              <h3 className="mono-label">Education &amp; training</h3>
              <ol className="mt-4 border-t border-white/8">
                {timeline.map((entry) => (
                  <li
                    key={entry.title}
                    className="grid gap-1.5 border-b border-white/8 py-5 sm:grid-cols-[8.5rem_1fr] sm:gap-6"
                  >
                    <span className="pt-0.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-amber/90">
                      {entry.period}
                    </span>
                    <div>
                      <p className="text-[15px] font-medium text-paper">{entry.title}</p>
                      <p className="mt-0.5 text-[13px] text-mute">{entry.org}</p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-faint">
                        {entry.note}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8">
              <h3 className="mono-label">Certifications</h3>
              <div className="mt-3.5 flex flex-col gap-2.5">
                {certifications.map((cert) => (
                  <div
                    key={cert.name}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-[13.5px]"
                  >
                    <span className="text-paper/85">
                      {cert.name} <span className="text-faint">· {cert.issuer}</span>
                    </span>
                    <span className="font-mono text-[10px] text-faint">{cert.year}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
