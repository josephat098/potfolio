import Section from "@/components/ui/Section";
import ProjectGrid from "@/components/projects/ProjectGrid";
import { BackLink } from "@/components/ui/BackToTop";
import { getAllProjects } from "@/lib/content";

export const metadata = {
  title: "Projects & Innovations",
  description: "Explore software systems, database architectures, and automation scripts built by Josephat Opiyo Ochieng.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <Section alternate>
      <BackLink href="/" label="Return to Home" />

      {/* Header */}
      <div className="mb-14 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D9A321] mb-2 block">
          Portfolio Archive
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#071B33] dark:text-white tracking-tight mb-4">
          Projects & <span className="text-[#D9A321]">Innovations</span>
        </h1>
        <p className="text-lg text-[#5A6472] dark:text-slate-300 leading-relaxed">
          Detailed case studies of software systems, web platforms, and automation tools. Each entry details the core problem, architectural decisions, technical challenges, and transparent implementation progress.
        </p>
        <div className="mt-4 w-16 h-1 bg-[#D9A321] rounded-full" />
      </div>

      {/* Interactive Grid with Filter & Search */}
      <ProjectGrid projects={projects} />
    </Section>
  );
}
