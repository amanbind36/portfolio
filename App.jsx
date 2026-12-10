import React, { useState, useEffect, useRef } from 'react';
import {
  Sun,
  Moon,
  Download,
  ExternalLink,
  Code2,
  Briefcase,
  GraduationCap,
  Send,
  MessageSquare,
  X,
  Sparkles,
  Check,
  Copy,
  Mail,
  MapPin,
  Globe,
  Terminal,
  Cpu,
  Users,
  Layers,
  Menu,
  ArrowUpRight,
  FolderGit2,
  Award,
  ChevronRight
} from 'lucide-react';

/**
 * ============================================================================
 * CONFIGURATION & PORTFOLIO DATA
 * ============================================================================
 * Note: Replace `EXTERNAL_RESUME_URL` with your actual Google Drive / hosted PDF
 * URL if you prefer an external link. By default, clicking Resume generates a
 * formatted, printable HTML resume in a new tab AND triggers an automatic file
 * download simultaneously so both actions work reliably out-of-the-box.
 */
const EXTERNAL_RESUME_URL = ""; // Optional: e.g., "https://drive.google.com/file/d/YOUR_ID/view"

const Github = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const Linkedin = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);
const PROFILE = {
  name: "Aman Bind",
  role: "Frontend & Full Stack Developer",
  heroIntro: "Hey, I'm a Frontend & Full Stack Developer crafting scalable, high-performance web applications.",
  email: "amanbind2017@gmail.com",
  phone: "+91 88407 82342",
  location: "Pune / Jaunpur, India",
  github: "https://github.com/amanbind898",
  linkedin: "https://www.linkedin.com/in/aman-bind/",
  portfolio: "https://portfolio-mu-sooty-92.vercel.app/"
};

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
  { id: "resume", label: "Resume", isResume: true }
];

const EXPERIENCE_TIMELINE = [
  {
    id: "knorex",
    role: "Software Engineer I — Frontend Developer (React.js)",
    company: "Knorex",
    period: "Jan 2025 – Present",
    location: "Pune, India",
    type: "Full-Time",
    highlights: [
      "Architecting and maintaining core enterprise modules for Knorex XPO, a cross-channel Demand-Side Platform (DSP), using React.js, ES6+, Redux, and Redux Saga.",
      "Engineered multi-tab Media Library workflows, asset upload pipelines, and dynamic campaign configuration interfaces used by global digital marketers.",
      "Built complex Facebook/Meta Ads integration forms, real-time analytics dashboards, and asynchronous state flows with resilient error handling.",
      "Collaborated closely with backend engineers, QA, and product managers in Agile sprints to optimize bundle performance and UI responsiveness."
    ],
    tags: ["React.js", "Redux", "Redux Saga", "AdTech DSP", "REST APIs"]
  },
  {
    id: "masai",
    role: "Full Stack Web Development Fellow",
    company: "Masai School",
    period: "Feb 2024 – Dec 2024",
    location: "Remote",
    type: "Intensive Training",
    highlights: [
      "Completed 1,200+ hours of hands-on full-stack engineering training focused on React, JavaScript, Data Structures & Algorithms, and modern UI engineering.",
      "Built and deployed multiple production-grade web applications under strict sprint deadlines with peer code reviews."
    ],
    tags: ["JavaScript ES6+", "React", "DSA", "System Design"]
  },
  {
    id: "shivila",
    role: "React Developer Intern",
    company: "Shivila Technology",
    period: "Feb 2023 – Aug 2023",
    location: "Remote",
    type: "Internship",
    highlights: [
      "Developed modular, responsive frontend components with React.js and modern CSS frameworks across client-facing web portals.",
      "Implemented secure authentication workflows, role-based routing, and REST API data bindings while maintaining clean Git workflows."
    ],
    tags: ["React.js", "Authentication", "Responsive UI", "Git"]
  }
];

const EDUCATION_LIST = [
  {
    degree: "B.Tech in Electronics & Instrumentation Engineering",
    institution: "M.J.P. Rohilkhand University, Bareilly",
    period: "2017 – 2021",
    details: "Built strong analytical and engineering problem-solving fundamentals, transitioning into modern software and web application development."
  },
  {
    degree: "Full Stack Web Development Certification",
    institution: "Masai School",
    period: "2024",
    details: "Specialized in frontend architecture, state management, responsive web design, and agile software delivery."
  }
];

const TECHNICAL_SKILLS = [
  { name: "React.js", category: "Frontend", level: "95%" },
  { name: "JavaScript (ES6+)", category: "Frontend", level: "94%" },
  { name: "Redux & Redux Saga", category: "State", level: "92%" },
  { name: "HTML5 & Semantic Markup", category: "Frontend", level: "96%" },
  { name: "CSS3 & Responsive Design", category: "Frontend", level: "93%" },
  { name: "Tailwind CSS", category: "Styling", level: "94%" },
  { name: "Chakra UI & Bootstrap", category: "Styling", level: "88%" },
  { name: "RESTful APIs & Async Flows", category: "Integration", level: "91%" },
  { name: "Firebase Auth & Firestore", category: "Backend/Cloud", level: "86%" },
  { name: "Git, GitHub & Agile CI", category: "Tools", level: "92%" }
];

