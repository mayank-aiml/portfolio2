// ============================================================
// PERSONAL INFORMATION — Single Source of Truth
// Edit the fields below to update your entire portfolio website.
// You do NOT need to touch the React code files.
// ============================================================

export const portfolioData = {
  personal: {
    name: "Mayank Tiwari",
    firstName: "Mayank", // Used in Hero: "I'M YOURNAME_"
    handle: "Mayank Tiwari", // Used in Navbar: "> YOUR_NAME"
    tagline:
      "I build intelligent AI systems using Generative AI and Agentic AI, turning complex ideas into autonomous, context-aware applications.",

    summary:
      "AI/ML-focused Computer Science engineer specializing in Generative AI, LLMs, and Agentic AI. Experienced in building LLM-powered applications, RAG pipelines, AI agents, and intelligent workflows using LangChain, LangGraph, and modern AI technologies.",
    email: "mayanktiwarimaurya@gmail.com",
    // Place files inside the Assets/ folder and reference them with leading /
    avatar: "/images/avatar.png",
    resumeUrl: "/resume/resume%20(1).pdf",
    resumeFileName: "Mayank_Tiwari_Resume.pdf",
  },

  // Hero bottom stats bar (animated count-up)
  stats: [
    { value: 3, suffix: "", label: "Current Study Year" },
    { value: 5, suffix: "+", label: "Projects Done" },
    { value: 4, suffix: "+", label: "Group Projects" },
  ],

  // Social links (leave any empty "" to hide)
  socials: {
    github: "https://github.com/mayank-aiml",
    linkedin: "https://www.linkedin.com/in/mayank-kailas-tiwari/",
    Leetcode: "https://leetcode.com/u/MayankX/",
    instagram: "",
    twitter: "",
    website: "https://mayankt.tech",
  },

  // SECTION_02 — What I Do (Skills & capabilities)
  skills: [
    {
      category: "Agentic AI & AI Engineering",
      points: [
        "Building autonomous AI agents and multi-step workflows using LangChain and LangGraph",
        "Implementing tool calling, agent orchestration, state management, and workflow automation",
        "Developing AI-powered applications with LLMs, external tools, and context-aware decision making",
      ],
      items: ["LangChain", "LangGraph", "AI Agents", "Agentic AI", "Tool Calling", "Workflow Orchestration"],
    },
    {
      category: "Generative AI & LLM Engineering",
      points: [
        "Developing LLM-powered applications using prompt engineering and structured generation",
        "Building Retrieval-Augmented Generation (RAG) pipelines with embeddings and vector databases",
        "Integrating LLM APIs to build document processing, summarization, and intelligent chatbot applications",
      ],
      items: ["Generative AI", "LLMs", "RAG", "Prompt Engineering", "Vector Databases", "ChromaDB", "OpenAI API", "Groq API"],
    },
    {
      category: "Backend Engineering",
      points: [
        "Designing scalable backend services and API-driven applications using Python and Node.js",
        "Building REST APIs, server-side logic, and data processing workflows with FastAPI and Express",
        "Integrating AI models and external services into reliable backend architectures",
      ],
      items: ["Python", "Node.js", "Express.js", "FastAPI", "REST APIs", "MySQL", "SQL"],
    },
    {
      category: "Cloud & DevOps (AWS)",
      points: [
        "Understanding AWS cloud architecture, core services, and cloud deployment workflows",
        "Deploying and managing web applications using cloud hosting and production environments",
        "Working with version control, Linux environments, and application deployment practices",
      ],
      items: ["AWS", "EC2", "S3", "IAM", "Lambda", "Cloud Computing", "Git", "GitHub", "Linux", "Render", "Cloudflare"],
    },
    {
      category: "Machine Learning & Data Science",
      points: [
        "Developing machine learning models for classification, prediction, and intelligent data analysis",
        "Working with data preprocessing, feature extraction, model evaluation, and performance optimization",
        "Building NLP and deep learning applications for real-world problem solving",
      ],
      items: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "Scikit-learn", "TensorFlow", "NumPy", "Pandas", "NLTK"],
    },
    {
      category: "Computer Science & Software Engineering",
      points: [
        "Applying data structures, algorithms, and object-oriented programming to solve computational problems",
        "Understanding core computer science concepts, software design, and database management",
        "Writing maintainable code with debugging, problem-solving, and version control practices",
      ],
      items: ["C++", "Java", "Python", "Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks", "Git"],
    },
  ],

  // SECTION_03 — Proficiency bars
  proficiency: {
    subtitle:
      "Balanced across product-facing interfaces, backend systems, and core programming discipline.",
    bars: [
      { label: "Agentic AI", percent: 70 },
      { label: "Generative AI", percent: 90 },
      { label: "Backend Engineering", percent: 75 },
      { label: "Cloud & DevOps (AWS)", percent: 80 },
      { label: "Machine Learning & Data Science", percent: 80 },
    ],
  },

  // SECTION_04 — Education
  education: [
    {
      institution: "Vellore Institute of Technology",
      degree: "B.Tech in Computer Science Engineering (AIML)",
      period: "2024 - 2028",
      cgpa: "8.82 / 10", // Edit your CGPA here (leave "" to hide)
    },
  ],

  // SECTION_05 — Experience
  experience: [
    {
      company: "Sant Meera School",
      role: "Full Stack Developer Intern",
      period: "May 2026 - Nov 2026",
      summary: "Developed and deployed a full-stack school website with AI-powered chatbot integration, backend services, and automated conversational workflows.",
      bullets: [
        "Developed and deployed a responsive full-stack school website with 10+ pages and modules, improving digital accessibility for students, parents, and staff.",
        "Integrated an AI-powered chatbot using LLM-based conversational capabilities to automate responses to frequently asked queries and improve visitor engagement.",
        "Designed and integrated REST APIs, backend services, and database functionality to support dynamic content and AI-powered features.",
        "Implemented prompt engineering and contextual response generation for school-specific information, optimizing frontend performance and achieving approximately 30% faster page load times.",
      ],
    },
  ],

  // SECTION_06 — Projects (edit name, description, repoLink, liveLink freely)

  projects: [
    {
      id: "PROJ_001",
      name: "Glance – AI-Powered Content Summarization Platform",
      description:
        "Built a full-stack GenAI platform supporting 5 content sources (YouTube, PDFs, websites, documents, and text) with 5 AI-generated summary formats. Integrated Groq LLMs with React, FastAPI, and asynchronous processing, achieving 2.5-second average response latency and 70% reduced processing time.",
      repoLink: "https://github.com/mayank-aiml/Glance",
      liveLink: "",
    },
    {
      id: "PROJ_002",
      name: "RAG-Based University Chatbot",
      description:
        "Developed an end-to-end RAG chatbot using LangChain, FastAPI, and ChromaDB, providing context-aware responses across 100+ university information records. Built data pipelines to scrape, clean, and process faculty ratings, cabin numbers, contacts, and resources; implemented embeddings and vector search, achieving 91% response accuracy across 1,000+ test queries.",
      repoLink: "",
      liveLink: "",
    },
    {
      id: "PROJ_003",
      name: "Quick Access Hub – Windows Desktop Launcher",
      description:
        "Developed a lightweight Windows desktop launcher using C#, .NET 8 WPF, and SQLite, providing instant access to files, folders, and web links through a global keyboard shortcut. Implemented real-time search, category-based filtering, drag-and-drop functionality, customizable hotkeys, system tray integration, and Windows autostart.",
      repoLink: "https://github.com/mayank-aiml/Quick-Access",
      liveLink: "",
    },
    {
      id: "PROJ_004",
      name: "⚡ Agentic AI Workspace — Currently Building",
      description:
        "An ongoing exploration into building intelligent autonomous AI systems using LangGraph and LangChain. Exploring multi-agent architectures, tool calling, stateful workflows, memory management, human-in-the-loop interactions, and autonomous task execution to develop practical, production-oriented AI agents.",
      repoLink: "",
      liveLink: "",
    },
  ],


  // SECTION_07 — Contact
  contact: {
    heading: "REACH OUT TO ME!",
    subtitle: "Discuss a project or just want to say hi? My inbox is open for all.",
  },
};

export default portfolioData;
