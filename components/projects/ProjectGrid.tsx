"use client";

import { useState, useMemo } from "react";
import { ProjectFrontmatter } from "@/lib/types";
import ProjectCard from "./ProjectCard";
import { Search, Filter } from "lucide-react";

interface ProjectGridProps {
  projects: ProjectFrontmatter[];
}

export default function ProjectGrid({ projects }: ProjectGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return ["All", ...Array.from(set)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.techStack.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase())
        ) ||
        (project.summary &&
          project.summary.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [projects, selectedCategory, searchQuery]);

  return (
    <div>
      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10 pb-6 border-b border-slate-200 dark:border-[#1E3A5F]">
        
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? "bg-[#D9A321] text-[#071B33] shadow-sm"
                  : "bg-white dark:bg-[#0D2544] text-[#5A6472] dark:text-slate-300 border border-slate-200 dark:border-[#1E3A5F] hover:border-[#D9A321]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search by title or tech..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-lg bg-white dark:bg-[#0D2544] border border-slate-200 dark:border-[#1E3A5F] text-[#071B33] dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#D9A321]"
          />
        </div>

      </div>

      {/* Grid or Empty State */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-[#0D2544] rounded-2xl border border-dashed border-slate-300 dark:border-[#1E3A5F]">
          <Filter className="mx-auto text-[#D9A321] mb-3" size={32} />
          <h3 className="text-lg font-bold text-[#071B33] dark:text-white mb-1">
            No projects found
          </h3>
          <p className="text-sm text-[#5A6472] dark:text-slate-400 mb-4">
            Try adjusting your search criteria or resetting filters.
          </p>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="px-4 py-2 text-xs font-bold rounded-lg bg-[#D9A321] text-[#071B33]"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
