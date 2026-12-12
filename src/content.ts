export type Project = {
  title: string;
  blurb: string;
  story?: string;
  stack: string[];
  year: string;
  links: { live?: string; source?: string };
  featured?: boolean;
  status?: string;
  demoNote?: string;
  image?: string;
  track: "Software & Enterprise Engineering" | "GenAI & AI Innovations";
  categories?: ("Frontend" | "Backend" | "Fullstack")[];
};

export type Article = {
  title: string;
  summary: string;
  date: string;
  readTime: string;
  url: string;
};

export type Job = {
  company: string;
  role: string;
  period: string;
  blurb: string;
  url?: string;
  id: string;
  location: string;
  technologies: string[];
  responsibilities: string[];
};

const username = "sujalkamble007";
const github = "https://github.com/" + username;
const leetcode = "https://leetcode.com/u/kamblesujal000/";
const codeforces = "https://codeforces.com/profile/kamblesujal0000";
const codechef = "https://www.codechef.com/users/kamblesujal00";
const leetcodeSolved = "657";
const email = "kamblesujal.work@gmail.com";

export const skillGroups: Record<string, string[]> = {
  Languages: ["Java", "Python", "JavaScript", "TypeScript", "SQL"],
  Frontend: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  Backend: ["Spring Boot", "FastAPI", "Node.js", "Express.js", "REST APIs", "JWT"],
  Databases: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "DynamoDB"],
  "DevOps & Tools": ["AWS", "Docker", "Jenkins", "Git", "GitHub", "Linux", "Postman", "JUnit", "Selenium"],
};

