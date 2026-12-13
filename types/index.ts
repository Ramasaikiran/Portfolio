/**
 * Project/Case Study type definition
 */
export interface Project {
    id: string;
    title: string;
    description: string;
    challenge: string;
    solution: string;
    techStack: string[];
    github?: string;
    liveUrl?: string;
    metrics?: {
        label: string;
        value: string;
    }[];
    image?: string;
    /** One-line proof point shown on the project row. */
    highlight?: string;
}

/**
 * Skill category type
 */
export interface SkillCategory {
    category: string;
    skills: string[];
}

/**
 * Work experience type
 */
export interface Experience {
    id: string;
    role: string;
    company: string;
    duration: string;
    bullets: string[];
}

/**
 * Achievement type
 */
export interface Achievement {
    id: string;
    title: string;
    issuer: string;
    date: string;
    description?: string;
    link?: string;
}

/**
 * Social link type
 */
export interface SocialLink {
    name: string;
    url: string;
    icon: string;
}
