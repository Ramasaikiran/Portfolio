import { Project, SkillCategory, Achievement, SocialLink, Experience } from "@/types";

/**
 * Personal Information
 */
export const PERSONAL_INFO = {
    name: "Rama Sai Kiran Medam",
    title: "Full-Stack Engineer | AI Product Builder | Java Developer",
    tagline: "Shipping production AI apps that solve real problems",
    bio: "Computer Science graduate (ACE Engineering College) who ships. I've built and deployed 3 full-stack platforms solo, from database design through production, spanning Java/Spring Boot, Node.js, and React. As an AI Developer Intern at Swecha, I cut production hallucination risk by 15% through structured debugging of multi-stage inference pipelines. Now looking to bring that same build-and-ship instinct to a full-time engineering team.",
    email: "ramasaikiranm@gmail.com",
    location: "Hyderabad, India",
    college: "ACE Engineering College",
    cgpa: "8.45",
    graduation: "2026",
    summary:
        "Computer Science graduate who ships. I build and deploy full-stack products solo. ApplyMate, my job application platform, has 100+ active users. At Swecha I cut production hallucination risk by 15%.",
    resumeUrl: "/resume.pdf",
} as const;

/**
 * Social Links
 */
export const SOCIAL_LINKS: SocialLink[] = [
    {
        name: "GitHub",
        url: "https://github.com/Ramasaikiran",
        icon: "github",
    },
    {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/ramasaikiranmedam/",
        icon: "linkedin",
    },
    {
        name: "Email",
        url: "mailto:ramasaikiranm@gmail.com",
        icon: "mail",
    },
    {
        name: "Substack",
        url: "https://substack.com/@kiran9588",
        icon: "rss",
    },
];

/**
 * Navigation Links
 */
export const NAV_LINKS = [
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Achievements", href: "#achievements" },
    { label: "Writing", href: "#writing" },
    { label: "Contact", href: "#contact" },
] as const;

/**
 * Projects / Case Studies
 */
export const PROJECTS: Project[] = [
    {
        id: "idea-audit",
        title: "Idea Audit",
        description: "A structured idea validation tool for founders, developers, and creators to evaluate ideas using scoring criteria before investing time and resources.",
        challenge:
            "Founders and developers often invest time in ideas without structured evaluation. The challenge was to build a simple, repeatable scoring system that works across startups, products, and hackathon projects.",
        solution:
            "Built a scoring engine with customizable criteria that evaluates ideas across multiple dimensions. Integrated Claude API for AI-assisted feedback and structured the output to give clear, actionable validation results.",
        techStack: [
            "Python",
            "JavaScript",
            "ClaudeAPI",
            "React",
            "SQL",
        ],
        github: "https://github.com/Ramasaikiran/Idea-audit",
        liveUrl: "https://idea-audit.vercel.app/",
        metrics: [
            { label: "Accuracy", value: "87%" },
        ],
    },
    {
        id: "safe-her",
        title: "Safe Her",
        description: "Women's travel safety platform with AI-powered SOS assistant.",
        challenge:
            "Women travellers in India lack a reliable, real-time safety net that connects them to verified guides and emergency response without friction.",
        solution:
            "Built a dual-role platform for travellers and guides with a RAG-powered AI safety assistant, OTP-based auth, SOS push notifications, and Aadhaar e-KYC scaffolding for guide verification.",
        techStack: [
            "React",
            "TypeScript",
            "Supabase",
            "PostgreSQL",
            "Tailwind",
        ],
        github: "https://github.com/Ramasaikiran/Safe-Her",
        liveUrl: "https://safe-her-pi.vercel.app/",
        metrics: [
            { label: "Roles", value: "2 (Traveller/Guide)" },
        ],
    },
    {
        id: "nyaya-ai",
        title: "NyayaAI",
        description: "Role-based legal AI platform for petition drafting and lawyer KYC.",
        challenge:
            "Legal petition drafting is slow and inaccessible, and platforms connecting users to verified lawyers need strict role-based control.",
        solution:
            "Built a role-based access control system for lawyers, users, and admins, with AI-assisted petition drafting and a lawyer KYC pipeline.",
        techStack: [
            "React",
            "JavaScript",
            "Node.js",
            "PostgreSQL",
        ],
        github: "https://github.com/Ramasaikiran/NyayaAI",
        liveUrl: "https://nyaya-ai-s38w-k87qjg2qd-kirans-projects-9ede22f9.vercel.app/",
        metrics: [
            { label: "Roles", value: "3 (Lawyer/User/Admin)" },
        ],
    },
    {
        id: "applymate",
        title: "ApplyMate",
        description: "Subscription-based job application delegation platform for Indian job seekers.",
        challenge:
            "Job seekers in India spend hours manually applying to roles with little to show for it, and need a trustworthy way to hand off applications with transparent payment and refund handling.",
        solution:
            "Built a subscription-based platform that applies to jobs on the user's behalf, with Razorpay-backed payments and refunds, OTP-based auth, an admin panel for application tracking, and a hackathon discovery feature.",
        techStack: [
            "React",
            "Node.js",
            "Supabase",
            "PostgreSQL",
            "Razorpay",
        ],
        github: "https://github.com/Ramasaikiran/applymate",
        liveUrl: "https://applymate.in/",
        highlight: "100+ active users",
        metrics: [
            { label: "Active users", value: "100+" },
        ],
    },
];

