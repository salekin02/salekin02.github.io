"use client";

import { useEffect, useRef, useState } from "react";
import { generateAnswer, SUGGESTIONS, GREETING } from "@/lib/answers";

type Msg = { role: "user" | "assistant"; text: string };

// `text-accent` drives the glyph via currentColor, so the icon follows the
// single --color-accent token; the body fill stays panel-colored.
const RobotIcon = ({ size = 30 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="text-accent">
    <rect x="4" y="8" width="16" height="12" rx="3.5" fill="#0e0e12" stroke="currentColor" strokeWidth="1.7" />
    <circle cx="9" cy="14" r="1.7" fill="currentColor" />
    <circle cx="15" cy="14" r="1.7" fill="currentColor" />
    <line x1="12" y1="4" x2="12" y2="8" stroke="currentColor" strokeWidth="1.7" />
    <circle cx="12" cy="3" r="1.7" fill="currentColor" />
  </svg>
);

export function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ role: "assistant", text: GREETING }]);
  // The hero terminal already answers questions, so the floating button only
  // appears once the hero has scrolled out of view (ask-from-anywhere below).
  const [pastHero, setPastHero] = useState(false);

  const msgRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to newest message (mirrors componentDidUpdate in the original).
  useEffect(() => {
    if (msgRef.current) msgRef.current.scrollTop = msgRef.current.scrollHeight;
  }, [messages, typing, open]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [open]);

  // Reveal the floating button only after the hero has fully scrolled away.
  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) {
      setPastHero(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting),
      { threshold: 0 }
    );
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  const showFab = pastHero || open;

  const send = (text?: string) => {
    const t = (text ?? input).trim();
    if (!t || typing) return;
    const answer = generateAnswer(t);
    setMessages((m) => [...m, { role: "user", text: t }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { role: "assistant", text: answer }]);
    }, 600 + Math.random() * 500);
  };

  const showSuggestions = messages.length <= 1 && !typing;

  return (
    <>
      {open && (
        <div
          id="ai-panel"
          className="fixed right-3 left-3 sm:left-auto sm:right-[26px] bottom-[100px] z-[90] sm:w-[390px] max-w-[calc(100vw-36px)] h-[560px] max-h-[calc(100vh-130px)] bg-[#0c0c10] border border-line-2 rounded-2xl shadow-[0_24px_70px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden animate-[panelIn_0.26s_cubic-bezier(0.2,0.8,0.2,1)_both]"
        >
          {/* header */}
          <div className="flex items-center gap-3 px-[18px] py-4 bg-panel-2 border-b border-line">
            <div className="w-9 h-9 rounded-[10px] bg-accent/14 border border-accent/35 flex items-center justify-center flex-none">
              <RobotIcon size={20} />
            </div>
            <div className="flex-1">
              <div className="text-[14px] font-semibold text-ink">Ask about Serajus</div>
              <div className="font-mono text-[11px] text-term-green flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-term-green shadow-[0_0_7px_#5ec98a]" />
                AI assistant · online
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="bg-transparent border-0 text-muted-2 text-[22px] cursor-pointer leading-none px-2 py-1 rounded-md transition-colors hover:text-ink hover:bg-[#1c1c22]"
            >
              ×
            </button>
          </div>

          {/* messages */}
          <div ref={msgRef} className="flex-1 overflow-y-auto p-[18px] flex flex-col gap-3">
            {messages.map((m, i) => {
              const isUser = m.role === "user";
              return (
                <div key={i} className={isUser ? "flex justify-end" : "flex justify-start"}>
                  <div
                    className={
                      "max-w-[82%] px-3.5 py-[11px] text-[13.5px] leading-[1.55] whitespace-pre-wrap font-sans text-ink " +
                      (isUser
                        ? "bg-[#1c1c22] border border-[#2a2a32] rounded-[12px_12px_4px_12px]"
                        : "bg-accent/12 border border-accent/30 rounded-[12px_12px_12px_4px]")
                    }
                  >
                    {m.text}
                  </div>
                </div>
              );
            })}

            {typing && (
              <div className="flex justify-start">
                <div className="bg-accent/10 border border-accent/25 rounded-[12px_12px_12px_4px] px-4 py-[13px] flex gap-[5px]">
                  {[0, 0.18, 0.36].map((d) => (
                    <span
                      key={d}
                      className="w-[7px] h-[7px] rounded-full bg-accent"
                      style={{ animation: `dot 1.2s infinite ${d}s` }}
                    />
                  ))}
                </div>
              </div>
            )}

            {showSuggestions && (
              <div className="flex flex-wrap gap-2 mt-1">
                {SUGGESTIONS.map((label) => (
                  <button
                    key={label}
                    onClick={() => send(label)}
                    className="bg-panel-2 border border-line-2 text-[#b8b8c0] font-mono text-[12px] rounded-full px-[13px] py-[7px] cursor-pointer text-left transition-colors hover:border-accent hover:text-ink"
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* input */}
          <div className="p-3.5 border-t border-line bg-[#0c0c10]">
            <div className="flex gap-2 items-center">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    send();
                  }
                }}
                placeholder="Ask a question…"
                autoComplete="off"
                className="flex-1 bg-panel-2 border border-line-2 rounded-[10px] text-ink px-3.5 py-[11px] font-mono text-[13px] outline-none transition-colors focus:border-accent"
              />
              <button
                onClick={() => send()}
                aria-label="Send"
                className="flex-none w-[42px] h-[42px] border-0 rounded-[10px] bg-accent text-bg text-[18px] cursor-pointer flex items-center justify-center transition-colors hover:bg-accent-hover"
              >
                ↑
              </button>
            </div>
            <div className="font-mono text-[10px] text-muted-3 mt-[9px] text-center">
              answers from résumé · live RAG (LinkedIn · GitHub · web) coming soon
            </div>
          </div>
        </div>
      )}

      {/* floating button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close AI assistant" : "Ask AI about Serajus"}
        aria-hidden={!showFab}
        tabIndex={showFab ? 0 : -1}
        className={`fixed right-[26px] bottom-[26px] z-[91] w-[62px] h-[62px] rounded-full border border-[#2e2e38] bg-panel cursor-pointer flex items-center justify-center shadow-[0_10px_34px_color-mix(in_srgb,var(--color-accent)_40%,transparent)] animate-[floaty_3.4s_ease-in-out_infinite] transition-[opacity,border-color] duration-300 hover:border-accent ${
          showFab ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <span className="absolute -inset-px rounded-full border-2 border-accent animate-[ring_2.6s_ease-out_infinite] pointer-events-none" />
        {open ? <span className="text-ink text-[24px] leading-none">×</span> : <RobotIcon size={30} />}
      </button>
    </>
  );
}
