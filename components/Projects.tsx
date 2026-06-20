import { TermLine } from "./TermLine";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <section
      id="projects"
      className="reveal scroll-mt-[90px] max-w-[1100px] mx-auto px-5 pt-12 pb-16 md:px-10 md:pt-[60px] md:pb-[90px]"
    >
      <TermLine cmd="ls" arg="./projects" className="mb-3.5" />
      <h2 className="text-[28px] md:text-[34px] font-bold tracking-[-0.02em] mt-0 mb-10">
        Built &amp; contributed to
      </h2>

      <div className="grid gap-5 [grid-template-columns:repeat(auto-fill,minmax(300px,1fr))] sm:[grid-template-columns:repeat(auto-fill,minmax(330px,1fr))]">
        {projects.map((p) => (
          <div
            key={p.name}
            className="group bg-panel border border-line rounded-[12px] p-7 transition-[transform,border-color] duration-[250ms] ease-out hover:-translate-y-1 hover:border-accent"
          >
            <div className="flex items-center justify-between mb-3.5">
              <span className="font-mono text-[11px] text-accent border border-accent/40 rounded-[5px] px-2 py-[3px]">
                {p.tag}
              </span>
              <span className="text-[#3a3a42] text-[18px]">↗</span>
            </div>
            <h3 className="text-[20px] font-semibold mt-0 mb-2">{p.name}</h3>
            <p className="text-[14.5px] leading-[1.65] text-muted mt-0 mb-[18px]">{p.description}</p>
            <div className="flex flex-wrap gap-[7px] font-mono text-[11px] text-[#9a9aa4]">
              {p.stack.map((t) => (
                <span key={t} className="bg-[#16161b] rounded-[5px] px-[9px] py-1">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
