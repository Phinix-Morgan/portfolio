import { labProjects, type LabProject } from "@/data/projects";
import ProjectVisual from "./visuals";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const spanClass: Record<LabProject["span"], string> = {
  7: "md:col-span-12 lg:col-span-7",
  5: "md:col-span-12 lg:col-span-5",
  4: "md:col-span-6 lg:col-span-4",
};

export default function LabGrid() {
  return (
    <section id="ml" className="relative py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-10 -z-10 h-[500px] w-[820px] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,170,70,0.12), transparent 72%)",
        }}
      />
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="ML from scratch"
            title={
              <>
                Models trained <em className="italic text-amber-gradient">token by token</em>.
              </>
            }
            description="No fine-tuning shortcuts — tokenizers, transformer blocks, training loops and evaluation built from zero on a 6 GB RTX 3050 and Colab T4 GPUs. Source and checkpoints available on request."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 md:mt-16 md:grid-cols-12">
          {labProjects.map((project, index) => (
            <Reveal
              key={project.slug}
              className={`${spanClass[project.span]} h-full`}
              delay={(index % 3) * 0.06}
            >
              <article className="group/card flex h-full flex-col">
                <ProjectVisual name={project.visual} />

                <div className="flex flex-1 flex-col px-0.5 pt-5 sm:pt-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-amber">
                      {project.category}
                    </span>
                    <span className="font-mono text-[10px] text-faint">
                      M.{String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-[2rem] leading-none tracking-[-0.01em] text-paper md:text-[2.25rem]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-mute">{project.blurb}</p>

                  <dl className="mt-5 grid grid-cols-3 gap-3 border-y border-white/8 py-4">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="flex flex-col-reverse gap-1.5">
                        <dt className="font-mono text-[8.5px] uppercase leading-tight tracking-[0.11em] text-faint">
                          {metric.label}
                        </dt>
                        <dd className="font-serif text-[1.5rem] leading-none tracking-[-0.01em] text-paper">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-4 font-mono text-[9.5px] leading-relaxed tracking-[0.02em] text-faint">
                    {project.spec}
                  </p>

                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {project.stack.map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
