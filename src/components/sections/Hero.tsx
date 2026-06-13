"use client";

import { useEffect, useState } from "react";

const roles = [
  "Senior Frontend Engineer",
  "Full Stack Developer",
  "React Specialist",
  "TypeScript Expert",
  "Tech Lead",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  const handleScrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 dot-grid opacity-40" />
      <div className="absolute inset-0 bg-gradient-mesh" />

      {/* Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "1.5s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24">
        <div
          className={`transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Greeting */}
          <p className="font-mono text-primary text-sm md:text-base mb-4 tracking-wider">
            Hi, my name is
          </p>

          {/* Name */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-text-base leading-none mb-3">
            Serajus
            <br />
            <span className="gradient-text">Salekin.</span>
          </h1>

          {/* Typewriter role */}
          <div className="flex items-center gap-2 mt-6 mb-8">
            <h2 className="text-2xl md:text-4xl font-bold text-text-muted">
              {displayed}
              <span className="inline-block w-0.5 h-8 bg-primary ml-1 animate-pulse" />
            </h2>
          </div>

          {/* Description */}
          <p className="text-text-muted text-base md:text-lg max-w-xl leading-relaxed mb-10">
            I build{" "}
            <span className="text-text-base font-medium">scalable web applications</span>{" "}
            with React & TypeScript. Currently at{" "}
            <a
              href="https://linkedin.com/in/salekin02"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-light hover:text-secondary transition-colors font-medium link-underline"
            >
              JustGo
            </a>{" "}
            as Senior Frontend Engineer.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => handleScrollTo("projects")}
              className="group flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary hover:bg-primary-light font-semibold text-white transition-all duration-200 glow-primary-sm hover:glow-primary"
            >
              View My Work
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>

            <button
              onClick={() => handleScrollTo("contact")}
              className="px-6 py-3.5 rounded-xl border border-border hover:border-border-bright text-text-muted hover:text-text-base font-semibold transition-all duration-200 hover:bg-white/5"
            >
              Contact Me
            </button>

            <a
              href="https://linkedin.com/in/salekin02"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-text-dim hover:text-primary-light font-mono text-sm transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-border">
            {[
              { value: "5+", label: "Years Experience" },
              { value: "10+", label: "Projects Shipped" },
              { value: "3", label: "Awards Won" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-black gradient-text-static">{stat.value}</p>
                <p className="text-text-dim text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
        <p className="text-text-dim text-xs font-mono">scroll</p>
        <svg className="w-4 h-4 text-text-dim" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
