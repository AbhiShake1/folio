// ============================================================
// Site Configuration
// ============================================================

export interface SiteConfig {
  language: string;
  brandName: string;
}

export const siteConfig: SiteConfig = {
  language: "en",
  brandName: "Abhishek Pandey",
};

// ============================================================
// Navigation
// ============================================================

export interface NavLink {
  label: string;
  href: string;
}

export interface NavigationConfig {
  links: NavLink[];
  ctaText: string;
}

export const navigationConfig: NavigationConfig = {
  links: [
    { label: "Expertise", href: "#curriculum" },
    { label: "Approach", href: "#cinematic" },
    { label: "Projects", href: "#alumni" },
    { label: "Contact", href: "#footer" },
  ],
  ctaText: "Hire me",
};

// ============================================================
// Hero
// ============================================================

export interface HeroConfig {
  title: string;
  subtitleLine1: string;
  subtitleLine2: string;
  ctaText: string;
}

export const heroConfig: HeroConfig = {
  title: "Abhishek Pandey",
  subtitleLine1:
    "I build software that ships. 4+ years of making things work across mobile and web.",
  subtitleLine2:
    "These days I'm pushing AI past its limits — autonomous systems, computer use, and orchestration that feels like magic.",
  ctaText: "See what I've built",
};

// ============================================================
// Capabilities (Curriculum section)
// ============================================================

export interface CapabilityItem {
  title: string;
  slug: string;
  description: string;
  image: string;
}

export interface CapabilitiesConfig {
  sectionLabel: string;
  items: CapabilityItem[];
}

export const capabilitiesConfig: CapabilitiesConfig = {
  sectionLabel: "EXPERTISE",
  items: [
    {
      title: "AI & LLM Engineering",
      slug: "ai-llm-engineering",
      description:
        "I've integrated LLMs into production products — not toy demos. OpenAI, Anthropic, Gemini. RAG, custom Claude Code skills, and the messy reality of rate limits, streaming, and cost control.",
      image: "images/capability-1.jpg",
    },
    {
      title: "Fullstack Web Systems",
      slug: "fullstack-systems",
      description:
        "React, Next.js, TypeScript, Node.js, PostgreSQL, Redis, tRPC. I own the whole stack — from database schema to pixel. Remote-first, async, ship fast.",
      image: "images/capability-2.jpg",
    },
    {
      title: "Agent Orchestration",
      slug: "agent-orchestration",
      description:
        "Multi-agent frameworks with self-healing loops and real-time coordination. Specialized agents with explicit handoffs, not one model pretending to do everything.",
      image: "images/capability-3.jpg",
    },
    {
      title: "Mobile Engineering",
      slug: "mobile-engineering",
      description:
        "Flutter apps in production for fintech, serving 1M+ users. I care about crashes, state management, and the difference between works-on-my-machine and works-at-scale.",
      image: "images/capability-4.jpg",
    },
  ],
};

// ============================================================
// Capability Detail (sub-pages)
// ============================================================

export interface CapabilityDetailData {
  title: string;
  subtitle: string;
  paragraphs: string[];
}

export interface CapabilityDetailConfig {
  sectionLabel: string;
  backLinkText: string;
  prevLabel: string;
  nextLabel: string;
  notFoundText: string;
  capabilities: Record<string, CapabilityDetailData>;
}

export const capabilityDetailConfig: CapabilityDetailConfig = {
  sectionLabel: "Capability",
  backLinkText: "Back to home",
  prevLabel: "Previous",
  nextLabel: "Next",
  notFoundText: "Capability not found.",
  capabilities: {
    "ai-llm-engineering": {
      title: "AI & LLM Engineering",
      subtitle: "Making autonomous AI actually autonomous — at scale, with proof.",
      paragraphs: [
        "AI is already past API calls. It's in cloud code, Kimi code, and everywhere. What I focus on is making sure autonomous actions are actually autonomous for large workflows — with verification proofs, not just promises. I build systems that orchestrate multi-step workflows, operate computers end-to-end, and verify their own output so you don't have to babysit them.",
        "My work spans OpenAI, Anthropic Claude, and Gemini — but the real challenge isn't calling the model, it's making the agent trustworthy at scale. I've built self-healing loops, explicit handoff protocols, and verification harnesses that prove the work got done right. The taskflow-skill and agents-mcp spec are part of this: standardizing how agents expose tools, verify results, and recover from failure.",
        "Production autonomy means more than handling rate limits and retries. It means verification — screenshots, logs, test passes, and audit trails that prove the agent did what it said. I architect for the messy reality of large workflows where one wrong step cascades, and I build the guardrails that keep autonomy from becoming chaos.",
      ],
    },
    "fullstack-systems": {
      title: "Fullstack Web Systems",
      subtitle: "End-to-end ownership from schema to pixel.",
      paragraphs: [
        "I've built and maintained scalable fullstack applications across multiple product lines using React, Next.js, TypeScript, and tRPC. I own the entire stack: frontend interfaces, backend services, database schemas, caching strategies, and deployment pipelines.",
        "At Growthzilla, I managed PostgreSQL schema design and Redis caching for performance-critical paths. I handled AWS deployment and infrastructure, implemented OAuth 2.0 authentication flows, and integrated numerous third-party APIs. Working in a fully remote, async-first environment taught me to ship fast and communicate clearly.",
        "My frontend work emphasizes type safety and performance — from tRPC's end-to-end type inference to careful bundle optimization. On the backend, I favor explicit schema design with Drizzle ORM, strategic Redis caching, and clean API boundaries.",
      ],
    },
    "agent-orchestration": {
      title: "Agent Orchestration",
      subtitle: "Specialized agents, explicit handoffs, real-time recovery.",
      paragraphs: [
        "The future of AI isn't one model doing everything — it's a team of specialized agents working together. I've spent the last stretch of my career solving exactly this: how do you coordinate multiple AI agents so they don't step on each other, handle failures gracefully, and produce coherent results?",
        "Iris-chan is the flagship example: a persistent desktop AI that commands a coordinated team of agents through voice alone, with a self-healing architecture that detects failure, reroutes, and recovers without human intervention. Ship Fast AI generates complete deployable websites in 10-20 seconds using the same multi-agent model.",
        "My open-source work includes taskflow (YAML-driven orchestration for Claude Code, Codex, and OpenCode) and agents-mcp (canonical spec for Agent MCP providers). These tools standardize how agents expose and consume tools via the Model Context Protocol.",
      ],
    },
    "mobile-engineering": {
      title: "Mobile Engineering",
      subtitle: "Cross-platform apps that scale to millions.",
      paragraphs: [
        "At Khalti, Nepal's leading digital wallet, I worked on core features serving 1M+ active users. I reduced crashes and improved performance through targeted state management refactors and UI audits, while building secure integrations with banking partners via RESTful APIs and OAuth flows.",
        "My mobile work spans the full Flutter/Dart ecosystem — from clean architecture and code generation to platform channel integration. I started as an intern at Tathyakar, where I picked up state management patterns, code generation, and RESTful API integration, then rapidly progressed to shipping production features.",
        "Whether it's a fintech wallet handling real money or a consumer app requiring pixel-perfect UI, I bring the same discipline: thorough testing, careful state management, and obsessive attention to the user experience.",
      ],
    },
  },
};

