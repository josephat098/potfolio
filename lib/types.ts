export type SkillLevel =
  | "Learning"
  | "Beginner"
  | "Intermediate"
  | "Practical Experience";

export interface Skill {
  name: string;
  level: SkillLevel;
  description?: string;
  highlight?: boolean;
}

export interface SkillCategoryData {
  id: string;
  title: string;
  description?: string;
  skills: Skill[];
}

export interface SkillsFile {
  programming: Skill[];
  ai_and_innovation: Skill[];
  networking: Skill[];
  database_backend: Skill[];
  design_creative: Skill[];
  basic_literacy: Skill[];
  professional: Skill[];
}

export interface ProjectFrontmatter {
  title: string;
  slug: string;
  status: "Completed" | "In Development" | "Under Development" | "Concept" | "Proposed";
  category: string;
  techStack: string[];
  featured: boolean;
  thumbnail: string;
  screenshots: string[];
  repository: string;
  liveDemo: string;
  startDate: string;
  summary?: string;
}

export interface Project extends ProjectFrontmatter {
  content: string;
}

export interface ArticleFrontmatter {
  title: string;
  slug: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  excerpt: string;
  published: boolean;
}

export interface Article extends ArticleFrontmatter {
  content: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  description: string;
  link: string;
  verified?: boolean;
  credentialId?: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  type: "education" | "certification" | "milestone" | "planned";
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  type: "Academic" | "Leadership" | "Project" | "Community";
  description: string;
  achievements: string[];
  technologies?: string[];
}

export interface SiteConfig {
  name: string;
  title: string;
  institution: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  facebook: string;
  bio: string;
  resumeDownloadUrl?: string;
  formspreeId?: string;
}