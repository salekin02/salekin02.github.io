import { EmailLink } from "./EmailLink";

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

export function Contact() {
  return (
    <section
      id="contact"
      className="reveal scroll-mt-[90px] max-w-[840px] mx-auto px-5 pt-12 pb-20 md:px-10 md:pt-[60px] md:pb-[110px]"
    >
      <div className="bg-panel border border-line rounded-[14px] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
        <TrafficLights title="contact — bash" />
        <div className="px-6 pt-9 pb-10 sm:px-[38px] sm:pt-[44px] sm:pb-[46px]">
          <div className="font-mono text-[14px] text-muted-2 mb-2">
            <span className="text-accent">➜</span> ~ <span className="text-term-green">./contact.sh</span>
          </div>
          <h2 className="text-[32px] md:text-[40px] font-bold tracking-[-0.03em] m-0 mb-3.5 leading-[1.1]">
            Let&apos;s build something.
          </h2>
          <p className="text-[17px] text-muted m-0 mb-8 leading-[1.6] max-w-[520px]">
            Open to senior frontend and full-stack roles. Reach out directly — or ask my AI assistant
            anything first.
          </p>
          <div className="flex flex-col gap-3 font-mono text-[12.5px] sm:text-[14.5px]">
            <EmailLink />
            <a
              href="https://linkedin.com/in/salekin02"
              target="_blank"
              rel="noopener"
              className="flex items-center justify-between bg-panel-2 border border-[#22222a] rounded-[9px] px-[18px] py-[15px] text-ink no-underline transition-colors hover:border-accent"
            >
              <span>
                <span className="text-muted-2">linkedin&nbsp;&nbsp;</span>/in/salekin02
              </span>
              <span className="text-accent">→</span>
            </a>
            <a
              href="https://salekin02.github.io"
              target="_blank"
              rel="noopener"
              className="flex items-center justify-between bg-panel-2 border border-[#22222a] rounded-[9px] px-[18px] py-[15px] text-ink no-underline transition-colors hover:border-accent"
            >
              <span>
                <span className="text-muted-2">github&nbsp;&nbsp;</span>salekin02.github.io
              </span>
              <span className="text-accent">→</span>
            </a>
          </div>
        </div>
      </div>
      <div className="text-center font-mono text-[12px] text-muted-3 mt-10">
        © 2026 Serajus Salekin · Dhaka, Bangladesh
      </div>
    </section>
  );
}