// ============================================================
// Architecture (CinematicVision section)
// ============================================================

export interface ArchitectureConfig {
  sectionLabel: string;
  videoPath: string;
  title: string;
  description: string;
}

export const architectureConfig: ArchitectureConfig = {
  sectionLabel: "APPROACH",
  videoPath: "/videos/cinematic-vision.mp4",
  title: "Orchestrating Autonomous Systems",
  description:
    "AI is already useful for shipping real products. What excites me is pushing it beyond its limits — building agents that autonomously operate computers, self-heal when they fail, and orchestrate complex workflows without human hand-holding. I architect systems where specialized agents hand off tasks, recover from errors, and produce coherent results. The result isn't just useful software — it's software that feels like magic.",
};

// ============================================================
// Research (AlumniArchives section)
// ============================================================

export interface ResearchProject {
  title: string;
  year: string;
  discipline: string;
  image: string;
  collaborators?: string;
}

export interface ResearchConfig {
  sectionLabel: string;
  projects: ResearchProject[];
}

export const researchConfig: ResearchConfig = {
  sectionLabel: "PROJECTS & WORK",
  projects: [
    {
      title: "Iris-chan",
      year: "2026",
      discipline: "Voice AI / Electron",
      image: "images/research-1.jpg",
      collaborators: "with Livio Gamma",
    },
    {
      title: "taskflow",
      year: "2026",
      discipline: "Agent Framework",
      image: "images/research-2.jpg",
    },
    {
      title: "agents-mcp",
      year: "2026",
      discipline: "MCP Protocol",
      image: "images/research-3.jpg",
      collaborators: "with David",
    },
    {
      title: "Ship Fast AI",
      year: "2026",
      discipline: "AI Generation",
      image: "images/research-4.jpg",
      collaborators: "with Livio Gamma",
    },
    {
      title: "Growthzilla",
      year: "2024-2026",
      discipline: "Fullstack / Remote",
      image: "images/research-1.jpg",
    },
    {
      title: "Khalti",
      year: "2023-2024",
      discipline: "Fintech / Flutter",
      image: "images/research-2.jpg",
    },
    {
      title: "EngineeringDote",
      year: "2022-2023",
      discipline: "Flutter / Mobile",
      image: "images/research-3.jpg",
    },
    {
      title: "Tathyakar",
      year: "2021-2022",
      discipline: "Internship",
      image: "images/research-4.jpg",
    },
  ],
};

// ============================================================
// Footer
// ============================================================

export interface FooterLinkColumn {
  title: string;
  links: FooterBottomLink[];
}

export interface FooterBottomLink {
  label: string;
  href: string;
}

export interface FooterConfig {
  heading: string;
  columns: FooterLinkColumn[];
  copyright: string;
  bottomLinks: FooterBottomLink[];
}

export const footerConfig: FooterConfig = {
  heading: "Let's build something.",
  columns: [
    {
      title: "CONNECT",
      links: [
        { label: "GitHub", href: "https://github.com/AbhiShake1" },
        { label: "Devpost", href: "https://devpost.com/AbhiShake1" },
        { label: "Email", href: "mailto:abhi.shake.np@gmail.com" },
        { label: "Resume", href: "/resume.pdf" },
      ],
    },
    {
      title: "LOCATION",
      links: [
        { label: "Lalitpur, Nepal", href: "#" },
        { label: "+977-9866-238-248", href: "tel:+977-9866-238-248" },
      ],
    },
  ],
  copyright: "\u00A9 2026 Abhishek Pandey. All rights reserved.",
  bottomLinks: [
    { label: "GitHub", href: "https://github.com/AbhiShake1" },
    { label: "Devpost", href: "https://devpost.com/AbhiShake1" },
    { label: "Email", href: "mailto:abhi.shake.np@gmail.com" },
    { label: "Phone", href: "tel:+977-9866-238-248" },
  ],
};
