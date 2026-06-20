export type Experience = {
  period: string;
  title: string;
  company: string;
  description: string;
  current?: boolean;
};

export const experience: Experience[] = [
  {
    period: "MAY 2026 — PRESENT",
    title: "Senior Frontend Engineer",
    company: "JustGo",
    description:
      "Working as a senior frontend engineer — maintaining the application, sharing ideas, and suggesting better solutions as the team evolves its strategy.",
    current: true,
  },
  {
    period: "JAN 2025 — APR 2026",
    title: "Senior Software Engineer",
    company: "Roxnor",
    description:
      "Technical lead for the JavaScript team across multiple production projects. Led sprint planning, code reviews, and architecture decisions; mentored engineers and owned code quality, performance, and scalability.",
  },
  {
    period: "JAN 2022 — DEC 2024",
    title: "Software Engineer",
    company: "XpeedStudio",
    description:
      "Led development of multiple large-scale web apps. Acted as Scrum Master driving Agile processes and sprint execution. Built scalable UIs with React, TypeScript, Redux Toolkit, and Ant Design.",
  },
  {
    period: "JUN 2021 — DEC 2021",
    title: "Web Developer, Full Stack",
    company: "TechForing Ltd.",
    description:
      "Developed full-stack features with Django and React — building REST APIs, database models, responsive UIs, and handling deployment and server-side configuration.",
  },
  {
    period: "SEP 2019 — MAY 2020",
    title: "Teaching Assistant",
    company: "East West University",
    description:
      "Assisted in CSE courses, labs, and student project guidance; evaluated assignments and supported academic activities.",
  },
];

export type Project = {
  tag: string;
  name: string;
  description: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    tag: "npm package",
    name: "Parallel Router",
    description:
      "A React package that lets you render multiple routes' content on the same page.",
    stack: ["React", "TypeScript", "Vite"],
  },
  {
    tag: "web app",
    name: "Vloggly",
    description:
      "Community app with posts, real-time chat, payments & tips, plus an agency portal for management.",
    stack: ["Next.js", "Tailwind", "Zustand", "Socket.io"],
  },
  {
    tag: "platform",
    name: "YoSuite",
    description:
      "All-in-one HR platform for managing employees, payroll, and talent acquisition.",
    stack: ["React", "Redux Toolkit", "Ant Design"],
  },
  {
    tag: "ai tool",
    name: "GetGenie",
    description:
      "AI content-writing tool with built-in SEO analysis, integrated into WordPress.",
    stack: ["React", "WordPress", "Node.js", "Express"],
  },
  {
    tag: "utility",
    name: "Class Schedule Maker",
    description:
      "Generates all possible class combinations from selected courses and sections.",
    stack: ["PHP", "JavaScript", "Bootstrap"],
  },
];

export type SkillGroup = { label: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  { label: "// frontend", items: ["React", "TypeScript", "Next.js", "Tailwind", "Shadcn", "Ant Design"] },
  { label: "// state & data", items: ["Redux", "Zustand", "TanStack Query", "React Hook Form"] },
  { label: "// backend", items: ["Node.js", "Express.js", "MongoDB"] },
  { label: "// quality & infra", items: ["Git", "CI/CD", "Jest", "Playwright"] },
];

export type Award = { year: string; title: string; org: string };

export const awards: Award[] = [
  { year: "2024", title: "Teamwork Hero of the Year", org: "XpeedStudio" },
  { year: "2022", title: "Talent of the Year", org: "XpeedStudio" },
  { year: "2019", title: "Medha Lalon Scholarship", org: "East West University" },
];
