import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
};

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div>
      <div className="rule" />
      <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-12 md:items-end md:gap-10">
        <div className="md:col-span-7">
          <p className="eyebrow flex items-center gap-3">
            <span className="text-faint">{index}</span>
            <span aria-hidden className="h-px w-6 bg-amber/60" />
            {eyebrow}
          </p>
          <h2 className="mt-5 font-serif text-[clamp(2.5rem,5.2vw,4.3rem)] leading-[0.98] tracking-[-0.015em] text-balance">
            {title}
          </h2>
        </div>
        {description ? (
          <div className="max-w-md text-[15px] leading-relaxed text-mute md:col-span-5 md:justify-self-end md:pb-1.5">
            {description}
          </div>
        ) : null}
      </div>
    </div>
  );
}
