import { TermLine } from "./TermLine";
import { skillGroups } from "@/lib/data";

export function Skills() {
  return (
    <section
      id="skills"
      className="reveal scroll-mt-[90px] max-w-[1000px] mx-auto px-5 pt-12 pb-16 md:px-10 md:pt-[60px] md:pb-[90px]"
    >
      <TermLine cmd="cat" arg="skills.json" className="mb-3.5" />
      <h2 className="text-[28px] md:text-[34px] font-bold tracking-[-0.02em] mt-0 mb-10">Toolbox</h2>

      <div className="grid gap-[18px] [grid-template-columns:repeat(auto-fit,minmax(230px,1fr))]">
        {skillGroups.map((g) => (
          <div key={g.label} className="bg-panel border border-line rounded-[12px] p-6">
            <div className="font-mono text-[12px] text-accent mb-4">{g.label}</div>
            <div className="flex flex-wrap gap-2 text-[14px] text-[#d8d8de]">
              {g.items.map((s) => (
                <span
                  key={s}
                  className="bg-[#16161b] border border-[#22222a] rounded-md px-3 py-1.5"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
