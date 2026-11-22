import Link from "next/link";
import { getFeaturedProjects } from "@/lib/content";
import ProjectCard from "@/components/projects/ProjectCard";
import { ArrowRight } from "lucide-react";
import Section from "@/components/ui/Section";

export default function FeaturedProjects() {
  const projects = getFeaturedProjects();

  return (
    <Section
      id="featured-projects"
      alternate
      tag="Selected Works"
      title="Featured Innovations & Systems"
      subtitle="Architectural case studies demonstrating full-stack development, database modeling, and automated operations."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {projects.map((project, idx) => (
          <ProjectCard key={project.slug} project={project} index={idx} />
        ))}
      </div>

      <div className="text-center">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm bg-white dark:bg-[#0D2544] border-2 border-[#D9A321] text-[#071B33] dark:text-[#D9A321] hover:bg-[#D9A321] hover:text-[#071B33] dark:hover:text-[#071B33] shadow-sm transition-all"
        >
          Explore All Projects & Architecture Repositories <ArrowRight size={16} />
        </Link>
      </div>
    </Section>
  );
}
