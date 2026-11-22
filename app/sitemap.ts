import { MetadataRoute } from "next";
import { getAllProjects, getAllArticles } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://josephat-portfolio.vercel.app";

  const staticRoutes = [
    "",
    "/about",
    "/skills",
    "/projects",
    "/networking",
    "/design",
    "/experience",
    "/certifications",
    "/learning",
    "/resume",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const projects = getAllProjects().map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const articles = getAllArticles().map((a) => ({
    url: `${baseUrl}/learning/${a.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...projects, ...articles];
}
