import AnimatedSection from "../AnimatedSection";
import { portfolioData } from "@/data/portfolio";

export default function Projects() {
  const featured = portfolioData.projects.filter((p) => p.featured);
  const others = portfolioData.projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 max-w-6xl mx-auto px-6">
      <AnimatedSection>
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-primary text-sm">03.</span>
          <h2 className="text-3xl font-bold text-text-base">Projects</h2>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </div>

        {/* Featured projects */}
        <div className="space-y-8 mb-16">
          {featured.map((project, i) => (
            <div
              key={project.id}
              className="group relative glass-card rounded-2xl p-6 md:p-8 hover:border-border-bright transition-all duration-300"
            >
              {/* Number accent */}
              <div className="absolute top-6 right-6 font-mono text-5xl font-black text-white/3 select-none">
                0{i + 1}
              </div>

              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                <div>
                  <p className="font-mono text-primary text-xs mb-1">Featured Project</p>
                  <h3 className="text-xl font-bold text-text-base group-hover:text-primary-light transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-text-dim text-sm">{project.subtitle}</p>
                </div>

                <div className="flex items-center gap-3 flex-shrink-0">
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-lg border border-border hover:border-border-bright flex items-center justify-center text-text-dim hover:text-primary-light transition-all hover:bg-primary-glow"
                      aria-label="GitHub"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                    </a>
                  )}
                  {project.links.npm && (
                    <a
                      href={project.links.npm}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-lg border border-border hover:border-border-bright flex items-center justify-center text-text-dim hover:text-primary-light transition-all hover:bg-primary-glow"
                      aria-label="npm"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M0 7.334v8h6.666v1.332H12v-1.332h12v-8H0zm6.666 6.664H5.334v-4H3.999v4H1.335V8.667h5.331v5.331zm4 0v1.336H8.001V8.667h5.334v5.332h-2.669v-.001zm12.001 0h-1.33v-4h-1.336v4h-1.335v-4h-1.33v4h-2.671V8.667h8.002v5.331z" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>

              <p className="text-text-muted text-sm leading-relaxed mb-5 max-w-2xl">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Other projects */}
        <div>
          <h3 className="text-lg font-semibold text-text-muted mb-6 font-mono">
            other noteworthy projects
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {others.map((project) => (
              <div
                key={project.id}
                className="group glass-card rounded-xl p-6 hover:border-border-bright transition-all duration-300 flex flex-col"
              >
                <div className="flex items-center justify-between mb-3">
                  <svg className="w-8 h-8 text-primary/50 group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                  </svg>
                  <div className="flex items-center gap-2">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-text-dim hover:text-primary-light transition-colors"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-base font-bold text-text-base group-hover:text-primary-light transition-colors mb-1">
                  {project.title}
                </h3>
                <p className="text-text-dim text-xs font-mono mb-3">{project.subtitle}</p>

                <p className="text-text-dim text-sm leading-relaxed flex-1 mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
