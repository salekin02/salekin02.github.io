import { experience, projects, skillGroups, awards } from "./data";
import { generateAnswer } from "./answers";

// A single rendered output line. `label` (if set) is printed in accent in a
// fixed `lw`-char column; `href` turns `text` into a link.
export type Line = {
  label?: string;
  lw?: number;
  text?: string;
  muted?: boolean;
  green?: boolean;
  accent?: boolean;
  err?: boolean;
  href?: string;
};

export type CommandResult = { lines: Line[]; effect?: "clear" | "resume" };

export const COMMAND_HELP: { cmd: string; desc: string }[] = [
  { cmd: "about", desc: "who is Serajus" },
  { cmd: "skills", desc: "tech stack & tools" },
  { cmd: "experience", desc: "work history" },
  { cmd: "projects", desc: "selected work" },
  { cmd: "awards", desc: "recognitions" },
  { cmd: "education", desc: "academic background" },
  { cmd: "contact", desc: "how to reach him" },
  { cmd: "resume", desc: "open the résumé PDF" },
  { cmd: "clear", desc: "clear the screen" },
  { cmd: "help", desc: "show this list" },
];

// Used for Tab-completion in the terminal UI.
export const COMMANDS = [
  ...COMMAND_HELP.map((c) => c.cmd),
  "whoami", "stack", "history", "work", "ls", "social", "links", "cv", "date", "echo",
];

const L = (text: string, extra: Partial<Line> = {}): Line => ({ text, ...extra });
const fromAnswer = (q: string): Line[] => generateAnswer(q).split("\n").map((t) => L(t));

function helpLines(): Line[] {
  return [
    L("Available commands", { green: true }),
    ...COMMAND_HELP.map((c) => ({ label: c.cmd, lw: 13, text: c.desc, muted: true })),
    L(""),
    L('…or just ask a question in plain English — e.g. "what’s his current role?"', { muted: true }),
  ];
}

function skillLines(): Line[] {
  return [
    L("// stack", { green: true }),
    ...skillGroups.map((g) => ({ label: g.label.replace("// ", ""), lw: 16, text: g.items.join(", ") })),
  ];
}

function expLines(): Line[] {
  const out: Line[] = [];
  experience.forEach((j, i) => {
    out.push(L(j.period, { accent: true }));
    out.push(L(`${j.title} · ${j.company}`));
    if (i < experience.length - 1) out.push(L(""));
  });
  return out;
}

function projectLines(): Line[] {
  const out: Line[] = [];
  projects.forEach((p, i) => {
    out.push(L(`▸ ${p.name}`, { accent: true }));
    out.push(L(p.description, { muted: true }));
    out.push(L(p.stack.join(" · "), { muted: true }));
    if (i < projects.length - 1) out.push(L(""));
  });
  return out;
}

function awardLines(): Line[] {
  return awards.map((a) => ({ label: a.year, lw: 6, text: `${a.title} · ${a.org}` }));
}

function eduLines(): Line[] {
  return [
    L("B.Sc. in Computer Science"),
    L("East West University, Dhaka", { muted: true }),
    L("2017 – 2021 · Teaching Assistant for CSE courses (2019–2020)", { muted: true }),
  ];
}

function contactLines(): Line[] {
  return [
    { label: "email", lw: 11, text: "salekin02@gmail.com", href: "mailto:salekin02@gmail.com" },
    { label: "linkedin", lw: 11, text: "linkedin.com/in/salekin02", href: "https://linkedin.com/in/salekin02" },
    { label: "github", lw: 11, text: "salekin02.github.io", href: "https://salekin02.github.io" },
    { label: "resume", lw: 11, text: "type 'resume' to open the PDF", muted: true },
  ];
}

const CAT: Record<string, string> = {
  "about.md": "about",
  "skills.json": "skills",
  "stack.txt": "skills",
  "experience.log": "experience",
  "awards.log": "awards",
  "education.log": "education",
};

export function runCommand(raw: string): CommandResult {
  const input = raw.trim();
  if (!input) return { lines: [] };

  const parts = input.split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const arg = parts.slice(1).join(" ");

  switch (cmd) {
    case "help":
    case "?":
    case "commands":
      return { lines: helpLines() };
    case "about":
    case "whoami":
    case "bio":
      return { lines: fromAnswer("about") };
    case "skills":
    case "stack":
    case "tech":
      return { lines: skillLines() };
    case "experience":
    case "history":
    case "work":
    case "jobs":
      return { lines: expLines() };
    case "projects":
    case "ls":
      return { lines: projectLines() };
    case "awards":
      return { lines: awardLines() };
    case "education":
    case "edu":
      return { lines: eduLines() };
    case "contact":
    case "social":
    case "links":
      return { lines: contactLines() };
    case "resume":
    case "cv":
      return { lines: [L("opening resume.pdf …", { muted: true })], effect: "resume" };
    case "clear":
    case "cls":
      return { lines: [], effect: "clear" };
    case "date":
      return { lines: [L(new Date().toString())] };
    case "echo":
      return { lines: [L(arg)] };
    case "sudo":
      return { lines: [L("nice try — you don’t have root on Serajus 😏", { muted: true })] };
    case "cat": {
      const target = CAT[arg.toLowerCase()];
      if (target) return runCommand(target);
      return { lines: [L(`cat: ${arg || "?"}: No such file. Try 'help'.`, { err: true })] };
    }
    default:
      // Not a command — treat the whole input as a natural-language question.
      return { lines: fromAnswer(input) };
  }
}
