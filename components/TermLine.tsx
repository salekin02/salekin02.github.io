// The recurring shell-prompt line used as a section eyebrow:
//   ➜ ~ <cmd> <arg>
export function TermLine({
  cmd,
  arg,
  className = "",
}: {
  cmd: string;
  arg?: string;
  className?: string;
}) {
  return (
    <div className={`font-mono text-[13px] text-muted-2 ${className}`}>
      <span className="text-accent">➜</span> ~ <span className="text-term-green">{cmd}</span>
      {arg ? <> {arg}</> : null}
    </div>
  );
}
