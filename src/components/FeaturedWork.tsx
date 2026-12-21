import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./icons";
import { featuredProjects, type FeaturedProject } from "@/data/projects";
import ProjectVisual from "./visuals";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function FeaturedCard({ project, index }: { project: FeaturedProject; index: number }) {
  const flipped = index % 2 === 1;

  return (
    <Reveal>
      <article className="grid gap-8 border-t border-white/8 py-12 first:border-t-0 first:pt-0 md:py-16 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className={`lg:col-span-7 ${flipped ? "lg:order-2" : ""}`}>
          <ProjectVisual name={project.visual} />
        </div>

        <div className={`lg:col-span-5 ${flipped ? "lg:order-1 lg:pr-2" : "lg:pl-1"}`}>
          <div className="flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.16em]">
            <span className="text-amber">{project.index}</span>
            <span aria-hidden className="h-px w-5 bg-white/15" />
            <span className="text-faint">{project.category}</span>
          </div>

          <h3 className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 font-serif text-[2.5rem] leading-none tracking-[-0.015em] text-paper md:text-[3.05rem]">
            {project.title}
            {project.subtitle ? (
              <span className="rounded-full border border-amber/25 bg-amber/[0.06] px-2.5 py-1 font-sans text-[9.5px] font-medium uppercase tracking-[0.16em] text-amber-soft">
                {project.subtitle}
              </span>
            ) : null}
          </h3>

          <p className="mt-4 text-[1.05rem] font-medium leading-snug text-paper/90">
            {project.tagline}
          </p>
          <p className="mt-3 text-[14.5px] leading-relaxed text-mute">{project.description}</p>

          <ul className="mt-6 space-y-3">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3 text-[13.5px] leading-relaxed text-paper/80">
                <span
                  aria-hidden
                  className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-amber"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-x-5 gap-y-4 border-t border-white/8 pt-5">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group/link relative inline-flex items-center gap-2 text-sm font-medium text-paper transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-amber after:transition-transform after:duration-300 hover:text-amber hover:after:scale-x-100"
                >
                  {link.kind === "live" ? (
                    <ArrowUpRight size={15} aria-hidden className="text-amber" />
                  ) : (
                    <GithubIcon className="h-[15px] w-[15px] text-mute transition-colors group-hover/link:text-amber" />
                  )}
                  {link.label}
                </a>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/8 px-2 py-1 font-mono text-[8.5px] uppercase tracking-[0.11em] text-faint"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function FeaturedWork() {
  return (
    <section id="work" className="relative py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="Selected work"
            title={
              <>
                Systems built to be <em className="italic text-amber-gradient">used</em>.
              </>
            }
            description="Four products where the model is only half the story — payments, satellite pipelines, speaker diarization and hiring automation, each wired end to end."
          />
        </Reveal>

        <div className="mt-12 md:mt-16">
          {featuredProjects.map((project, index) => (
            <FeaturedCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
