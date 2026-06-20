import { TermLine } from "./TermLine";
import { awards } from "@/lib/data";

export function AwardsEducation() {
  return (
    <section className="reveal scroll-mt-[90px] max-w-[1000px] mx-auto px-5 pt-12 pb-16 md:px-10 md:pt-[60px] md:pb-[90px]">
      <div className="grid md:grid-cols-2 gap-[30px] md:gap-[54px]">
        <div>
          <TermLine cmd="cat" arg="awards.log" className="mb-3.5" />
          <h2 className="text-[28px] font-bold tracking-[-0.02em] mt-0 mb-[26px]">Awards</h2>
          <div className="flex flex-col gap-[18px]">
            {awards.map((a) => (
              <div key={a.title} className="flex gap-4 items-baseline">
                <span className="font-mono text-[13px] text-accent flex-none w-[46px]">{a.year}</span>
                <div>
                  <div className="text-[16px] font-semibold">{a.title}</div>
                  <div className="text-[13px] text-muted-2">{a.org}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <TermLine cmd="cat" arg="education.log" className="mb-3.5" />
          <h2 className="text-[28px] font-bold tracking-[-0.02em] mt-0 mb-[26px]">Education</h2>
          <div className="bg-panel border border-line rounded-[12px] p-6">
            <div className="font-mono text-[12px] text-accent mb-2">2017 — 2021</div>
            <div className="text-[18px] font-semibold">B.Sc. in Computer Science</div>
            <div className="text-[14px] text-muted mt-[3px]">East West University, Dhaka</div>
            <div className="text-[13.5px] text-muted-2 mt-3.5 leading-[1.6]">
              Also served as a Teaching Assistant for CSE courses, labs, and student projects
              (2019–2020).
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
