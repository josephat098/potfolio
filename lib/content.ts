import fs from "fs";
import path from "path";
import matter from "gray-matter";
import {
  Project,
  Article,
  SkillsFile,
  CertificationItem,
  TimelineItem,
  ExperienceItem,
  SiteConfig,
} from "./types";

const contentDirectory = path.join(process.cwd(), "content");
const projectsDirectory = path.join(contentDirectory, "projects");
const learningDirectory = path.join(contentDirectory, "learning");

export function getAllProjects(): Project[] {
  if (!fs.existsSync(projectsDirectory)) return [];
  const fileNames = fs.readdirSync(projectsDirectory);

  const projects = fileNames
    .filter((fileName) => fileName.endsWith(".md") || fileName.endsWith(".mdx"))
    .map((fileName) => {
      const slug = fileName.replace(/\.(md|mdx)$/, "");
      const fullPath = path.join(projectsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title || slug,
        status: data.status || "In Development",
        category: data.category || "General",
        techStack: Array.isArray(data.techStack) ? data.techStack : [],
        featured: Boolean(data.featured),
        thumbnail: data.thumbnail || "/images/placeholder.png",
        screenshots: Array.isArray(data.screenshots) ? data.screenshots : [],
        repository: data.repository || "",
        liveDemo: data.liveDemo || "",
        startDate: data.startDate || "2025-01",
        summary: data.summary || "",
        content,
      } as Project;
    });

  return projects.sort((a, b) => (a.startDate < b.startDate ? 1 : -1));
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | null {
  const all = getAllProjects();
  return all.find((p) => p.slug === slug) || null;
}

export function getAllArticles(): Article[] {
  if (!fs.existsSync(learningDirectory)) return [];
  const fileNames = fs.readdirSync(learningDirectory);

  const articles = fileNames
    .filter((fileName) => fileName.endsWith(".md") || fileName.endsWith(".mdx"))
    .map((fileName) => {
      const slug = fileName.replace(/\.(md|mdx)$/, "");
      const fullPath = path.join(learningDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data, content } = matter(fileContents);

      return {
        slug,
        title: data.title || slug,
        date: data.date || "2026-01-01",
        readTime: data.readTime || "5 min read",
        category: data.category || "General",
        tags: Array.isArray(data.tags) ? data.tags : [],
        excerpt: data.excerpt || "",
        published: data.published !== false,
        content,
      } as Article;
    });

  return articles.filter((a) => a.published).sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticleBySlug(slug: string): Article | null {
  const all = getAllArticles();
  return all.find((a) => a.slug === slug) || null;
}

export function getSkills(): SkillsFile {
  const filePath = path.join(contentDirectory, "skills.json");
  if (!fs.existsSync(filePath)) {
    return {
      programming: [],
      ai_and_innovation: [],
      networking: [],
      database_backend: [],
      design_creative: [],
      basic_literacy: [],
      professional: [],
    };
  }
  const fileContents = fs.readFileSync(filePath, "utf8");
  return JSON.parse(fileContents);
}

export function getCertifications(): CertificationItem[] {
  const filePath = path.join(contentDirectory, "certifications.json");
  if (!fs.existsSync(filePath)) return [];
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

export function getTimeline(): TimelineItem[] {
  const filePath = path.join(contentDirectory, "timeline.json");
  if (!fs.existsSync(filePath)) return [];
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

export function getExperience(): ExperienceItem[] {
  const filePath = path.join(contentDirectory, "experience.json");
  if (!fs.existsSync(filePath)) return [];
  const content = fs.readFileSync(filePath, "utf8").trim();
  if (!content) return [];
  return JSON.parse(content);
}

export function getSiteConfig(): SiteConfig {
  const filePath = path.join(contentDirectory, "site-config.json");
  if (!fs.existsSync(filePath)) {
    return {
      name: "Josephat Opiyo Ochieng",
      title: "Information Technology Student | Aspiring Full-Stack Developer",
      institution: "Maseno University",
      location: "Kisumu, Kenya",
      email: "ochiengjosephat38@gmail.com",
      github: "https://github.com/josephat098",
      linkedin: "https://linkedin.com/in/josephat-opiyo",
      facebook: "https://facebook.com/in/Primary-Legendary",
      bio: "Information Technology student at Maseno University.",
    };
  }
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}