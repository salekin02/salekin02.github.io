"use client";

import { useEffect, useRef, useState } from "react";
import { runCommand, COMMANDS, type Line } from "@/lib/terminal";

const Arrow = () => <span className="text-accent">➜</span>;

function OutLine({ line }: { line: Line }) {
  const color = line.green
    ? "text-term-green"
    : line.accent
    ? "text-accent"
    : line.err
    ? "text-[#ff7a72]"
    : line.muted
    ? "text-muted-2"
    : "text-[#cfcfd6]";

  return (
    <div className="whitespace-pre-wrap break-words">
      {line.label && (
        <span className="inline-block text-accent align-top" style={{ width: `${line.lw ?? 13}ch` }}>
          {line.label}
        </span>
      )}
      {line.href ? (
        <a
          href={line.href}
          target="_blank"
          rel="noopener"
          className={`${color} underline decoration-dotted underline-offset-2 hover:text-accent`}
        >
          {line.text}
        </a>
      ) : (
        <span className={color}>{line.text}</span>
      )}
    </div>
  );
}

type Entry = { cmd: string; lines: Line[] };

export function Terminal() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [input, setInput] = useState("");

  const histRef = useRef<string[]>([]);
  const histIdx = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep the newest output in view as the conversation grows.
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [entries]);

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const value = input.trim();
    if (!value) return;

    const res = runCommand(value);
    histRef.current.push(value);
    histIdx.current = histRef.current.length;

    if (res.effect === "resume") window.open("/resume.pdf", "_blank", "noopener");
    if (res.effect === "clear") setEntries([]);
    else setEntries((prev) => [...prev, { cmd: value, lines: res.lines }]);

    setInput("");
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const hist = histRef.current;
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!hist.length) return;
      histIdx.current = Math.max(0, histIdx.current - 1);
      setInput(hist[histIdx.current] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!hist.length) return;
      histIdx.current = Math.min(hist.length, histIdx.current + 1);
      setInput(hist[histIdx.current] ?? "");
    } else if (e.key === "Tab") {
      e.preventDefault();
      const typed = input.trim().toLowerCase();
      if (!typed) return;
      const matches = COMMANDS.filter((c) => c.startsWith(typed));
      if (matches.length === 1) setInput(matches[0] + " ");
      else if (matches.length > 1)
        setEntries((prev) => [...prev, { cmd: input, lines: [{ text: matches.join("   "), muted: true }] }]);
    }
  };

  return (
    <div
      ref={scrollRef}
      onClick={() => inputRef.current?.focus()}
      className="px-6 pt-9 pb-7 sm:px-[38px] sm:pt-[40px] sm:pb-8 font-mono text-[13px] sm:text-[14px] leading-[1.9] min-h-[460px] max-h-[60vh] sm:max-h-[520px] overflow-y-auto cursor-text"
    >
      {/* boot output */}
      <div className="text-muted-2">
        <Arrow /> ~ <span className="text-term-green">whoami</span>
      </div>
      <h1 className="font-sans font-bold text-ink-bright text-[38px] min-[400px]:text-[44px] md:text-[62px] leading-[1.05] tracking-[-0.03em] mt-4 mb-2">
        Serajus Salekin
      </h1>
      <div className="text-[#a8a8b2] text-[15px]">
        Senior Software Engineer · Frontend / Full&nbsp;Stack
      </div>

      <div className="text-muted-2 mt-[26px]">
        <Arrow /> ~ <span className="text-term-green">cat</span> stack.txt
      </div>
      <div className="text-[#cfcfd6] mt-1">React · TypeScript · Next.js · Node.js · Express · MongoDB</div>

      <div className="text-muted-2 mt-[26px]">
        <Arrow /> ~ <span className="text-term-green">uptime</span>
      </div>
      <div className="text-[#cfcfd6] mt-1">5+ years shipping production apps</div>

      <div className="text-muted-2 mt-[26px]">
        <span className="text-[#6b6b75]">{"// "}</span>type a command or just ask a question — try{" "}
        <span className="text-term-green">help</span>
      </div>

      {/* command history */}
      {entries.map((en, i) => (
        <div key={i} className="mt-4">
          <div className="text-[#cfcfd6] break-words">
            <Arrow /> <span className="text-muted-2">~</span> {en.cmd}
          </div>
          {en.lines.length > 0 && (
            <div className="mt-1 space-y-[2px]">
              {en.lines.map((l, j) => (
                <OutLine key={j} line={l} />
              ))}
            </div>
          )}
        </div>
      ))}

      {/* live prompt */}
      <form onSubmit={submit} className="flex items-center mt-4">
        <Arrow />
        <span className="text-muted-2 px-[6px]">~</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          aria-label="Terminal — type a command or ask a question"
          placeholder="ask anything…"
          className="flex-1 min-w-0 bg-transparent border-0 outline-none text-ink caret-accent placeholder:text-muted-2"
        />
      </form>
    </div>
  );
}
