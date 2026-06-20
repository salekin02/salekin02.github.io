import { Terminal } from "./Terminal";

function TrafficLights({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 px-5 py-[15px] bg-panel-2 border-b border-line">
      <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
      <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
      <span className="w-3 h-3 rounded-full bg-[#28c840]" />
      <span className="ml-3 font-mono text-[13px] text-muted-2">{title}</span>
    </div>
  );
}

export function Hero() {
  return (
    <header
      id="top"
      className="flex justify-center px-5 pt-[60px] pb-[80px] md:px-10 md:pt-[90px] md:pb-[110px]"
      style={{
        backgroundImage: "radial-gradient(circle at 1px 1px,#141419 1px,transparent 0)",
        backgroundSize: "36px 36px",
      }}
    >
      <div className="w-full max-w-[840px]">
        <div className="bg-panel border border-line rounded-[12px] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
          <TrafficLights title="salekin@portfolio: ~" />
          <Terminal />
        </div>

        <div className="flex flex-wrap gap-[14px] mt-[30px] font-mono text-[13.5px]">
          <a
            href="#projects"
            className="bg-accent text-bg font-bold px-6 py-[13px] rounded-lg no-underline transition-colors hover:bg-accent-hover"
          >
            View work →
          </a>
          <a
            href="#contact"
            className="border border-[#2a2a32] text-ink px-6 py-[13px] rounded-lg no-underline transition-colors hover:border-accent hover:text-accent"
          >
            Get in touch
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener"
            className="border border-[#2a2a32] text-muted px-6 py-[13px] rounded-lg no-underline transition-colors hover:border-accent hover:text-ink"
          >
            resume.pdf
          </a>
        </div>
      </div>
    </header>
  );
}
