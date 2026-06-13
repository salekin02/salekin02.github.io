"use client";

import { useState } from "react";
import AnimatedSection from "../AnimatedSection";
import { portfolioData } from "@/data/portfolio";

export default function Experience() {
  const [active, setActive] = useState(0);
  const exp = portfolioData.experience;
  const current = exp[active];

  return (
    <section id="experience" className="py-24 max-w-6xl mx-auto px-6">
      <AnimatedSection>
        <div className="flex items-center gap-4 mb-12">
          <span className="font-mono text-primary text-sm">02.</span>
          <h2 className="text-3xl font-bold text-text-base">Experience</h2>
          <div className="flex-1 h-px bg-border max-w-xs" />
        </div>

        <div className="grid md:grid-cols-4 gap-0 md:gap-8">
          {/* Tab list */}
          <div className="md:col-span-1">
            <div className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-border mb-8 md:mb-0">
              {exp.map((job, i) => (
                <button
                  key={job.id}
                  onClick={() => setActive(i)}
                  className={`flex-shrink-0 relative text-left px-4 md:px-5 py-3 text-sm font-medium transition-all duration-200 whitespace-nowrap md:whitespace-normal ${
                    active === i
                      ? "text-primary-light bg-primary-glow"
                      : "text-text-dim hover:text-text-muted hover:bg-white/5"
                  }`}
                >
                  {active === i && (
                    <span className="absolute left-0 top-0 bottom-0 w-0.5 md:w-0.5 bg-primary" />
                  )}
                  <span className="block">{job.company}</span>
                  {job.current && (
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-primary mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                      now
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Tab panel */}
          <div className="md:col-span-3">
            <div key={current.id} className="animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-2">
                <h3 className="text-xl font-bold text-text-base">
                  {current.role}{" "}
                  <span className="text-primary-light">@ {current.company}</span>
                </h3>
                {current.current && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-mono flex-shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    Current
                  </span>
                )}
              </div>

              <p className="font-mono text-text-dim text-sm mb-6">
                {current.period} · {current.location}
              </p>

              <ul className="space-y-3">
                {current.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-3 text-text-muted">
                    <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-primary" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Timeline summary (mobile-friendly) */}
        <div className="mt-16 relative">
          <div className="hidden md:block absolute left-0 top-0 bottom-0 w-px bg-border ml-4" />
          <div className="space-y-2">
            {exp.map((job) => (
              <div key={job.id} className="hidden md:flex items-center gap-4">
                <div className="timeline-dot ml-0.5" />
                <span className="font-mono text-xs text-text-dim w-36 flex-shrink-0">
                  {job.period.split("–")[0].trim()}
                </span>
                <span className="text-text-muted text-sm">
                  <span className="font-medium text-text-base">{job.role}</span> at {job.company}
                </span>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </section>
  );
}
