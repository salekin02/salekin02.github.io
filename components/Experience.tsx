import { TermLine } from "./TermLine";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section
      id="experience"
      className="reveal scroll-mt-[90px] max-w-[1000px] mx-auto px-5 pt-12 pb-16 md:px-10 md:pt-[60px] md:pb-[90px]"
    >
      <TermLine cmd="git" arg="log --experience" className="mb-3.5" />
      <h2 className="text-[28px] md:text-[34px] font-bold tracking-[-0.02em] mt-0 mb-[46px]">
        Experience
      </h2>

      <div className="relative pl-9">
        <div className="absolute left-[7px] top-2.5 bottom-2.5 w-0.5 bg-line" />

        {experience.map((job, i) => (
          <div key={job.company} className={i === experience.length - 1 ? "relative" : "relative mb-11"}>
            <div
              className={
                "absolute -left-9 top-[3px] w-4 h-4 rounded-full bg-bg " +
                (job.current
                  ? "border-2 border-accent shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-accent)_12%,transparent)]"
                  : "border-2 border-[#2a2a32]")
              }
            />
            <div
              className={
                "font-mono text-[12px] tracking-[0.04em] " +
                (job.current ? "text-accent" : "text-muted")
              }
            >
              {job.period}
            </div>
            <div className="text-[21px] font-semibold mt-1.5 mb-[3px]">
              {job.title} <span className="text-muted-2 font-normal">· {job.company}</span>
            </div>
            <div className="text-[15px] leading-[1.8] text-muted">{job.description}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