export const site = {
  name: "Sujal Kamble",
  firstName: "Sujal",
  initials: "SK",
  url: "https://sujal-kamble.me/",
  profileImages: ["/sujal.jpg", "/steve-jobs.webp"],
  profileImageAlt: ["Sujal Kamble", "Steve Jobs with the original Macintosh"],
  bannerImage: "/images/cover.jpg",
  role: "Software Engineer",
  headlines: ["Software Engineer", "Full Stack Developer", "GenAI Developer", "Backend Developer"],
  location: "Pune, India",
  timezone: "Asia/Kolkata",
  email,
  greeting: "Hey, I'm Sujal",
  tagline: "I build enterprise applications, backend services and AI tools.",
  about: [
    "Hey, I'm Sujal, a software engineer at Capgemini in Pune with a B.Tech in IT (First Class with Distinction) from PCCOE. I love building clean, modern applications and AI tools where thoughtful design, solid engineering, and the smallest details come together into products that are practical and satisfying to use.",
    "I spend most of my time in the terminal, an API client, or sketching out system flows. I learn backend from Java, Spring Boot, and FastAPI services to LangGraph agents and railway signalling APIs from my internships not because I shy away from the frontend, but because I enjoy making polished products actually hold up under the hood.",
    "I care about clean architecture, readable code, and tests that catch regressions before users do. Maintainability isn't optional, and I build my best work when I'm curious.",
  ],
  tldr: [
    "Backend · Java & Spring Boot",
    "Full stack · React & FastAPI",
    "GenAI · LangGraph & RAG",
    "Cloud · AWS & Docker",
  ],
  status: {
    available: false,
    availableText: "Software Engineer at Capgemini",
    nowLearning: "Distributed systems",
    nowBuilding: "Enterprise applications",
  },
  socials: {
    github,
    twitter: "https://x.com/kamble_sujal007",
    linkedin: "https://www.linkedin.com/in/sujalkamble007/",
    email: "mailto:" + email,
    resume: "/Sujal-Kamble.pdf",
    leetcode,
    codeforces,
    codechef,
  },
  // Public profile snapshot, 12 December 2026. LeetCode rounds the displayed rating.
  competitive: [
    { platform: "LeetCode", value: "1533", detail: "Contest rating", href: leetcode, note: "24 contests" },
    { platform: "LeetCode", value: leetcodeSolved, detail: "Problems solved", href: leetcode, note: "225 easy · 333 medium · 99 hard" },
    { platform: "CodeChef", value: "1131", detail: "1 star · Provisional", href: codechef, note: "31 solved · 4 rated contests" },
    { platform: "Codeforces", value: "363", detail: "Contest rating", href: codeforces, note: "Round 998 · Division 3" },
  ],
  experience: [
    {
      id: "capgemini",
      company: "Capgemini India",
      role: "Software Engineer",
      location: "Pune, India",
      period: "July 2026 – Present",
      blurb: "I’m training in enterprise application development within Capgemini’s Americas Business Unit.",
      technologies: ["Java", "Spring Boot", "REST APIs", "React", "SQL", "DBMS", "JUnit", "Git", "Jira"],
      responsibilities: [
        "Build REST APIs with Java and Spring Boot, work with SQL and database management systems, and develop interfaces with JavaScript, React, HTML and CSS.",
        "Write JUnit tests to check application behavior and catch regressions.",
        "Use Git and Jira to collaborate on changes, review code and track work in Agile sprints.",
      ],
    },
    {
      id: "knorr-bremse",
      company: "Knorr-Bremse Technology Center India",
      role: "Software Engineer Intern",
      location: "Pune, India",
      period: "March 2026 – July 2026",
      blurb: "I developed and maintained Node.js and Express.js services and REST APIs for railway signalling applications.",
      technologies: ["Node.js", "Express.js", "REST APIs", "Docker", "Ansible", "Microservices"],
      responsibilities: [
        "Updated APIs, debugged issues and integrated changes across four to five backend services.",
        "Moved Ansible automation into Docker images so deployments could run consistently without installing packages on each host.",
      ],
    },
    {
      id: "persistent",
      company: "Persistent Systems",
      role: "Software Engineering Intern (GenAI)",
      location: "Remote",
      period: "June 2025 – November 2025",
      blurb: "I designed a multi-agent system with LangGraph and Model Context Protocol (MCP) across FastAPI services.",
      technologies: ["LangGraph", "MCP", "Python", "FastAPI", "React", "Docker", "CI/CD"],
      responsibilities: [
        "Built React interfaces and Python REST APIs, tested the applications and deployed them with Docker.",
        "Set up continuous integration pipelines to build the applications, run tests and create Docker images automatically.",
      ],
    },
  ] as Job[],
  education: {
    degree: "B.Tech in Information Technology",
    distinction: "First Class with Distinction",
    college: "Pimpri Chinchwad College of Engineering, Pune",
    period: "2022–2026",
    leadership: "As secretary of the Microsoft Learn Student Chapter, I led the BlueBit hackathon for more than 650 participants.",
    schooling: [
      "HSC · Gayatri English Medium School and Jr College, Moshi · 2022 · 80.17%",
      "SSC · Priyadarshini English Medium School, Chakan · 2020 · 88%",
    ],
    recognition: [
      "Qualified GATE 2026 in Computer Science and Data Science & AI, with an all-India rank of 15,299 in DA.",
      "Ranked 525th worldwide in TCS CodeVita 2025.",
      "Selected for Amazon ML Summer School 2025 in the top 1% nationwide.",
      "Placed among the top 500 teams in the 2025 Amazon ML Challenge.",
    ],
    certifications: [
      "AWS Academy Cloud Foundations",
      "AWS Academy Machine Learning Foundations",
      "Full-Stack Web Development · Udemy",
      "JavaScript (Intermediate) · HackerRank",
    ],
  },
  contactTitle: "Let’s talk about your team.",
  contactIntro: "I build backend services and full-stack applications with Java and Python, including tools that use generative AI. If you’re hiring, I’d love to hear about the role, the team and the problem you’re solving.",
  projectIntro: "Enterprise software and generative AI applications, from Spring Boot services to document search and multi-agent workflows.",
  projects: [
    {
      title: "EcoRecycle Platform",
      track: "Software & Enterprise Engineering",
      blurb: "A recycling portal where people schedule doorstep e-waste pickups and track what happens to their electronics.",
      story: "I built the pickup and tracking flows in React. Supabase Edge Functions handle requests through secure endpoints and update collection schedules in PostgreSQL.",
      stack: ["React", "Supabase", "Edge Functions", "PostgreSQL", "Tailwind CSS"],
      year: "2025",
      links: { live: "https://eco-recycle-tau.vercel.app/", source: github + "/EcoRecycle" },
      image: "/project-images/eco.webp",
      categories: ["Frontend", "Fullstack"],
      featured: true,
    },
    {
      title: "BlogNest",
      track: "GenAI & AI Innovations",
      blurb: "A publishing platform for drafting posts with AI, editing suggestions and managing media.",
      story: "I built 30+ REST APIs for authentication, content moderation and media management. Integrating Groq’s language model API for drafting cut manual writing effort by over 80%.\n\nCloudinary manages images, and Docker packages the application for deployment.",
      stack: ["React", "Node.js", "Express.js", "MongoDB", "Groq AI", "Cloudinary", "Docker"],
      year: "June 2025",
      links: { live: "https://blognest-app.netlify.app/", source: github + "/SEPM_BlogNest" },
      featured: true,
      image: "/project-images/blog.webp",
      categories: ["Frontend", "Fullstack"],
    },
    {
      title: "DoubtSolver",
      track: "Software & Enterprise Engineering",
      blurb: "A real-time Q&A platform where students post questions, share code snippets and work through answers together.",
      story: "I added tags to make questions easier to find and reputation tracking to recognize helpful contributions. JWT handles authentication. Moderators can review content and community analytics in an admin dashboard.",
      stack: ["MERN Stack", "JWT", "Express.js", "MongoDB", "Tailwind CSS"],
      year: "2025",
      links: { live: "https://doubt-solver-pro.vercel.app/", source: github + "/DoubtSolver" },
      demoNote: "Sign in with a college email to use the app.",
      image: "/project-images/doubt.webp",
      categories: ["Fullstack", "Frontend"],
    },
    {
      title: "DeepRAG Document Intelligence",
      track: "GenAI & AI Innovations",
      blurb: "A research tool that answers questions about environmental policy and technical papers with citations to the original text.",
      story: "I built a retrieval-augmented generation (RAG) pipeline in Streamlit. PyPDF extracts passages from uploaded papers and FAISS indexes their embeddings. The model uses retrieved passages to answer questions and cite the sources.",
      stack: ["Python", "Streamlit", "OpenAI", "RAG", "FAISS", "PyPDF"],
      year: "2025",
      links: { live: "https://deepsea-rag.streamlit.app/", source: github + "/DeepRAG" },
      demoNote: "Streamlit may ask you to wake the app.",
      image: "/project-images/deeprag.webp",
      categories: ["Backend", "Fullstack"],
    },
    {
      title: "Employee Management System",
      track: "Software & Enterprise Engineering",
      blurb: "A full-stack HR platform for managing employee records and departments with role-based access.",
      story: "I built 12+ REST APIs in Java and Spring Boot with request validation and exception handling. JWT authentication and role-based access control (RBAC) restrict who can change employee data.\n\nI wrote automated JUnit tests and packaged the backend and databases with Docker for consistent deployments.",
      stack: ["Java", "Spring Boot", "React", "MySQL", "MongoDB", "JWT", "Docker", "JUnit"],
      year: "Jan 2026",
      links: { source: github + "/Employee_Management" },
      image: "/project-images/employee.webp",
      categories: ["Backend", "Fullstack"],
      status: "Source",
    },
    {
      title: "Multi-Agent AI Router",
      track: "GenAI & AI Innovations",
      blurb: "A routing service that identifies the intent of PDFs, JSON files and emails and sends each task to a specialist agent.",
      story: "I used LangGraph to coordinate the agents. Model Context Protocol (MCP) bindings give them controlled access to the tools they need to complete multi-step tasks.",
      stack: ["Python", "LangGraph", "MCP", "FastAPI", "Redis"],
      year: "2025",
      links: { source: github + "/Multi-agent-AI-System" },
      image: "/project-images/router.webp",
      categories: ["Backend"],
      status: "Source",
    },
  ] as Project[],
  skills: Object.values(skillGroups).flat(),
  writingNotice: "Writing will be available soon.",
  mediumUrl: "" as string,
  articles: [] as Article[],
  github: { username, contributionsLastYear: "See GitHub" },
} as const;

