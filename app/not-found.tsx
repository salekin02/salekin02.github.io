import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Not Found · Serajus Salekin",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main
      className="min-h-screen flex items-center justify-center"
      style={{
        backgroundImage: "radial-gradient(circle at 1px 1px,#141419 1px,transparent 0)",
        backgroundSize: "36px 36px",
      }}
    >
      <div className="w-full max-w-[560px] p-[30px]">
        <div className="bg-panel border border-line rounded-[12px] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-2 px-5 py-[15px] bg-panel-2 border-b border-line">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 font-mono text-[13px] text-muted-2">salekin@portfolio: ~</span>
          </div>
          <div className="px-6 pt-9 pb-10 sm:px-[38px] sm:pt-[38px] sm:pb-[44px] font-mono text-[14px] sm:text-[15px] leading-[2]">
            <div className="text-muted-2">
              <span className="text-accent">➜</span> ~ <span className="text-term-green">cd</span>{" "}
              <span className="text-[#cfcfd6]">$REQUESTED_PAGE</span>
            </div>
            <div className="text-[#ff7a72] text-[13.5px]">bash: cd: no such file or directory</div>
            <h1 className="font-sans text-ink-bright text-[64px] font-bold leading-none mt-[18px] mb-1.5 tracking-[-0.03em]">
              404
            </h1>
            <div className="text-[#a8a8b2] text-[15px]">
              This route doesn&apos;t render anything — let&apos;s get you home.
            </div>
            <div className="text-muted-2 mt-6">
              <span className="text-accent">➜</span> ~{" "}
              <span className="inline-block w-[9px] h-[19px] bg-accent align-middle animate-[blink_1.1s_step-end_infinite]" />
            </div>
          </div>
        </div>
        <div className="mt-[26px] font-mono text-[13.5px]">
          <a
            href="/"
            className="bg-accent text-bg px-6 py-[13px] rounded-lg font-bold no-underline transition-colors hover:bg-accent-hover"
          >
            cd ~ →
          </a>
        </div>
      </div>
    </main>
  );
}