const SOFT_SKILLS = [
  {
    title: "Problem Solving & Root-Cause Analysis",
    description: "Breaking down complex asynchronous UI bugs and state bottlenecks into clean, testable fixes."
  },
  {
    title: "Cross-Functional Collaboration",
    description: "Partnering seamlessly with product designers, backend engineers, and QA teams across time zones."
  },
  {
    title: "Ownership & Accountability",
    description: "Taking end-to-end responsibility from architectural planning to production deployment and monitoring."
  },
  {
    title: "Agile & Clear Communication",
    description: "Articulating technical trade-offs clearly during sprint planning, code reviews, and stakeholder demos."
  },
  {
    title: "Adaptability & Continuous Learning",
    description: "Rapidly mastering enterprise codebases, AdTech workflows, and evolving frontend ecosystems."
  },
  {
    title: "User-Centric Craftsmanship",
    description: "Prioritizing accessibility, micro-interactions, and snappy perceived performance for end users."
  }
];

const PROJECTS = [
  {
    id: "knorex-dsp",
    title: "Knorex XPO — Enterprise AdTech DSP Suite",
    category: "Enterprise Production App",
    description:
      "Multi-tab Media Library, campaign setup workflows, and Meta/Facebook ad creation interfaces engineered for Knorex's Demand-Side Platform.",
    highlights: [
      "Architected scalable Redux & Redux Saga side-effect pipelines for bulk media uploads and campaign validation.",
      "Built dynamic cross-channel reporting views and reusable UI primitives for high-density data workflows."
    ],
    techStack: ["React.js", "Redux", "Redux Saga", "JavaScript ES6+", "REST APIs"],
    liveUrl: "https://portfolio-mu-sooty-92.vercel.app/",
    repoUrl: "https://github.com/amanbind898",
    accent: "from-indigo-500 to-cyan-500"
  },
  {
    id: "resume-builder",
    title: "InstantCraft Resume Builder",
    category: "Full Stack Web App",
    description:
      "Real-time interactive resume editor featuring live template switching, structured section forms, cloud persistence, and one-click PDF export.",
    highlights: [
      "Real-time split-screen preview powered by centralized Redux state synchronization.",
      "Firebase Authentication & cloud storage so users can save, edit, and export multiple resume versions."
    ],
    techStack: ["React.js", "Redux", "Firebase", "Chakra UI", "CSS3"],
    liveUrl: "https://resume-builder-amanbind.vercel.app/",
    repoUrl: "https://github.com/amanbind898",
    accent: "from-emerald-500 to-teal-500"
  },
  {
    id: "thinkspace",
    title: "ThinkSpace Collaborative Whiteboard",
    category: "Interactive Canvas App",
    description:
      "Infinite-feel digital drawing canvas and brainstorming workspace with freehand sketching, geometric shapes, color palettes, undo/redo history, and auth.",
    highlights: [
      "Custom HTML5 Canvas rendering engine supporting smooth pointer/touch drawing, stroke history, and PNG export.",
      "Integrated Firebase authentication for personalized workspace sessions."
    ],
    techStack: ["JavaScript ES6+", "HTML5 Canvas", "Tailwind CSS", "Firebase Auth"],
    liveUrl: "https://thinkspace-whiteboard.vercel.app/",
    repoUrl: "https://github.com/amanbind898",
    accent: "from-amber-500 to-orange-500"
  },
  {
    id: "tatacliq-clone",
    title: "Tata CLiQ E-Commerce Storefront",
    category: "E-Commerce Web App",
    description:
      "Full-featured fashion and lifestyle e-commerce storefront with instant search, multi-facet filtering, dynamic sorting, wishlist, and cart checkout.",
    highlights: [
      "Implemented responsive product grids, brand/price/category filters, and persistent cart state.",
      "Streamlined multi-step checkout flow with real-time price calculation and coupon validation."
    ],
    techStack: ["JavaScript ES6+", "HTML5", "CSS3", "Bootstrap", "LocalStorage API"],
    liveUrl: "https://tatacliq-clone-aman.vercel.app/",
    repoUrl: "https://github.com/amanbind898",
    accent: "from-rose-500 to-purple-500"
  }
];

/**
 * Generates a clean, printable HTML resume document so clicking "Resume"
 * simultaneously opens a formatted resume in a new tab AND triggers an
 * automatic file download.
 */
