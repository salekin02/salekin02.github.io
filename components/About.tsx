import { TermLine } from "./TermLine";

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-sans text-[32px] font-bold text-accent">{value}</div>
      <div className="text-[12px] text-muted-2 mt-0.5">{label}</div>
    </div>
  );
}

export function About() {
  return (
    <section
      id="about"
      className="reveal scroll-mt-[90px] max-w-[1000px] mx-auto px-5 py-14 md:px-10 md:py-[90px]"
    >
      <TermLine cmd="cat" arg="about.md" className="mb-7" />
      <div className="grid md:grid-cols-[1fr_1.3fr] gap-[30px] md:gap-[54px] items-start">
        <h2 className="text-[30px] md:text-[38px] font-bold tracking-[-0.02em] leading-[1.15] m-0">
          Engineer, lead,
          <br />
          and team builder.
        </h2>
        <div>
          <p className="text-[18px] leading-[1.75] text-[#b8b8c0] m-0 mb-[18px]">
            I&apos;m a Senior Software Engineer based in Dhaka, with 5+ years building large-scale web
            applications across frontend and full-stack roles.
          </p>
          <p className="text-[18px] leading-[1.75] text-muted m-0">
            I&apos;ve grown from full-stack developer into a technical lead and Scrum Master — owning
            architecture decisions, code quality, and the mentoring that keeps teams shipping fast and
            reliably.
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-5 sm:gap-10 mt-9 font-mono">
            <Stat value="5+" label="years experience" />
            <Stat value="4" label="companies" />
            <Stat value="3" label="awards" />
          </div>
        </div>
      </div>
    </section>
  );
}
