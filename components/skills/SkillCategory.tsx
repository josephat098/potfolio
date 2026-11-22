"use client";

import { ReactNode } from "react";
import { Skill } from "@/lib/types";
import SkillItem from "./SkillItem";
import MotionReveal from "@/components/theme/MotionReveal";

interface SkillCategoryProps {
  id: string;
  title: string;
  icon: ReactNode;
  skills: Skill[];
  description?: string;
  index?: number;
}

export default function SkillCategory({
  title,
  icon,
  skills,
  description,
  index = 0,
}: SkillCategoryProps) {
  return (
    <MotionReveal delay={Math.min(index * 0.08, 0.3)} duration={0.3} className="h-full">
      <div className="rounded-2xl bg-white dark:bg-[#0D2544] border border-slate-200 dark:border-[#1E3A5F] p-6 hover:border-[#D9A321] transition-all duration-300 shadow-sm flex flex-col h-full">
        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-100 dark:border-[#1E3A5F]">
          <div className="w-10 h-10 rounded-xl bg-[#F4F6F8] dark:bg-[#102C52] border border-slate-200 dark:border-[#1E3A5F] flex items-center justify-center text-[#D9A321]">
            {icon}
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#071B33] dark:text-white">
              {title}
            </h3>
            {description && (
              <p className="text-xs text-[#5A6472] dark:text-slate-400">
                {description}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2.5 flex-1">
          {skills.map((skill) => (
            <SkillItem key={skill.name} skill={skill} />
          ))}
        </div>
      </div>
    </MotionReveal>
  );
}
