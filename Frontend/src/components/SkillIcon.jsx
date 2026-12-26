// Crisp 15x15 inline brand & concept icons for every skill badge
// Works offline with zero broken CDN links.

const ICON_PROPS = {
  width: 15,
  height: 15,
  viewBox: "0 0 24 24",
  style: { flexShrink: 0, display: "block" },
  "aria-hidden": true,
};

function BrandIcon({ name }) {
  const key = (name || "").toLowerCase().trim();

  switch (key) {
    // --- Languages ---
    case "python":
      return (
        <svg {...ICON_PROPS} fill="none">
          <path d="M12 2c-3.5 0-3.3 1.5-3.3 1.5v2.2h3.4v.7H6.2S3 6 3 10s2.8 3.8 2.8 3.8h1.7v-2s-.1-2.8 2.7-2.8h3.7s2.1 0 2.1-2V4.3S16.3 2 12 2zm-1.9 1.6a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z" fill="#3776AB" />
          <path d="M12 22c3.5 0 3.3-1.5 3.3-1.5v-2.2h-3.4v-.7h5.9s3.2.4 3.2-3.6-2.8-3.8-2.8-3.8h-1.7v2s.1 2.8-2.7 2.8H10.1s-2.1 0-2.1 2v2.7S7.7 22 12 22zm1.9-1.6a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4z" fill="#FFD43B" />
        </svg>
      );
    case "c++":
    case "cpp":
      return (
        <svg {...ICON_PROPS} fill="none">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#00599C" />
          <text x="12" y="14.5" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700" fontFamily="monospace">C++</text>
        </svg>
      );
    case "java":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#ED8B00" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 8h1a3 3 0 0 1 0 6h-1" />
          <path d="M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8z" />
          <path d="M6 21h11" stroke="#5382A1" />
          <path d="M8 2c0 2 2 2 2 4M13 2c0 2 2 2 2 4" stroke="#ED8B00" />
        </svg>
      );
    case "javascript":
      return (
        <svg {...ICON_PROPS} fill="none">
          <rect x="2" y="2" width="20" height="20" rx="2" fill="#F7DF1E" />
          <text x="13" y="17.5" textAnchor="middle" fill="#000" fontSize="11" fontWeight="700" fontFamily="sans-serif">JS</text>
        </svg>
      );
    case "typescript":
      return (
        <svg {...ICON_PROPS} fill="none">
          <rect x="2" y="2" width="20" height="20" rx="2" fill="#3178C6" />
          <text x="12.5" y="17.5" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700" fontFamily="sans-serif">TS</text>
        </svg>
      );

    // --- Backend & Databases ---
    case "node.js":
    case "nodejs":
      return (
        <svg {...ICON_PROPS} fill="none">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#5FA04E" fillOpacity="0.2" stroke="#5FA04E" strokeWidth="1.8" />
          <text x="12" y="14.5" textAnchor="middle" fill="#5FA04E" fontSize="8" fontWeight="700" fontFamily="monospace">JS</text>
        </svg>
      );
    case "express.js":
    case "express":
      return (
        <svg {...ICON_PROPS} fill="none">
          <rect x="2" y="5" width="20" height="14" rx="2" stroke="#d4d4d4" strokeWidth="1.5" />
          <text x="12" y="15" textAnchor="middle" fill="#f0f0f0" fontSize="9.5" fontWeight="700" fontFamily="monospace">ex</text>
        </svg>
      );
    case "fastapi":
      return (
        <svg {...ICON_PROPS} fill="none">
          <circle cx="12" cy="12" r="10" fill="#009688" />
          <path d="M13 5L7.5 13h4l-.5 6 5.5-8h-4l.5-6z" fill="#fff" />
        </svg>
      );
    case "rest apis":
    case "rest api":
      return (
        <svg {...ICON_PROPS} fill="none">
          <rect x="2" y="6" width="20" height="12" rx="2" stroke="#a3a3a3" strokeWidth="1.5" />
          <text x="12" y="14.5" textAnchor="middle" fill="#f0f0f0" fontSize="7" fontWeight="700" fontFamily="monospace">API</text>
        </svg>
      );
    case "mysql":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#00758F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5.5" rx="8" ry="3" fill="#00758F" fillOpacity="0.25" />
          <path d="M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13" />
          <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" stroke="#F29111" />
        </svg>
      );
    case "sql":
    case "dbms":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="5.5" rx="8" ry="3" fill="#38bdf8" fillOpacity="0.2" />
          <path d="M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13" />
          <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
        </svg>
      );

    // --- Agentic AI & GenAI ---
    case "langchain":
      return (
        <svg {...ICON_PROPS} fill="#2dd4bf">
          <path d="M13.796 0a6.93 6.93 0 0 0-4.91 2.019L5.451 5.455l3.273 3.27 3.432-3.432a2.284 2.284 0 0 1 3.277 0 2.28 2.28 0 0 1 0 3.275L12 12.001l3.273 3.273 3.433-3.435c2.692-2.692 2.692-7.127 0-9.82A6.92 6.92 0 0 0 13.796 0m-5.07 8.728-3.433 3.434c-2.692 2.693-2.692 7.126 0 9.819A6.92 6.92 0 0 0 10.203 24a6.93 6.93 0 0 0 4.911-2.02l3.432-3.432-3.271-3.272-3.433 3.433a2.284 2.284 0 0 1-3.277 0 2.28 2.28 0 0 1 0-3.276L12 12z" />
        </svg>
      );
    case "langgraph":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#34d399" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="5" cy="12" r="2.5" fill="#34d399" fillOpacity="0.25" />
          <circle cx="19" cy="6" r="2.5" fill="#38bdf8" fillOpacity="0.25" stroke="#38bdf8" />
          <circle cx="19" cy="18" r="2.5" fill="#a78bfa" fillOpacity="0.25" stroke="#a78bfa" />
          <path d="M7.5 11l9-4M7.5 13l9 4" />
        </svg>
      );
    case "ai agents":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#ff6b35" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="8" width="16" height="12" rx="3" fill="#ff6b35" fillOpacity="0.18" />
          <circle cx="9" cy="14" r="1.4" fill="#ff6b35" />
          <circle cx="15" cy="14" r="1.4" fill="#ff6b35" />
          <path d="M12 8V4M10 4h4" />
        </svg>
      );
    case "agentic ai":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#c084fc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" fill="#c084fc" fillOpacity="0.3" />
          <path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M19.1 4.9l-2.8 2.8M7.7 16.3l-2.8 2.8" />
        </svg>
      );
    case "tool calling":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.6 5.6a1.8 1.8 0 1 0 2.5 2.5l5.6-5.6a4 4 0 0 0 5.4-5.4l-2.2 2.2-2.5-2.5 2.2-2.2z" />
        </svg>
      );
    case "workflow orchestration":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="6" height="6" rx="1" fill="#38bdf8" fillOpacity="0.2" />
          <rect x="15" y="3" width="6" height="6" rx="1" />
          <rect x="9" y="15" width="6" height="6" rx="1" fill="#38bdf8" fillOpacity="0.2" />
          <path d="M9 6h6M6 9v3h6v3M18 9v3h-6" />
        </svg>
      );
    case "generative ai":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#a855f7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" fill="#a855f7" fillOpacity="0.25" />
          <path d="M19 3v3M17.5 4.5h3" stroke="#f0abfc" />
        </svg>
      );
    case "llms":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#818cf8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3a4 4 0 0 0-4 4v1a3.5 3.5 0 0 0-2 3.2V12a3.5 3.5 0 0 0 2 3.2V17a4 4 0 0 0 8 0v-1.8a3.5 3.5 0 0 0 2-3.2v-.8A3.5 3.5 0 0 0 16 8V7a4 4 0 0 0-4-4z" fill="#818cf8" fillOpacity="0.2" />
          <path d="M9 12h6M12 9v6" />
        </svg>
      );
    case "rag":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#22d3ee" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5z" />
          <circle cx="11" cy="13" r="3" fill="#22d3ee" fillOpacity="0.2" />
          <path d="M13.5 15.5l2.5 2.5" />
        </svg>
      );
    case "prompt engineering":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#fb923c" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      );
    case "vector databases":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#4ade80" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12,2 21,7 12,12 3,7" fill="#4ade80" fillOpacity="0.2" />
          <polyline points="3,12 12,17 21,12" />
          <polyline points="3,17 12,22 21,17" />
        </svg>
      );
    case "chromadb":
      return (
        <svg {...ICON_PROPS} fill="none">
          <circle cx="9" cy="12" r="5" fill="#FF6F00" fillOpacity="0.85" />
          <circle cx="15" cy="12" r="5" fill="#00B0FF" fillOpacity="0.75" />
          <circle cx="12" cy="12" r="2.2" fill="#FFEA00" />
        </svg>
      );
    case "openai api":
    case "openai":
      return (
        <svg {...ICON_PROPS} fill="#10a37f">
          <path d="M22.28 10.45a5.55 5.55 0 0 0-.48-4.71 5.66 5.66 0 0 0-4.09-2.7 5.56 5.56 0 0 0-4.66.9 5.58 5.58 0 0 0-4.57-.48 5.66 5.66 0 0 0-3.7 3.22 5.57 5.57 0 0 0-1.07 4.63 5.56 5.56 0 0 0 .48 4.7 5.66 5.66 0 0 0 4.09 2.71 5.59 5.59 0 0 0 4.66-.91 5.56 5.56 0 0 0 4.57.49 5.66 5.66 0 0 0 3.7-3.23 5.57 5.57 0 0 0 1.07-4.62zm-9.39 10.63a3.86 3.86 0 0 1-2.09-.61l.13-.08 3.51-2.02a.85.85 0 0 0 .43-.74v-4.96l1.49.86v4.06a3.87 3.87 0 0 1-3.47 3.49zm-8.03-4.22a3.86 3.86 0 0 1-.52-2.11l.13.08 3.51 2.02a.85.85 0 0 0 .86 0l4.3-2.48v1.73l-3.52 2.03a3.87 3.87 0 0 1-4.76-1.25zm-1.1-9.03a3.86 3.86 0 0 1 1.57-1.5l.13.08 3.51 2.03a.85.85 0 0 0 .43.74v4.96l-1.49-.86V9.22a3.87 3.87 0 0 1-4.15-4.39zm12.35.32l-3.51-2.02a.85.85 0 0 0-.86 0L7.74 8.63V6.9l3.52-2.03a3.87 3.87 0 0 1 5.28 1.86zm2.74 3.73a3.86 3.86 0 0 1 .52 2.11l-.13-.08-3.51-2.03a.85.85 0 0 0-.86 0l-4.3 2.48V10.7l3.52-2.03a3.87 3.87 0 0 1 4.76 1.25z" />
        </svg>
      );
    case "groq api":
    case "groq":
      return (
        <svg {...ICON_PROPS} fill="none">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#F55036" fillOpacity="0.2" stroke="#F55036" strokeWidth="1.6" />
          <path d="M13 6l-5 7h4l-1 5 5-7h-4l1-5z" fill="#F55036" />
        </svg>
      );

    // --- Cloud & DevOps ---
    case "aws":
      return (
        <svg {...ICON_PROPS} fill="none">
          <text x="12" y="13" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="700" fontFamily="sans-serif">aws</text>
          <path d="M4 16c4 3 12 3 16 0" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
          <path d="M18.5 14.8l1.8 1-1.2 1.8" stroke="#FF9900" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "ec2":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="5" width="14" height="14" rx="2" fill="#FF9900" fillOpacity="0.2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
        </svg>
      );
    case "s3":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#569A31" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 7l2 13h10l2-13" fill="#569A31" fillOpacity="0.2" />
          <ellipse cx="12" cy="7" rx="7" ry="2.5" />
          <path d="M19 7c2 0 2 5 0 5" />
        </svg>
      );
    case "iam":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#DD344C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2l8 4v6c0 5-3.4 8.7-8 10-4.6-1.3-8-5-8-10V6l8-4z" fill="#DD344C" fillOpacity="0.2" />
          <circle cx="12" cy="11" r="2" fill="#DD344C" />
          <path d="M12 13v3" />
        </svg>
      );
    case "lambda":
      return (
        <svg {...ICON_PROPS} fill="none">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#FF9900" fillOpacity="0.2" stroke="#FF9900" strokeWidth="1.5" />
          <text x="12" y="17.5" textAnchor="middle" fill="#FF9900" fontSize="14" fontWeight="700" fontFamily="serif">λ</text>
        </svg>
      );
    case "cloud computing":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#60a5fa" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 10h-1.3A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" fill="#60a5fa" fillOpacity="0.2" />
        </svg>
      );
    case "git":
      return (
        <svg {...ICON_PROPS} fill="#F05032">
          <path d="M23.546 10.93L13.067.452a1.55 1.55 0 0 0-2.188 0L8.708 2.627l2.76 2.76a1.838 1.838 0 0 1 2.327 2.341l2.66 2.66a1.838 1.838 0 1 1-1.1 1.033l-2.48-2.48v6.53a1.838 1.838 0 1 1-1.51-.055V8.818a1.838 1.838 0 0 1-.997-2.41L7.63 3.67.454 10.848a1.55 1.55 0 0 0 0 2.188l10.48 10.48a1.55 1.55 0 0 0 2.188 0l10.424-10.4a1.55 1.55 0 0 0 0-2.186" />
        </svg>
      );
    case "github":
      return (
        <svg {...ICON_PROPS} fill="#f0f0f0">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
      );
    case "linux":
      return (
        <svg {...ICON_PROPS} fill="none">
          <circle cx="12" cy="8" r="4.5" fill="#e5e7eb" />
          <ellipse cx="12" cy="15.5" rx="6" ry="5.5" fill="#e5e7eb" />
          <circle cx="10.5" cy="7.5" r="0.8" fill="#000" />
          <circle cx="13.5" cy="7.5" r="0.8" fill="#000" />
          <path d="M10.5 9.5L12 10.8l1.5-1.3" fill="#FCC624" />
          <ellipse cx="9" cy="20.5" rx="2.5" ry="1.3" fill="#FCC624" />
          <ellipse cx="15" cy="20.5" rx="2.5" ry="1.3" fill="#FCC624" />
        </svg>
      );
    case "render":
      return (
        <svg {...ICON_PROPS} fill="#46E3B7">
          <path d="M18.2 2a4.8 4.8 0 0 0-4.7 3.8L12.7 9a3.5 3.5 0 0 1-3.4 2.7H3.5a.5.5 0 0 0-.5.5v9.3a.5.5 0 0 0 .5.5h5.2a.5.5 0 0 0 .5-.5V17a2.5 2.5 0 0 1 2.5-2.5h1.8A8.5 8.5 0 0 0 22 6c0-2.2-1.7-4-3.8-4z" />
        </svg>
      );
    case "cloudflare":
      return (
        <svg {...ICON_PROPS} fill="#F38020">
          <path d="M16.5 17H5.2a3.2 3.2 0 0 1-.5-6.4A4.8 4.8 0 0 1 13.7 8a3.8 3.8 0 0 1 3.7 2.8 3.1 3.1 0 0 1-.9 6.2z" />
          <path d="M18.8 11.5a2.6 2.6 0 0 1 .4 5.2h-2.5" fill="#FAAD3F" />
        </svg>
      );

    // --- ML & Data Science ---
    case "machine learning":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#a855f7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="5" cy="6" r="2" fill="#a855f7" />
          <circle cx="5" cy="18" r="2" fill="#a855f7" />
          <circle cx="12" cy="12" r="2.2" fill="#38bdf8" stroke="#38bdf8" />
          <circle cx="19" cy="12" r="2" fill="#4ade80" stroke="#4ade80" />
          <path d="M7 7l3.5 3.5M7 17l3.5-3.5M14.2 12H17" />
        </svg>
      );
    case "deep learning":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#ec4899" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="4" cy="7" r="1.5" fill="#ec4899" />
          <circle cx="4" cy="17" r="1.5" fill="#ec4899" />
          <circle cx="12" cy="5" r="1.5" fill="#a855f7" stroke="#a855f7" />
          <circle cx="12" cy="12" r="1.5" fill="#a855f7" stroke="#a855f7" />
          <circle cx="12" cy="19" r="1.5" fill="#a855f7" stroke="#a855f7" />
          <circle cx="20" cy="12" r="1.8" fill="#38bdf8" stroke="#38bdf8" />
          <path d="M5.5 7l5-1.5M5.5 7l5 4.5M5.5 17l5-4.5M5.5 17l5 1.5M13.5 5.5l5 5.5M13.5 12h5M13.5 18.5l5-5.5" />
        </svg>
      );
    case "nlp":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round">
          <path d="M4 10v4M8 7v10M12 3v18M16 7v10M20 10v4" />
        </svg>
      );
    case "computer vision":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#2dd4bf" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
          <circle cx="12" cy="12" r="3" fill="#2dd4bf" fillOpacity="0.3" />
        </svg>
      );
    case "scikit-learn":
    case "sklearn":
      return (
        <svg {...ICON_PROPS} fill="none">
          <ellipse cx="12" cy="12" rx="10" ry="7" fill="#F89939" fillOpacity="0.25" stroke="#F89939" strokeWidth="1.5" />
          <circle cx="10" cy="12" r="2.2" fill="#3499CD" />
          <circle cx="15" cy="10" r="1.4" fill="#F89939" />
        </svg>
      );
    case "tensorflow":
      return (
        <svg {...ICON_PROPS} fill="#FF6F00">
          <path d="M1.292 5.856L11.54 0v24l-4.095-2.378V7.603l-6.168 3.564.015-5.31zm21.43 5.311l-.014-5.31L12.46 0v24l4.095-2.378V14.87l3.092 1.788-.018-4.618-3.074-1.756V7.603l6.168 3.564z" />
        </svg>
      );
    case "numpy":
      return (
        <svg {...ICON_PROPS} fill="none">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#4DABCF" fillOpacity="0.25" stroke="#4DABCF" strokeWidth="1.6" />
          <text x="12" y="15.5" textAnchor="middle" fill="#4DABCF" fontSize="10" fontWeight="700" fontFamily="monospace">N</text>
        </svg>
      );
    case "pandas":
      return (
        <svg {...ICON_PROPS} fill="none">
          <rect x="6" y="3" width="2.5" height="6" fill="#38bdf8" />
          <rect x="6" y="10.5" width="2.5" height="2.5" fill="#FFD43B" />
          <rect x="6" y="14.5" width="2.5" height="6.5" fill="#a855f7" />
          <rect x="11" y="3" width="2.5" height="18" fill="#e5e7eb" />
          <rect x="16" y="3" width="2.5" height="6.5" fill="#a855f7" />
          <rect x="16" y="11" width="2.5" height="2.5" fill="#E70488" />
          <rect x="16" y="15" width="2.5" height="6" fill="#38bdf8" />
        </svg>
      );
    case "nltk":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#4ade80" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" fill="#4ade80" fillOpacity="0.15" />
          <line x1="9" y1="8" x2="16" y2="8" />
          <line x1="9" y1="12" x2="14" y2="12" />
        </svg>
      );

    // --- CS Fundamentals ---
    case "data structures & algorithms":
    case "dsa":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="5" r="2.2" fill="#f59e0b" fillOpacity="0.25" />
          <circle cx="6" cy="18" r="2.2" />
          <circle cx="18" cy="18" r="2.2" />
          <path d="M10.5 6.8L7.2 15.8M13.5 6.8l3.3 9" />
        </svg>
      );
    case "oop":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#60a5fa" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="8" height="8" rx="1.5" fill="#60a5fa" fillOpacity="0.2" />
          <rect x="13" y="13" width="8" height="8" rx="1.5" fill="#60a5fa" fillOpacity="0.2" />
          <path d="M11 7h4v6M13 17H9v-6" />
        </svg>
      );
    case "operating systems":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#a3e635" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2" fill="#a3e635" fillOpacity="0.15" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" />
        </svg>
      );
    case "computer networks":
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" />
        </svg>
      );

    // Fallback icon for any custom skill added later
    default:
      return (
        <svg {...ICON_PROPS} fill="none" stroke="#ff3d00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
  }
}

export default function SkillIcon({ name }) {
  return <BrandIcon name={name} />;
}
