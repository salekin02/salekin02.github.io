"use client";

// Assembles the mailto target at click time to dodge naive scrapers.
export function EmailLink() {
  const open = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.href = "mailto:" + "salekin02" + "@" + "gmail.com";
  };

  return (
    <a
      href="#contact"
      onClick={open}
      className="flex items-center justify-between bg-panel-2 border border-[#22222a] rounded-[9px] px-[18px] py-[15px] text-ink no-underline cursor-pointer transition-colors hover:border-accent"
    >
      <span>
        <span className="text-muted-2">email&nbsp;&nbsp;</span>
        <span>salekin02</span>
        <span>@</span>
        <span>gmail</span>
        <span>.com</span>
      </span>
      <span className="text-accent">→</span>
    </a>
  );
}