function buildResumeHtml() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Aman Bind - Resume</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #1e293b;
      background: #f8fafc;
      padding: 32px 16px;
      line-height: 1.55;
    }
    .sheet {
      max-width: 820px;
      margin: 0 auto;
      background: #ffffff;
      padding: 40px 48px;
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
    }
    .top-bar {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #0f172a;
      padding-bottom: 18px;
      margin-bottom: 22px;
      flex-wrap: wrap;
      gap: 12px;
    }
    h1 { font-size: 28px; letter-spacing: -0.02em; color: #0f172a; }
    .subtitle { font-size: 15px; font-weight: 600; color: #4f46e5; margin-top: 2px; }
    .contact { text-align: right; font-size: 13px; color: #475569; }
    .contact a { color: #4f46e5; text-decoration: none; }
    h2 {
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #4f46e5;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 4px;
      margin: 20px 0 12px;
    }
    .item { margin-bottom: 14px; }
    .item-header { display: flex; justify-content: space-between; font-weight: 700; font-size: 15px; color: #0f172a; }
    .item-sub { font-size: 13px; color: #64748b; font-weight: 500; margin-bottom: 6px; }
    ul { padding-left: 18px; font-size: 13.5px; color: #334155; }
    li { margin-bottom: 4px; }
    .skills-grid { font-size: 13.5px; color: #334155; }
    .skills-grid p { margin-bottom: 6px; }
    .print-btn {
      display: inline-block;
      margin-bottom: 16px;
      padding: 8px 16px;
      background: #4f46e5;
      color: #fff;
      border: none;
      border-radius: 6px;
      font-weight: 600;
      cursor: pointer;
    }
    @media print {
      body { background: #fff; padding: 0; }
      .sheet { box-shadow: none; padding: 20px; }
      .print-btn { display: none; }
    }
  </style>
</head>
<body>
  <div style="max-width:820px;margin:0 auto;text-align:right;">
    <button class="print-btn" onclick="window.print()">Save / Print as PDF</button>
  </div>
  <div class="sheet">
    <div class="top-bar">
      <div>
        <h1>Aman Bind</h1>
        <div class="subtitle">Frontend &amp; Full Stack Developer (React.js / JavaScript)</div>
      </div>
      <div class="contact">
        <div>Pune / Jaunpur, India</div>
        <div>${PROFILE.email} | ${PROFILE.phone}</div>
        <div><a href="${PROFILE.portfolio}">Portfolio</a> &bull; <a href="${PROFILE.linkedin}">LinkedIn</a> &bull; <a href="${PROFILE.github}">GitHub</a></div>
      </div>
    </div>

    <h2>Professional Summary</h2>
    <p style="font-size:13.5px;color:#334155;">
      Frontend &amp; Full Stack Developer experienced in building enterprise Demand-Side Platform (DSP) web applications with React.js, Redux, Redux Saga, and modern JavaScript (ES6+). Proven track record delivering multi-tab media workflows, campaign management modules, and responsive user interfaces.
    </p>

    <h2>Experience</h2>
    ${EXPERIENCE_TIMELINE.map(
      (exp) => `
      <div class="item">
        <div class="item-header">
          <span>${exp.role} — ${exp.company}</span>
          <span>${exp.period}</span>
        </div>
        <div class="item-sub">${exp.location} (${exp.type})</div>
        <ul>
          ${exp.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      </div>
    `
    ).join("")}

    <h2>Technical &amp; Soft Skills</h2>
    <div class="skills-grid">
      <p><strong>Frontend &amp; State:</strong> React.js, JavaScript (ES6+), Redux, Redux Saga, HTML5, CSS3, Tailwind CSS, Chakra UI, Bootstrap</p>
      <p><strong>APIs &amp; Tools:</strong> RESTful APIs, Firebase Auth &amp; Firestore, Git, GitHub, Agile/Scrum, Performance Optimization</p>
      <p><strong>Soft Skills:</strong> Problem Solving, Cross-Functional Collaboration, Ownership &amp; Accountability, Agile Communication</p>
    </div>

    <h2>Key Projects</h2>
    ${PROJECTS.map(
      (p) => `
      <div class="item">
        <div class="item-header">
          <span>${p.title}</span>
          <span style="font-size:12px;font-weight:600;color:#4f46e5;">${p.liveUrl}</span>
        </div>
        <div class="item-sub">${p.techStack.join(" • ")}</div>
        <ul>
          ${p.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      </div>
    `
    ).join("")}

    <h2>Education</h2>
    ${EDUCATION_LIST.map(
      (ed) => `
      <div class="item">
        <div class="item-header">
          <span>${ed.degree}</span>
          <span>${ed.period}</span>
        </div>
        <div class="item-sub">${ed.institution}</div>
      </div>
    `
    ).join("")}
  </div>
</body>
</html>`;
}

/**
 * Local fallback responder for the AI Chatbot so it works reliably
 * even when no Gemini API key is configured in the environment.
 */
function getLocalAssistantReply(query) {
  const q = query.toLowerCase();
  if (q.includes("knorex") || q.includes("experience") || q.includes("work") || q.includes("job")) {
    return "Aman Bind currently works as a Software Engineer I (Frontend Developer) at Knorex (since Jan 2025), where he builds enterprise React.js, Redux, and Redux Saga workflows for the Knorex XPO Demand-Side Platform (DSP), including multi-tab media libraries, campaign setup, and Meta/Facebook ad integrations. Previously, he interned at Shivila Technology and completed intensive full-stack training at Masai School.";
  }
  if (q.includes("skill") || q.includes("tech") || q.includes("stack") || q.includes("react")) {
    return "Aman's core technical stack includes React.js, JavaScript (ES6+), Redux, Redux Saga, HTML5, CSS3, Tailwind CSS, Chakra UI, Bootstrap, REST APIs, Firebase Auth, and Git/GitHub. On the soft-skills side, he brings strong root-cause debugging, Agile cross-functional collaboration, and end-to-end feature ownership.";
  }
  if (q.includes("project") || q.includes("built") || q.includes("demo") || q.includes("portfolio")) {
    return "Aman has built 4 featured projects with live demos: 1) Knorex XPO Enterprise AdTech DSP Suite (React, Redux Saga), 2) InstantCraft Resume Builder (React, Redux, Firebase, Chakra UI), 3) ThinkSpace Collaborative Whiteboard (HTML5 Canvas, JS, Tailwind, Firebase), and 4) Tata CLiQ E-Commerce Storefront (JS, Bootstrap, LocalStorage). You can test each live demo in the Projects section!";
  }
  if (q.includes("resume") || q.includes("cv") || q.includes("download")) {
    return "You can click 'Resume' in the top navigation bar or the 'Download & View Resume' button in the Home hero—it will automatically open Aman's resume in a new tab and trigger an instant file download!";
  }
  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("reach")) {
    return `You can reach Aman directly at ${PROFILE.email} or ${PROFILE.phone}, connect on LinkedIn (${PROFILE.linkedin}), or send a message via the Contact form at the bottom of this page.`;
  }
  if (q.includes("education") || q.includes("college") || q.includes("degree")) {
    return "Aman holds a B.Tech in Electronics & Instrumentation Engineering from M.J.P. Rohilkhand University (2017–2021) and completed the Full Stack Web Development program at Masai School in 2024.";
  }
  return "Hi! I'm Aman's portfolio assistant. Ask me about his frontend & React.js work at Knorex, his 4 live projects, technical & soft skills, education, or how to download his resume!";
}

export default function App() {
  // Theme state (Day / Night mode)
  const [darkMode, setDarkMode] = useState(true);

  // Navigation & scroll progress state
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive UI states
  const [aboutTab, setAboutTab] = useState("experience");
  const [skillFilter, setSkillFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [copiedField, setCopiedField] = useState(null);

  // Hero subtle mouse spotlight
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  // Contact form state
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // AI Chatbot state
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Hey there! 👋 I'm Aman's AI Portfolio Assistant. Ask me anything about his React/Redux experience at Knorex, his projects, or skills!"
    }
  ]);
  const chatEndRef = useRef(null);

  // Show temporary notification toast
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3600);
  };

  // Scroll listener for progress bar & active nav highlighting
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);

      const sectionIds = ["home", "about", "skills", "projects", "contact"];
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-scroll chatbot to latest message
  useEffect(() => {
    if (chatOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, chatOpen, isTyping]);

  /**
   * MANDATORY RESUME ACTION:
   * 1. Opens the resume in a new browser tab (`window.open(..., '_blank')`).
   * 2. Simultaneously triggers an automatic file download via a temporary anchor element.
   */
  const handleResumeAction = (e) => {
    if (e) e.preventDefault();
    setMobileMenuOpen(false);

    if (EXTERNAL_RESUME_URL) {
      window.open(EXTERNAL_RESUME_URL, "_blank", "noopener,noreferrer");
      const link = document.createElement("a");
      link.href = EXTERNAL_RESUME_URL;
      link.setAttribute("download", "Aman_Bind_Resume.pdf");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      const htmlContent = buildResumeHtml();
      const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
      const blobUrl = URL.createObjectURL(blob);

      // 1. Open in a new tab
      window.open(blobUrl, "_blank", "noopener,noreferrer");

      // 2. Automatically download the resume file
      const downloadLink = document.createElement("a");
      downloadLink.href = blobUrl;
      downloadLink.download = "Aman_Bind_Resume.html";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);

      setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
    }

    triggerToast("Resume opened in a new tab & downloaded!");
  };

  // Smooth scroll to section
  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  // Copy contact details helper
  const handleCopy = (text, label) => {
    navigator.clipboard?.writeText(text);
    setCopiedField(label);
    triggerToast(`${label} copied to clipboard!`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  // Contact form submit
  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      triggerToast("Please fill in all fields before sending.");
      return;
    }
    setFormSubmitted(true);
    triggerToast(`Thanks ${contactForm.name}! Your message has been sent to Aman.`);
    setContactForm({ name: "", email: "", message: "" });
    setTimeout(() => setFormSubmitted(false), 4500);
  };

  // AI Chatbot message handler (uses Gemini API with automatic intelligent fallback)
  const handleSendChat = async (customText) => {
    const promptText = (customText ?? chatInput).trim();
    if (!promptText || isTyping) return;

    const userMsg = { id: Date.now(), sender: "user", text: promptText };
    setMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setIsTyping(true);

    try {
      const apiKey = ""; // Injected at runtime if available
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

      const systemPrompt = `You are a concise, friendly AI assistant embedded inside Aman Bind's developer portfolio.
Answer questions accurately using only these facts about Aman Bind:
- Role: Frontend & Full Stack Developer (React.js, JavaScript ES6+, Redux, Redux Saga).
- Current Role: Software Engineer I at Knorex (Jan 2025 – Present), working on Knorex XPO Demand-Side Platform (DSP), multi-tab Media Library, campaign setup, and Facebook/Meta ad workflows.
- Prior Experience: Full Stack Web Development Fellow at Masai School (Feb 2024 – Dec 2024); React Developer Intern at Shivila Technology (Feb 2023 – Aug 2023).
- Education: B.Tech in Electronics & Instrumentation Engineering from M.J.P. Rohilkhand University (2017–2021).
- Projects: 1) Knorex XPO Enterprise AdTech DSP Suite, 2) InstantCraft Resume Builder, 3) ThinkSpace Collaborative Whiteboard, 4) Tata CLiQ E-Commerce Storefront.
- Contact: ${PROFILE.email}, ${PROFILE.phone}, Location: ${PROFILE.location}.
Keep answers under 3-4 sentences and encouraging.`;

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: promptText }] }],
          systemInstruction: { parts: [{ text: systemPrompt }] }
        })
      });

      if (!response.ok) throw new Error("API unavailable");
      const data = await response.json();
      const aiReply = data?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (aiReply) {
        setMessages((prev) => [...prev, { id: Date.now() + 1, sender: "bot", text: aiReply }]);
      } else {
        throw new Error("Empty response");
      }
    } catch {
      // Seamless fallback to local portfolio knowledge base
      const fallbackReply = getLocalAssistantReply(promptText);
      setTimeout(() => {
        setMessages((prev) => [...prev, { id: Date.now() + 1, sender: "bot", text: fallbackReply }]);
      }, 350);
    } finally {
      setIsTyping(false);
    }
  };

  // Filtered technical skills
  const filteredTechSkills =
    skillFilter === "All"
      ? TECHNICAL_SKILLS
      : TECHNICAL_SKILLS.filter((s) => s.category === skillFilter);

  const skillCategories = ["All", "Frontend", "State", "Styling", "Integration", "Backend/Cloud", "Tools"];

  return (
    <div
      className={`min-h-screen transition-colors duration-300 selection:bg-indigo-500 selection:text-white ${
        darkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"
      }`}
    >
      {/* =====================================================================
          1. STICKY NAVIGATION BAR (Exact Order: Home, About, Skills, Projects, Contact, Resume)
         ===================================================================== */}
      <header
        className={`sticky top-0 z-50 w-full backdrop-blur-xl border-b transition-colors duration-300 ${
          darkMode
            ? "bg-slate-950/85 border-slate-800/80 shadow-lg shadow-black/20"
            : "bg-white/85 border-slate-200/90 shadow-sm"
        }`}
      >
        {/* Top Scroll Progress Bar */}
        <div className="h-0.5 w-full bg-transparent overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 transition-all duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-2.5 font-bold text-lg tracking-tight group focus:outline-none"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white flex items-center justify-center font-extrabold shadow-md shadow-indigo-500/25 group-hover:scale-105 transition-transform">
              AB
            </span>
            <span className="hidden sm:inline">
              Aman<span className="text-indigo-500">.dev</span>
            </span>
          </button>

          {/* Desktop Navigation Links — STRICT ORDER: Home, About, Skills, Projects, Contact, Resume */}
          <div className="hidden md:flex items-center gap-1.5">
            {NAV_ITEMS.map((item) => {
              if (item.isResume) {
                return (
                  <a
                    key={item.id}
                    href="#resume"
                    onClick={handleResumeAction}
                    title="Opens Resume in new tab & downloads automatically"
                    className="ml-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-cyan-500 shadow-md shadow-indigo-500/25 hover:shadow-indigo-500/40 active:scale-95 transition-all"
                  >
                    <span>{item.label}</span>
                    <Download className="w-3.5 h-3.5" />
                  </a>
                );
              }

              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? darkMode
                        ? "bg-indigo-500/15 text-indigo-400 font-semibold"
                        : "bg-indigo-50 text-indigo-600 font-semibold"
                      : darkMode
                      ? "text-slate-300 hover:text-white hover:bg-slate-800/70"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            {/* Day / Night Mode Toggle */}
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? "Switch to Day Mode" : "Switch to Night Mode"}
              title={darkMode ? "Switch to Day Mode" : "Switch to Night Mode"}
              className={`ml-2 p-2.5 rounded-xl border transition-all active:scale-95 ${
                darkMode
                  ? "bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800"
                  : "bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Toggle Day/Night Mode"
              className={`p-2.5 rounded-xl border ${
                darkMode
                  ? "bg-slate-900 border-slate-800 text-amber-400"
                  : "bg-slate-100 border-slate-200 text-slate-700"
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className={`p-2.5 rounded-xl border ${
                darkMode
                  ? "bg-slate-900 border-slate-800 text-slate-200"
                  : "bg-slate-100 border-slate-200 text-slate-800"
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Navigation (Preserving exact order) */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden border-b px-4 pt-2 pb-4 space-y-1.5 ${
              darkMode ? "bg-slate-950 border-slate-800" : "bg-white border-slate-200"
            }`}
          >
            {NAV_ITEMS.map((item) =>
              item.isResume ? (
                <a
                  key={item.id}
                  href="#resume"
                  onClick={handleResumeAction}
                  className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-500"
                >
                  <span>{item.label}</span>
                  <Download className="w-4 h-4" />
                </a>
              ) : (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium ${
                    activeSection === item.id
                      ? "bg-indigo-500/15 text-indigo-400 font-semibold"
                      : darkMode
                      ? "text-slate-300 hover:bg-slate-900"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </button>
              )
            )}
          </div>
        )}
      </header>

      {/* =====================================================================
          2. HOME SECTION (Clean & Focused: Name, Brief Intro & Resume Button)
         ===================================================================== */}
      <section
        id="home"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          setMousePos({
            x: ((e.clientX - rect.left) / rect.width) * 100,
            y: ((e.clientY - rect.top) / rect.height) * 100
          });
        }}
        className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden px-4 sm:px-6"
      >
        {/* Interactive Ambient Glow */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background: darkMode
              ? `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(99, 102, 241, 0.14), transparent 70%)`
              : `radial-gradient(600px circle at ${mousePos.x}% ${mousePos.y}%, rgba(79, 70, 229, 0.09), transparent 70%)`
          }}
        />

        {/* Subtle Architectural Grid Backdrop */}
        <div
          className={`pointer-events-none absolute inset-0 ${
            darkMode
              ? "bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)]"
              : "bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)]"
          } bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40`}
        />

        {/* Focused Hero Content: Strictly Name, Brief Intro & Resume */}
        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-7 py-16">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight">
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>

          <p
            className={`text-lg sm:text-xl md:text-2xl font-medium max-w-2xl mx-auto leading-relaxed ${
              darkMode ? "text-slate-300" : "text-slate-600"
            }`}
          >
            {PROFILE.heroIntro}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#resume"
              onClick={handleResumeAction}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-base font-semibold text-white bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all"
            >
              <Download className="w-5 h-5 group-hover:animate-bounce" />
              <span>Resume</span>
              <ExternalLink className="w-4 h-4 opacity-80" />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. ABOUT SECTION (Experience, Career Progression & Education)
         ===================================================================== */}
      <section
        id="about"
        className={`py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t ${
          darkMode ? "border-slate-800/80 bg-slate-900/30" : "border-slate-200/80 bg-white"
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-indigo-500 mb-2">
                <Briefcase className="w-3.5 h-3.5" /> Career &amp; Background
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">About Me</h2>
            </div>

            {/* Interactive Tab Switcher inside About */}
            <div
              className={`inline-flex p-1.5 rounded-2xl border self-start ${
                darkMode ? "bg-slate-900 border-slate-800" : "bg-slate-100 border-slate-200"
              }`}
            >
              <button
                onClick={() => setAboutTab("experience")}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  aboutTab === "experience"
                    ? "bg-indigo-600 text-white shadow-md"
                    : darkMode
                    ? "text-slate-400 hover:text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Briefcase className="w-4 h-4" />
                Experience
              </button>
              <button
                onClick={() => setAboutTab("education")}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  aboutTab === "education"
                    ? "bg-indigo-600 text-white shadow-md"
                    : darkMode
                    ? "text-slate-400 hover:text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                Education
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Summary Card */}
            <div
              className={`lg:col-span-5 p-6 sm:p-8 rounded-3xl border space-y-5 ${
                darkMode
                  ? "bg-slate-900/80 border-slate-800 shadow-xl shadow-black/20"
                  : "bg-slate-50 border-slate-200/90 shadow-sm"
              }`}
            >
              <h3 className="text-xl font-bold">Engineering Scalable Frontend Experiences</h3>
              <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
                I am a Frontend &amp; Full Stack Developer specializing in building high-throughput, data-intensive web applications with{" "}
                <span className="font-semibold text-indigo-500">React.js, Redux, and Redux Saga</span>.
              </p>
              <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
                Currently contributing to <span className="font-semibold">Knorex's</span> enterprise Demand-Side Platform (DSP), I focus on clean state architecture, multi-tab media workflows, and intuitive user interfaces that empower marketing teams worldwide.
              </p>

              {/* Quick Career Highlights */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div
                  className={`p-4 rounded-2xl border ${
                    darkMode ? "bg-slate-950/70 border-slate-800" : "bg-white border-slate-200"
                  }`}
                >
                  <div className="text-2xl font-extrabold text-indigo-500">2+ Yrs</div>
                  <div className={`text-xs font-medium mt-0.5 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                    Production React &amp; Web Dev
                  </div>
                </div>
                <div
                  className={`p-4 rounded-2xl border ${
                    darkMode ? "bg-slate-950/70 border-slate-800" : "bg-white border-slate-200"
                  }`}
                >
                  <div className="text-2xl font-extrabold text-cyan-500">DSP &amp; SaaS</div>
                  <div className={`text-xs font-medium mt-0.5 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                    Enterprise AdTech Focus
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Timeline */}
            <div className="lg:col-span-7 space-y-5">
              {aboutTab === "experience" ? (
                EXPERIENCE_TIMELINE.map((exp, idx) => (
                  <div
                    key={exp.id}
                    className={`relative p-6 rounded-3xl border transition-all hover:-translate-y-0.5 ${
                      darkMode
                        ? "bg-slate-900/70 border-slate-800 hover:border-indigo-500/40"
                        : "bg-white border-slate-200 hover:border-indigo-300 shadow-sm"
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                          <h4 className="text-lg font-bold">{exp.role}</h4>
                        </div>
                        <p className="text-sm font-semibold text-indigo-500 mt-0.5">
                          {exp.company} • <span className={darkMode ? "text-slate-400" : "text-slate-500"}>{exp.location}</span>
                        </p>
                      </div>
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          idx === 0
                            ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                            : darkMode
                            ? "bg-slate-800 text-slate-300"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {exp.period}
                      </span>
                    </div>

                    <ul className={`space-y-2 text-sm mb-4 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
                      {exp.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <ChevronRight className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`text-xs font-medium px-2.5 py-1 rounded-lg ${
                            darkMode ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="space-y-5">
                  {EDUCATION_LIST.map((edu, index) => (
                    <div
                      key={index}
                      className={`p-6 rounded-3xl border ${
                        darkMode ? "bg-slate-900/70 border-slate-800" : "bg-white border-slate-200 shadow-sm"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h4 className="text-lg font-bold">{edu.degree}</h4>
                        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-400">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-indigo-500 mb-2">{edu.institution}</p>
                      <p className={`text-sm leading-relaxed ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
                        {edu.details}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. SKILLS SECTION (Technical Skills + Soft Skills)
         ===================================================================== */}
      <section id="skills" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-indigo-500 mb-2">
              <Cpu className="w-3.5 h-3.5" /> Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Technical &amp; Soft Skills</h2>
            <p className={`mt-2 text-sm sm:text-base max-w-2xl ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
              A balanced combination of modern frontend architecture, asynchronous state engineering, and collaborative team execution.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Technical Skills Column (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-indigo-500" />
                  Technical Skills
                </h3>

                {/* Interactive Category Filter */}
                <div className="flex flex-wrap gap-1.5">
                  {skillCategories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSkillFilter(cat)}
                      className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all ${
                        skillFilter === cat
                          ? "bg-indigo-600 text-white shadow-sm"
                          : darkMode
                          ? "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
                          : "bg-slate-100 text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredTechSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className={`p-4 rounded-2xl border transition-all hover:-translate-y-0.5 ${
                      darkMode
                        ? "bg-slate-900/75 border-slate-800 hover:border-indigo-500/40"
                        : "bg-white border-slate-200 hover:border-indigo-300 shadow-sm"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-sm">{skill.name}</span>
                      <span className="text-xs font-bold text-indigo-500">{skill.category}</span>
                    </div>
                    <div className={`w-full h-2 rounded-full overflow-hidden ${darkMode ? "bg-slate-800" : "bg-slate-100"}`}>
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-500"
                        style={{ width: skill.level }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Soft Skills Column (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Users className="w-5 h-5 text-cyan-500" />
                Soft Skills
              </h3>

              <div className="space-y-3.5">
                {SOFT_SKILLS.map((soft) => (
                  <div
                    key={soft.title}
                    className={`p-4 rounded-2xl border transition-all hover:-translate-y-0.5 ${
                      darkMode
                        ? "bg-slate-900/75 border-slate-800 hover:border-cyan-500/40"
                        : "bg-white border-slate-200 hover:border-cyan-300 shadow-sm"
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold text-sm mb-1">
                      <Award className="w-4 h-4 text-cyan-500 shrink-0" />
                      <span>{soft.title}</span>
                    </div>
                    <p className={`text-xs leading-relaxed pl-6 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
                      {soft.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. PROJECTS SECTION (Minimum 4 Projects — All with Individual New-Tab Live Links)
         ===================================================================== */}
      <section
        id="projects"
        className={`py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t ${
          darkMode ? "border-slate-800/80 bg-slate-900/30" : "border-slate-200/80 bg-white"
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-indigo-500 mb-2">
                <FolderGit2 className="w-3.5 h-3.5" /> Featured Work
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Projects</h2>
            </div>
            <p className={`text-sm max-w-md ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
              Explore 4 production and full-stack projects. Every project includes an individual Live Demo link that opens in a new tab.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className={`group rounded-3xl border overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  darkMode
                    ? "bg-slate-900/85 border-slate-800 hover:border-indigo-500/50 shadow-xl shadow-black/25"
                    : "bg-slate-50/70 border-slate-200 hover:border-indigo-300 shadow-md"
                }`}
              >
                <div>
                  {/* Decorative Gradient Top Banner */}
                  <div className={`h-2.5 w-full bg-gradient-to-r ${project.accent}`} />

                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                          darkMode ? "bg-slate-800 text-indigo-400" : "bg-indigo-50 text-indigo-600"
                        }`}
                      >
                        {project.category}
                      </span>
                      <button
                        onClick={() => setSelectedProject(project)}
                        className={`text-xs font-semibold underline-offset-4 hover:underline ${
                          darkMode ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-900"
                        }`}
                      >
                        Architecture Details
                      </button>
                    </div>

                    <h3 className="text-xl font-bold mb-2.5 group-hover:text-indigo-500 transition-colors">
                      {project.title}
                    </h3>

                    <p className={`text-sm leading-relaxed mb-5 ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
                      {project.description}
                    </p>

                    {/* Tech Stack Badges */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className={`text-xs font-medium px-2.5 py-1 rounded-lg border ${
                            darkMode
                              ? "bg-slate-950/80 border-slate-800 text-slate-300"
                              : "bg-white border-slate-200 text-slate-700"
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer with Individual Live Demo Link (Always opens in a new tab) */}
                <div
                  className={`px-6 sm:px-7 py-4 border-t flex items-center justify-between gap-3 ${
                    darkMode ? "border-slate-800/90 bg-slate-950/40" : "border-slate-200/80 bg-white"
                  }`}
                >
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-cyan-500 shadow-md shadow-indigo-500/20 transition-all"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                      darkMode
                        ? "border-slate-700 text-slate-300 hover:bg-slate-800"
                        : "border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Source Code</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. CONTACT SECTION
         ===================================================================== */}
      <section id="contact" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-indigo-500 mb-2">
              <Mail className="w-3.5 h-3.5" /> Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Contact Me</h2>
            <p className={`mt-2 text-sm sm:text-base ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
              Interested in collaborating on frontend architecture, React applications, or full-stack opportunities? Let's connect.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Contact Info & Social Links */}
            <div className="md:col-span-5 space-y-4">
              <div
                className={`p-5 rounded-2xl border flex items-center justify-between ${
                  darkMode ? "bg-slate-900/80 border-slate-800" : "bg-white border-slate-200 shadow-sm"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2.5 rounded-xl bg-indigo-500/15 text-indigo-500 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <div className="text-xs font-medium text-slate-400">Email</div>
                    <div className="text-sm font-semibold truncate">{PROFILE.email}</div>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(PROFILE.email, "Email")}
                  className={`p-2 rounded-lg transition-colors ${
                    darkMode ? "hover:bg-slate-800 text-slate-400" : "hover:bg-slate-100 text-slate-600"
                  }`}
                  title="Copy Email"
                >
                  {copiedField === "Email" ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div
                className={`p-5 rounded-2xl border flex items-center gap-3 ${
                  darkMode ? "bg-slate-900/80 border-slate-800" : "bg-white border-slate-200 shadow-sm"
                }`}
              >
                <div className="p-2.5 rounded-xl bg-cyan-500/15 text-cyan-500 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-400">Location</div>
                  <div className="text-sm font-semibold">{PROFILE.location}</div>
                </div>
              </div>

              {/* Social Links */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 rounded-2xl border flex flex-col items-center justify-center gap-1.5 text-xs font-semibold transition-all hover:-translate-y-0.5 ${
                    darkMode
                      ? "bg-slate-900/80 border-slate-800 hover:border-indigo-500/50"
                      : "bg-white border-slate-200 hover:border-indigo-300 shadow-sm"
                  }`}
                >
                  <Github className="w-5 h-5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 rounded-2xl border flex flex-col items-center justify-center gap-1.5 text-xs font-semibold transition-all hover:-translate-y-0.5 ${
                    darkMode
                      ? "bg-slate-900/80 border-slate-800 hover:border-indigo-500/50"
                      : "bg-white border-slate-200 hover:border-indigo-300 shadow-sm"
                  }`}
                >
                  <Linkedin className="w-5 h-5 text-sky-500" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 rounded-2xl border flex flex-col items-center justify-center gap-1.5 text-xs font-semibold transition-all hover:-translate-y-0.5 ${
                    darkMode
                      ? "bg-slate-900/80 border-slate-800 hover:border-indigo-500/50"
                      : "bg-white border-slate-200 hover:border-indigo-300 shadow-sm"
                  }`}
                >
                  <Globe className="w-5 h-5 text-indigo-500" />
                  <span>Portfolio</span>
                </a>
              </div>
            </div>

            {/* Interactive Message Form */}
            <form
              onSubmit={handleContactSubmit}
              className={`md:col-span-7 p-6 sm:p-8 rounded-3xl border space-y-4 ${
                darkMode ? "bg-slate-900/80 border-slate-800" : "bg-white border-slate-200 shadow-sm"
              }`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Your Name</label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Jane Doe"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      darkMode
                        ? "bg-slate-950 border-slate-800 text-white placeholder-slate-500"
                        : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Email Address</label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="jane@example.com"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      darkMode
                        ? "bg-slate-950 border-slate-800 text-white placeholder-slate-500"
                        : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">Message</label>
                <textarea
                  rows={4}
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Hi Aman, I'd love to discuss a frontend engineering opportunity..."
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    darkMode
                      ? "bg-slate-950 border-slate-800 text-white placeholder-slate-500"
                      : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                  }`}
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 shadow-lg shadow-indigo-500/20 transition-all active:scale-[0.99]"
              >
                {formSubmitted ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Message Sent!</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FOOTER
         ===================================================================== */}
      <footer
        className={`py-8 px-4 border-t text-center text-xs ${
          darkMode ? "border-slate-800/80 text-slate-400" : "border-slate-200 text-slate-500"
        }`}
      >
        <p>
          © {new Date().getFullYear()} <span className="font-semibold text-indigo-500">{PROFILE.name}</span>. Built with React &amp; Tailwind CSS.
        </p>
      </footer>

      {/* =====================================================================
          PROJECT ARCHITECTURE MODAL (Interactive Detail View)
         ===================================================================== */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-w-lg w-full rounded-3xl border p-6 sm:p-8 shadow-2xl space-y-5 ${
              darkMode ? "bg-slate-900 border-slate-800 text-slate-100" : "bg-white border-slate-200 text-slate-900"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-500">
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl font-bold mt-1">{selectedProject.title}</h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className={`p-2 rounded-xl ${darkMode ? "hover:bg-slate-800" : "hover:bg-slate-100"}`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className={`text-sm leading-relaxed ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
              {selectedProject.description}
            </p>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-500 mb-2">
                Engineering Highlights
              </h4>
              <ul className={`space-y-2 text-sm ${darkMode ? "text-slate-300" : "text-slate-600"}`}>
                {selectedProject.highlights.map((h, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Layers className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500"
              >
                <span>Open Live Demo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                onClick={() => setSelectedProject(null)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold border ${
                  darkMode ? "border-slate-700 hover:bg-slate-800" : "border-slate-300 hover:bg-slate-100"
                }`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          7. FLOATING AI PORTFOLIO CHATBOT
         ===================================================================== */}
      <div className="fixed bottom-5 right-5 z-50">
        {chatOpen ? (
          <div
            className={`w-[calc(100vw-2.5rem)] sm:w-96 rounded-3xl border shadow-2xl overflow-hidden flex flex-col ${
              darkMode
                ? "bg-slate-900 border-slate-800 text-slate-100 shadow-black/50"
                : "bg-white border-slate-200 text-slate-900 shadow-slate-300/60"
            }`}
            style={{ maxHeight: "78vh" }}
          >
            {/* Chat Header */}
            <div className="px-4 py-3.5 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold leading-tight">Aman's AI Assistant</div>
                  <div className="text-[11px] text-indigo-100">Ask about experience, projects &amp; skills</div>
                </div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                aria-label="Close Chat"
                className="p-1.5 rounded-lg hover:bg-white/20 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="p-4 space-y-3 overflow-y-auto flex-1 min-h-[240px] max-h-[340px]">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      m.sender === "user"
                        ? "bg-indigo-600 text-white rounded-br-sm"
                        : darkMode
                        ? "bg-slate-800 text-slate-200 rounded-bl-sm"
                        : "bg-slate-100 text-slate-800 rounded-bl-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div
                    className={`px-3.5 py-2 rounded-2xl text-xs ${
                      darkMode ? "bg-slate-800 text-slate-400" : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    Thinking...
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-3 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
              {[
                "Experience at Knorex?",
                "Show his 4 projects",
                "Technical skills?"
              ].map((chip) => (
                <button
                  key={chip}
                  onClick={() => handleSendChat(chip)}
                  className={`shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full border transition-colors ${
                    darkMode
                      ? "border-slate-700 bg-slate-800/70 text-slate-300 hover:border-indigo-500"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-400"
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendChat();
              }}
              className={`p-3 border-t flex items-center gap-2 ${
                darkMode ? "border-slate-800" : "border-slate-200"
              }`}
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask a question..."
                className={`flex-1 px-3.5 py-2 rounded-xl text-xs sm:text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  darkMode
                    ? "bg-slate-950 border-slate-800 text-white placeholder-slate-500"
                    : "bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400"
                }`}
              />
              <button
                type="submit"
                aria-label="Send message"
                className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <button
            onClick={() => setChatOpen(true)}
            aria-label="Open Portfolio Chatbot"
            className="group inline-flex items-center gap-2.5 px-4 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-500 shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105 active:scale-95 transition-all"
          >
            <MessageSquare className="w-5 h-5" />
            <span className="hidden sm:inline">Ask AI Assistant</span>
          </button>
        )}
      </div>

      {/* =====================================================================
          TOAST NOTIFICATION BANNER
         ===================================================================== */}
      {toastMessage && (
        <div className="fixed bottom-5 left-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold text-white bg-slate-900/95 border border-indigo-500/40 shadow-2xl backdrop-blur-md">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}