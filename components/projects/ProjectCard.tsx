"use client";

import Link from "next/link";
import { ArrowRight, Code2, Calendar } from "lucide-react";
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
      <div className="group rounded-2xl bg-white dark:bg-[#0D2544] border border-slate-200 dark:border-[#1E3A5F] hover:border-[#D9A321] dark:hover:border-[#D9A321] transition-all duration-300 p-6 flex flex-col h-full hover:shadow-xl hover:shadow-[#071B33]/5 dark:hover:shadow-[#D9A321]/5 hover:-translate-y-1">
        {/* Header with Status and Category */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className={`text-xs font-bold px-3 py-1 rounded-full border ${statusBadge}`}
          >
            {project.status}
          </span>
          <span className="text-xs font-semibold text-[#5A6472] dark:text-slate-400 uppercase tracking-wider">
            {project.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-[#071B33] dark:text-white mb-2 group-hover:text-[#D9A321] dark:group-hover:text-[#D9A321] transition-colors">
          <Link href={`/projects/${project.slug}`}>
            {project.title}
          </Link>
        </h3>

        {/* Summary */}
        <p className="text-sm text-[#5A6472] dark:text-slate-300 line-clamp-3 mb-6 leading-relaxed">
          {project.summary || "Case study detailing architectural design, technical challenges, and implementation."}
        </p>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-[#F4F6F8] dark:bg-[#102C52] text-[#071B33] dark:text-slate-200 border border-slate-200 dark:border-[#1E3A5F]"
            >
              <Code2 size={12} className="text-[#D9A321]" />
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="text-xs px-2 py-1 rounded-md bg-[#F4F6F8] dark:bg-[#102C52] text-[#5A6472] dark:text-slate-400 border border-slate-200 dark:border-[#1E3A5F]">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        {/* Card Footer with Date and Link */}
        <div className="pt-4 border-t border-slate-100 dark:border-[#1E3A5F] flex items-center justify-between text-xs text-[#5A6472] dark:text-slate-400">
          <span className="flex items-center gap-1">
            <Calendar size={13} /> {formatDate(project.startDate)}
          </span>
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center font-bold text-[#071B33] dark:text-[#D9A321] group-hover:translate-x-1 transition-transform"
          >
            Case Study <ArrowRight size={14} className="ml-1" />
          </Link>
        </div>
      </div>
    </MotionReveal>
  );
}
