import AnimatedSection from "../AnimatedSection";
import { portfolioData } from "@/data/portfolio";

export default function Awards() {
  return (
    <section id="awards" className="py-24 max-w-6xl mx-auto px-6">
      <AnimatedSection>
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-primary text-sm">05.</span>
          <h2 className="text-3xl font-bold text-text-base">Recognition</h2>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {portfolioData.awards.map((award, i) => (
            <div
              key={award.title}
              className="glass-card rounded-xl p-6 hover:border-border-bright transition-all duration-300 text-center group"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="text-4xl mb-4">{award.icon}</div>
              <h3 className="text-text-base font-bold text-base mb-1 group-hover:text-primary-light transition-colors">
                {award.title}
              </h3>
              <p className="text-text-muted text-sm">{award.org}</p>
              <p className="text-primary font-mono text-sm font-semibold mt-2">{award.year}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </section>
  );
}
