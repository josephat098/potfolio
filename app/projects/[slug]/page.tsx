import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Code2, ExternalLink, Layers, GitBranch } from "lucide-react";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { getAllProjects, getProjectBySlug } from "@/lib/content";
import { getStatusBadgeStyle, formatDate } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.summary || `Technical case study for ${project.title}.`,
  };
}

// 1. Main Page Component (Wraps the content in Suspense to fix the URL data warning)
export default function ProjectCaseStudyPage({ params }: PageProps) {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#F4F6F8]">
        <div className="animate-pulse text-[#5A6472] font-medium">Loading case study...</div>
      </div>
    }>
      <ProjectDetails params={params} />
    </Suspense>
  );
}

// 2. Child Component that handles the data fetching
async function ProjectDetails({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const statusBadge = getStatusBadgeStyle(project.status);

  // Parse markdown content into sections if written with ##
  const sections = project.content
    .split(/\n(?=## )/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <Section alternate>
      {/* Back Link */}
      <Link
        href="/projects"
        className="inline-flex items-center text-sm font-semibold text-[#5A6472] hover:text-[#D9A321] transition-colors mb-8 group"
      >
        <ArrowLeft size={16} className="mr-2 transition-transform group-hover:-translate-x-1" />
        Back to All Projects
      </Link>

      {/* Case Study Header Card */}
      <div className="rounded-3xl bg-white border border-slate-200 p-8 md:p-12 mb-10 shadow-sm">
        
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <span className={`text-xs font-bold px-3.5 py-1 rounded-full border ${statusBadge}`}>
              {project.status}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#D9A321]">
              {project.category}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#5A6472]">
            <Calendar size={14} />
            <span>Started: {formatDate(project.startDate)}</span>
          </div>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-[#071B33] tracking-tight mb-4">
          {project.title}
        </h1>

        {project.summary && (
          <p className="text-lg md:text-xl text-[#5A6472] max-w-3xl leading-relaxed mb-8">
            {project.summary}
          </p>
        )}

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8 pt-4 border-t border-slate-100">
          <span className="text-xs font-bold text-[#5A6472] mr-2 flex items-center gap-1">
            <Layers size={14} className="text-[#D9A321]" /> Tech Stack:
          </span>
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-lg bg-[#F4F6F8] text-[#071B33] border border-slate-200"
            >
              <Code2 size={12} className="text-[#D9A321]" />
              {tech}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-4">
          {project.repository && (
            <Button
              href={project.repository}
              variant="secondary"
              size="md"
              target="_blank"
            >
              <GitBranch size={16} /> View Source Code
            </Button>
          )}

          {project.liveDemo && (
            <Button
              href={project.liveDemo}
              variant="primary"
              size="md"
              target="_blank"
            >
              <ExternalLink size={16} /> Live Demonstration
            </Button>
          )}
        </div>

      </div>

      {/* Structured Case Study Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Main Content Body (2 cols) */}
        <div className="lg:col-span-2 space-y-8">
          {sections.map((section, idx) => {
            const lines = section.split("\n");
            const heading = lines[0].replace(/^##\s+/, "");
            const body = lines.slice(1).join("\n").trim();

            return (
              <Card key={idx} className="p-8">
                <h2 className="text-2xl font-bold text-[#071B33] mb-4 pb-3 border-b border-slate-100 flex items-center gap-2">
                  <span className="w-2 h-6 bg-[#D9A321] rounded-full inline-block" />
                  {heading}
                </h2>
                {/* Removed dark:prose-invert to keep text dark on white background */}
                <div className="prose max-w-none text-[#5A6472] text-sm md:text-base leading-relaxed whitespace-pre-line">
                  {body}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Right Sidebar: Project Meta & Accuracy Note (1 col) */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-base font-bold text-[#071B33] mb-4 pb-3 border-b border-slate-100">
              Transparency & Status Note
            </h3>
            <p className="text-xs text-[#5A6472] leading-relaxed mb-4">
              In accordance with portfolio accuracy standards, all features in this case study clearly distinguish implemented functionality from planned or proposed milestones.
            </p>
            <div className="p-3.5 rounded-xl bg-[#F4F6F8] border border-slate-200 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-[#5A6472]">Current Phase:</span>
                <span className="font-bold text-[#071B33]">{project.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5A6472]">Timeline:</span>
                <span className="font-bold text-[#D9A321]">{formatDate(project.startDate)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5A6472]">Primary Domain:</span>
                <span className="font-bold text-[#071B33]">{project.category}</span>
              </div>
            </div>
          </Card>

          {/* Fixed dark background card to white theme */}
          <Card className="p-6 bg-white shadow-sm border-2 border-[#D9A321]">
            <h3 className="text-base font-bold text-[#071B33] mb-2">
              Have Questions About This Architecture?
            </h3>
            <p className="text-xs text-[#5A6472] mb-6 leading-relaxed">
              I am glad to walk through the database schema, code structure, or design decisions during an interview or attachment evaluation.
            </p>
            <Button href="/contact" variant="primary" size="sm" className="w-full">
              Discuss with Josephat
            </Button>
          </Card>
        </div>

      </div>
    </Section>
  );
}