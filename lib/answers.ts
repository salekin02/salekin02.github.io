// Rule-based answer engine for the portfolio assistant.
//
// This is isolated from the UI on purpose: to make the chat "live" later
// (LinkedIn / GitHub / web RAG), swap `generateAnswer` for a fetch() to an
// API route — the ChatAssistant component doesn't need to change.

export const SUGGESTIONS = [
  "What's his current role?",
  "What's his tech stack?",
  "Tell me about his projects",
  "How can I contact him?",
];

export const GREETING =
  "Hi — I'm Serajus's AI assistant. Ask me anything about his experience, skills, projects, or how to get in touch.";

export function generateAnswer(q: string): string {
  const s = (q || "").toLowerCase();
  const has = (...ws: string[]) => ws.some((w) => s.includes(w));

  if (has("hi ", "hello", "hey", "salam", "assalam") && s.trim().length < 14)
    return "Hey! Ask me about Serajus's experience, skills, projects, education, or how to reach him.";
  if (has("current", "currently", "now", "present", "right now", "these days", "latest"))
    return "Serajus is currently a Senior Frontend Engineer at JustGo (since May 2026), where he maintains the application, shares ideas, and suggests better solutions as the team evolves its strategy.";
  if (has("roxnor"))
    return "At Roxnor (Jan 2025–Apr 2026) Serajus was the technical lead for the JavaScript team across multiple production projects — leading sprint planning, code reviews, and architecture decisions, and mentoring engineers on quality, performance, and scalability.";
  if (has("xpeed"))
    return "At XpeedStudio (2022–2024) Serajus led development of multiple large-scale web apps and acted as Scrum Master driving Agile execution, building scalable UIs with React, TypeScript, Redux Toolkit, and Ant Design. He won 'Teamwork Hero of the Year' (2024) and 'Talent of the Year' (2022) there.";
  if (has("techforing"))
    return "At TechForing (2021) Serajus worked as a full-stack developer with Django and React — building REST APIs, database models, responsive UIs, and handling deployment and server config.";
  if (has("justgo"))
    return "JustGo is Serajus's current role (Senior Frontend Engineer, since May 2026): maintaining the application, sharing ideas, and suggesting better solutions as a recent addition to the team.";
  if (has("experience", "work history", "career", "companies", "worked", "background", "jobs"))
    return "Serajus has 5+ years across 4 companies:\n• JustGo — Senior Frontend Engineer (2026–present)\n• Roxnor — Senior Software Engineer & JS tech lead (2025–2026)\n• XpeedStudio — Software Engineer & Scrum Master (2022–2024)\n• TechForing — Full-Stack Developer (2021)\nHe also TA'd CSE courses at East West University.";
  if (has("lead", "mentor", "manage", "scrum", "agile", "leadership", "team"))
    return "Serajus has strong leadership experience: technical lead for the JS team at Roxnor and Scrum Master at XpeedStudio. He regularly leads sprint planning, code reviews, and architecture decisions, and mentors other engineers.";
  if (has("react") && !has("project"))
    return "React is Serajus's primary framework — used across nearly every role, typically with TypeScript, plus Next.js for full-stack apps.";
  if (has("typescript"))
    return "TypeScript is central to Serajus's work, used across React/Next.js projects like Vloggly, YoSuite, and his Parallel Router npm package.";
  if (has("backend", "node", "express", "mongo", "api", "database", "server"))
    return "On the backend Serajus works with Node.js, Express.js, and MongoDB, and has built REST APIs (and Django APIs at TechForing). Projects like Vloggly and GetGenie use Express + Socket.io for real-time features.";
  if (has("skill", "tech", "stack", "technolog", "language", "framework", "tools"))
    return "Core stack:\n• Frontend: React, TypeScript, Next.js, Tailwind, Shadcn, Ant Design\n• State/data: Redux, Zustand, TanStack Query, React Hook Form\n• Backend: Node.js, Express.js, MongoDB\n• Quality/infra: Git, CI/CD, Jest, Playwright";
  if (has("parallel router"))
    return "Parallel Router is an npm package Serajus built for React that renders multiple routes' content on the same page. Built with React, TypeScript, and Vite.";
  if (has("vloggly"))
    return "Vloggly is a community web app — posts, real-time chat, payments, and tips, plus an agency portal for management. Built with Next.js, TypeScript, Tailwind, Zustand, Socket.io, and Express.js.";
  if (has("yosuite"))
    return "YoSuite is an all-in-one HR platform for employees, payroll, and talent acquisition. Built with React, TypeScript, Redux Toolkit, Ant Design, and Socket.io.";
  if (has("getgenie", "get genie"))
    return "GetGenie is an AI content-writing tool with built-in SEO analysis. Built with React, Ant Design, WordPress, Node.js, Express.js, and Socket.io.";
  if (has("schedule"))
    return "Class Schedule Maker generates all possible class combinations from selected courses and sections. Built with PHP, JavaScript, and Bootstrap.";
  if (has("project", "built", "made", "apps", "portfolio piece"))
    return "Some of Serajus's projects:\n• Parallel Router — npm package for React\n• Vloggly — community app (posts, chat, payments)\n• YoSuite — all-in-one HR platform\n• GetGenie — AI writing tool with SEO\n• Class Schedule Maker — course-combination generator\nAsk about any one of them!";
  if (has("education", "study", "degree", "university", "college", "graduate", "academic", "bsc", "cse"))
    return "Serajus earned a B.Sc. in Computer Science from East West University, Dhaka (2017–2021). He also served as a Teaching Assistant there for CSE courses and labs.";
  if (has("award", "achievement", "recognition", "honor", "scholarship", "won"))
    return "Awards:\n• Teamwork Hero of the Year — XpeedStudio, 2024\n• Talent of the Year — XpeedStudio, 2022\n• Medha Lalon Scholarship — East West University, 2019";
  if (has("contact", "email", "reach", "hire", "available", "hiring", "connect", "linkedin", "github", "get in touch", "message"))
    return "You can reach Serajus at:\n• Email: salekin02@gmail.com\n• LinkedIn: linkedin.com/in/salekin02\n• Site: salekin02.github.io\nHe's currently open to new opportunities!";
  if (has("location", "where", "based", "live", "country", "city", "dhaka", "bangladesh"))
    return "Serajus is based in Pallabi, Mirpur, Dhaka, Bangladesh.";
  if (has("how long", "how many year", "years of"))
    return "Serajus has around 5 years of professional software engineering experience (since 2021), progressing from full-stack developer to senior engineer and technical lead.";
  if (has("who", "about", "yourself", "introduce", "summary", "tell me"))
    return "Serajus Salekin is a Senior Software Engineer in Dhaka, Bangladesh, specializing in frontend and full-stack development. Over 5+ years he's grown into a technical lead and Scrum Master, building large-scale React/TypeScript applications and mentoring engineering teams.";

  return "I can answer questions about Serajus's experience, skills, projects, education, awards, and contact info — try 'What's his tech stack?' or 'Tell me about his projects.' (Live web, LinkedIn & GitHub search is coming soon.)";
}
