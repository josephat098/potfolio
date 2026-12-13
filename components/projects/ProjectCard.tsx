"use client";

import Link from "next/link";
import { ArrowRight, Code2, Calendar, ExternalLink } from "lucide-react";
import { ProjectFrontmatter } from "@/lib/types";
import { getStatusBadgeStyle, formatDate } from "@/lib/utils";
import MotionReveal from "@/components/theme/MotionReveal";

interface ProjectCardProps {
  project: ProjectFrontmatter;
  index?: number;
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const statusBadge = getStatusBadgeStyle(project.status);

  return (
    <MotionReveal delay={Math.min(index * 0.08, 0.3)} duration={0.3} className="h-full">
      <div className="group rounded-2xl bg-white border border-slate-200 hover:border-[#D9A321] transition-all duration-300 p-6 flex flex-col h-full hover:shadow-xl hover:shadow-[#071B33]/5 hover:-translate-y-1">
        {/* Header with Status and Category */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className={`text-xs font-bold px-3 py-1 rounded-full border ${statusBadge}`}
          >
            {project.status}
          </span>
          <span className="text-xs font-semibold text-[#5A6472] uppercase tracking-wider">
            {project.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-[#071B33] mb-2 group-hover:text-[#D9A321] transition-colors">
          <Link href={`/projects/${project.slug}`}>
            {project.title}
          </Link>
        </h3>

        {/* Summary */}
        <p className="text-sm text-[#5A6472] line-clamp-3 mb-6 leading-relaxed">
          {project.summary || "Case study detailing architectural design, technical challenges, and implementation."}
        </p>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-[#F4F6F8] text-[#071B33] border border-slate-200"
            >
              <Code2 size={12} className="text-[#D9A321]" />
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="text-xs px-2 py-1 rounded-md bg-[#F4F6F8] text-[#5A6472] border border-slate-200">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        {/* Card Footer with Date and Links */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-[#5A6472]">
          <span className="flex items-center gap-1">
            <Calendar size={13} /> {formatDate(project.startDate)}
          </span>
          
          <div className="flex items-center gap-4">
            {/* NEW: Live Demo Link */}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center font-bold text-[#071B33] hover:text-[#D9A321] transition-colors"
              >
                Live Site <ExternalLink size={13} className="ml-1 text-[#D9A321]" />
              </a>
            )}

            {/* Existing Case Study Link */}
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center font-bold text-[#071B33] group-hover:translate-x-1 transition-transform"
            >
              Case Study <ArrowRight size={14} className="ml-1 text-[#D9A321]" />
            </Link>
          </div>
        </div>
      </div>
    </MotionReveal>
  );
}