import AnimatedSection from "../AnimatedSection";
import { portfolioData } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-24 max-w-6xl mx-auto px-6">
      <AnimatedSection>
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-primary text-sm">01.</span>
          <h2 className="text-3xl font-bold text-text-base">About Me</h2>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Text */}
          <div className="lg:col-span-3 space-y-5">
            {portfolioData.about.map((para, i) => (
              <p key={i} className="text-text-muted leading-relaxed text-base">
                {para}
              </p>
            ))}

            {/* Education */}
            <div className="mt-8 p-5 glass-card rounded-xl">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-primary-light" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
                <div>
                  <p className="text-text-base font-semibold">{portfolioData.education.degree}</p>
                  <p className="text-text-muted text-sm">{portfolioData.education.institution}, {portfolioData.education.location}</p>
                  <p className="text-text-dim text-xs font-mono mt-1">{portfolioData.education.period}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - avatar + skills snapshot */}
          <div className="lg:col-span-2 space-y-6">
            {/* Avatar placeholder */}
            <div className="relative group">
              <div className="w-full aspect-square max-w-xs mx-auto rounded-2xl bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/10 border border-border flex items-center justify-center glass-card overflow-hidden">
                <div className="text-center select-none">
                  <div className="text-8xl mb-3">👨‍💻</div>
                  <p className="text-text-dim text-sm font-mono">Serajus Salekin</p>
                  <p className="text-text-dim text-xs">Dhaka, Bangladesh</p>
                </div>
                {/* Corner accent */}
                <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-primary animate-pulse" />
                <div className="absolute bottom-4 left-4 w-2 h-2 rounded-full bg-secondary animate-pulse" style={{ animationDelay: "1s" }} />
              </div>
              {/* Decorative border */}
              <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-br from-primary/30 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur-sm" />
            </div>

            {/* Quick facts */}
            <div className="space-y-3">
              {[
                { icon: "📍", label: "Location", value: "Dhaka, Bangladesh" },
                { icon: "💼", label: "Status", value: "Open to opportunities" },
                { icon: "🎓", label: "Degree", value: "BSc in CSE" },
              ].map((fact) => (
                <div key={fact.label} className="flex items-center gap-3 glass-card rounded-xl p-3">
                  <span className="text-xl">{fact.icon}</span>
                  <div>
                    <p className="text-text-dim text-xs font-mono">{fact.label}</p>
                    <p className="text-text-base text-sm font-medium">{fact.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
