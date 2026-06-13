export const portfolioData = {
  name: "Serajus Salekin",
  shortName: "Salekin",
  title: "Senior Software Engineer",
  subtitle: "Frontend / Full Stack",
  location: "Dhaka, Bangladesh",
  email: "salekin02@gmail.com",
  phone: "+8801927904143",
  linkedin: "https://linkedin.com/in/salekin02",
  github: "https://github.com/salekin02",
  website: "https://salekin02.github.io",

  about: [
    "Senior Software Engineer with 5+ years of experience building high-performance web applications. I specialize in React, TypeScript, and Next.js — crafting scalable UIs that thousands of users interact with daily.",
    "I've led JavaScript teams, driven Agile processes, and shipped production software across HR platforms, community apps, and AI writing tools. I care deeply about code quality, team mentorship, and creating products that are both fast and maintainable.",
    "When I'm not coding, I'm exploring new technologies and contributing to the developer community.",
  ],

  experience: [
    {
      id: "justgo",
      company: "JustGo",
      location: "Dhaka",
      role: "Senior Frontend Engineer",
      period: "May 2026 – Present",
      current: true,
      bullets: [
        "Maintain the existing app and migrate to a new architecture strategy.",
      ],
    },
    {
      id: "roxnor",
      company: "Roxnor",
      location: "Dhaka",
      role: "Senior Software Engineer",
      period: "Jan 2025 – Apr 2026",
      current: false,
      bullets: [
        "Technical lead for the JavaScript team across multiple production projects.",
        "Led sprint planning, code reviews, and architecture decisions.",
        "Mentored engineers and ensured code quality, performance, and scalability.",
      ],
    },
    {
      id: "xpeedstudio",
      company: "XpeedStudio",
      location: "Dhaka",
      role: "Software Engineer",
      period: "Jan 2022 – Dec 2024",
      current: false,
      bullets: [
        "Led development of multiple large-scale web applications.",
        "Acted as Scrum Master, driving Agile processes and sprint execution.",
        "Built scalable UIs using React, TypeScript, Redux Toolkit, and Ant Design.",
      ],
    },
    {
      id: "techforing",
      company: "TechForing Ltd.",
      location: "Dhaka",
      role: "Web Developer (Full Stack)",
      period: "Jun 2021 – Dec 2021",
      current: false,
      bullets: [
        "Developed full-stack features using Django and React.",
        "Built REST APIs, database models, and responsive user interfaces.",
        "Managed deployment and server-side configuration.",
      ],
    },
    {
      id: "ewu-ta",
      company: "East West University",
      location: "Dhaka",
      role: "Teaching Assistant",
      period: "Sep 2019 – May 2020",
      current: false,
      bullets: [
        "Assisted in CSE courses, labs, and student project guidance.",
        "Evaluated assignments and supported academic activities.",
      ],
    },
  ],

  skills: [
    {
      category: "Frontend",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI", "Ant Design"],
    },
    {
      category: "State & Data",
      items: ["Redux Toolkit", "Zustand", "TanStack Query", "React Hook Form"],
    },
    {
      category: "Backend",
      items: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Django"],
    },
    {
      category: "Testing & DevOps",
      items: ["Jest", "Playwright", "Git", "CI/CD", "Docker"],
    },
    {
      category: "Real-time",
      items: ["Socket.io", "WebSockets"],
    },
  ],

  projects: [
    {
      id: "parallel-router",
      title: "Parallel Router",
      subtitle: "npm package for React",
      description:
        "A package that allows multiple route contents to coexist on the same page in a React application — solving a complex navigation UX pattern.",
      tech: ["React", "TypeScript", "Vite", "npm"],
      links: {
        npm: "https://www.npmjs.com/",
        github: "https://github.com/salekin02",
      },
      featured: true,
    },
    {
      id: "vloggly",
      title: "Vloggly",
      subtitle: "Community Web App",
      description:
        "A communication-based web app where users can post, chat, make payments, and send tips. Includes an Agency portal for management.",
      tech: ["Next.js", "TypeScript", "Tailwind", "Zustand", "Socket.io", "Express.js"],
      links: {
        github: "https://github.com/salekin02",
      },
      featured: true,
    },
    {
      id: "yosuite",
      title: "YoSuite",
      subtitle: "HR Software Platform",
      description:
        "An all-in-one HR management platform to manage employees, payroll, talent acquisition, and more with real-time updates.",
      tech: ["React", "TypeScript", "Redux Toolkit", "Ant Design", "Socket.io"],
      links: {
        github: "https://github.com/salekin02",
      },
      featured: true,
    },
    {
      id: "getgenie",
      title: "GetGenie",
      subtitle: "AI Writer Tool",
      description:
        "AI content writer with integrated SEO analysis. Helps users create optimized content faster using AI-powered suggestions.",
      tech: ["React", "Ant Design", "WordPress", "Node.js", "Express.js", "Socket.io"],
      links: {
        github: "https://github.com/salekin02",
      },
      featured: false,
    },
    {
      id: "class-schedule",
      title: "Class Schedule Maker",
      subtitle: "Schedule Management App",
      description:
        "Generates all possible course/section combinations for university students to find conflict-free schedules automatically.",
      tech: ["PHP", "JavaScript", "Bootstrap"],
      links: {
        github: "https://github.com/salekin02",
      },
      featured: false,
    },
  ],

  awards: [
    {
      title: "Teamwork Hero of The Year",
      year: "2024",
      org: "XpeedStudio",
      icon: "🏆",
    },
    {
      title: "Talent of The Year",
      year: "2022",
      org: "XpeedStudio",
      icon: "⭐",
    },
    {
      title: "Medha Lalon Scholarship",
      year: "2019",
      org: "East West University",
      icon: "🎓",
    },
  ],

  education: {
    degree: "Bachelor of Science in CSE",
    institution: "East West University",
    location: "Dhaka",
    period: "Jan 2017 – Mar 2021",
  },
};