export type Site = typeof site;

// Public contribution calendar for sujalkamble007, through 12 December 2026.
export const activitySnapshot = {
  date: "12 Dec 2026",
  total: 1037,
  cells: [
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 3, 1, 1, 1,
    1, 3, 2, 1, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2, 1, 1, 3, 2, 1, 2, 1, 1, 1, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1,
    1, 2, 3, 3, 2, 1, 1, 2, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 2, 3, 4, 1, 1, 1, 1, 1, 1, 1, 2, 3, 2, 2, 2,
    2, 1, 0, 3, 1, 1, 2, 2, 1, 1, 1, 2, 1, 2, 2, 2, 1, 1, 1, 1, 1, 1, 0, 2, 1, 2, 0, 3, 2, 1, 2, 1, 1, 2, 2,
    1, 2, 1, 0, 0, 3, 2, 2, 1, 1, 1, 0, 2, 0, 2, 1, 1, 1, 2, 0, 3, 2, 2, 1, 1, 1, 1, 1, 0, 2, 1, 1, 1, 1, 0,
    3, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1,
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 3, 4, 1, 1, 1, 3, 2, 2, 2, 1, 1, 1, 1, 2, 3, 1, 1, 1,
    1, 1, 1, 1, 1, 1, 2, 1, 4, 1, 2, 1, 1, 2, 2, 1, 4, 1, 1, 1, 2, 1, 0, 1, 1, 1, 1, 1, 1, 0, 3, 1, 1, 3, 2,
    4, 2, 1, 2, 2, 3, 1, 1, 1, 2, 2, 1, 1, 1, 1, 1, 4, 1, 2, 2, 2, 3, 1, 1, 1, 1, 1, 2, 2, 1, 4, 1, 1, 1, 1,
    1, 2, 1, 1, 1, 1, 1, 2, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1,
  ],
};