/**
 * Skills grouped by category
 */
export const SKILLS: SkillCategory[] = [
    {
        category: "Frontend",
        skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind"],
    },
    {
        category: "Programming Language",
        skills: ["Java"],
    },
    {
        category: "Backend",
        skills: ["Node.js", "Spring Boot"],
    },
    {
        category: "Database",
        skills: ["SQL", "PostgreSQL"],
    },
    {
        category: "AI Tools",
        skills: ["Claude Code", "Codex", "Antigravity"],
    },
    {
        category: "Core CS Concepts",
        skills: [
            "Data Structures and Algorithms",
            "Object Oriented Programming",
            "System Design",
        ],
    },
];

/**
 * Work Experience
 */
export const EXPERIENCE: Experience[] = [
    {
        id: "swecha-ai-intern",
        role: "AI Developer Intern",
        company: "Swecha",
        duration: "May 2025 - June 2025",
        bullets: [
            "Reduced production hallucination risk by 15% through structured debugging and root cause analysis across multi-stage inference pipelines",
        ],
    },
];

/**
 * Education
 */
export const EDUCATION = {
    school: PERSONAL_INFO.college,
    degree: "B.Tech, Computer Science and Engineering",
    detail: `CGPA ${PERSONAL_INFO.cgpa}`,
    period: `Class of ${PERSONAL_INFO.graduation}`,
} as const;

/**
 * Writing
 */
export const WRITING = [
    {
        id: "ai-with-rsk",
        title: "AI With RSK",
        platform: "LinkedIn newsletter",
        description: "Weekly AI newsletter for students and early-career professionals. 600+ subscribers.",
        url: "https://www.linkedin.com/newsletters/ai-with-rsk-7419336319350370307",
        cta: "Read on LinkedIn",
    },
    {
        id: "substack",
        title: "Kiran on Substack",
        platform: "Substack",
        description: "Longer posts on what I build and learn.",
        url: "https://substack.com/@kiran9588",
        cta: "Read on Substack",
    },
] as const;

/**
 * Achievements and Certifications
 */
export const ACHIEVEMENTS: Achievement[] = [
    {
        id: "google-genai-exchange",
        title: "Google GenAI Exchange Hackathon",
        issuer: "Google",
        date: "2025",
        description: "Participant, Google GenAI Exchange Hackathon",
    },
    {
        id: "openai-buildathon",
        title: "OpenAI Buildathon Runner-up",
        issuer: "OpenAI & NxtWave",
        date: "2025",
        description: "Runner-up, OpenAI Buildathon",
    },
    {
        id: "java-fullstack-cert",
        title: "Java Full-Stack Certification",
        issuer: "Wipro TalentNext",
        date: "2025",
        description: "Java Full-Stack Certification, Wipro TalentNext",
    },
];
