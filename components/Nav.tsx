"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "~/about" },
  { href: "#experience", label: "~/experience" },
  { href: "#projects", label: "~/work" },
  { href: "#skills", label: "~/skills" },
  { href: "#contact", label: "~/contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Close on Escape and lock background scroll while the overlay menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <nav className="sticky top-0 z-50 bg-[rgba(10,10,13,0.72)] backdrop-blur-md border-b border-[#16161b]">
      <div className="flex items-center justify-between px-5 py-[14px] md:px-10 md:py-[18px]">
        <a
          href="#top"
          onClick={close}
          className="font-mono text-[16px] font-bold tracking-[-0.02em] text-ink no-underline"
        >
          salekin<span className="text-accent">02</span>
        </a>

        {/* desktop links */}
        <div className="hidden min-[640px]:flex items-center gap-4 md:gap-[30px] font-mono text-[12px] md:text-[13px]">
          {links.slice(0, 4).map((l) => (
            <a key={l.href} href={l.href} className="text-muted no-underline transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
          <a href="#contact" className="text-ink no-underline transition-colors hover:text-accent">
            ~/contact
          </a>
        </div>

        {/* mobile menu toggle */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="relative z-50 min-[640px]:hidden flex flex-col justify-center items-center gap-[5px] w-9 h-9 -mr-1 rounded-md text-ink transition-colors hover:bg-[#1c1c22]"
        >
          <span
            className={`block w-[21px] h-[2px] rounded-full bg-current transition-transform duration-200 ${
              open ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`block w-[21px] h-[2px] rounded-full bg-current transition-transform duration-200 ${
              open ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* mobile overlay menu — absolute so it floats over content instead of pushing it */}
      {open && (
        <div className="min-[640px]:hidden">
          {/* dim backdrop below the bar; tap to close */}
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="absolute top-full left-0 right-0 h-screen z-30 bg-black/55"
          />
          {/* dropdown panel */}
          <div className="absolute top-full left-0 right-0 z-40 bg-[#0b0b0e] border-b border-[#16161b] shadow-[0_24px_50px_rgba(0,0,0,0.5)] px-5 py-2 flex flex-col font-mono text-[14px] animate-[fadeUp_0.18s_ease-out_both]">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={close}
                className="py-3 text-muted no-underline transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
