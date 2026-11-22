import { Skill } from "@/lib/types";
import { getSkillLevelBadgeStyle } from "@/lib/utils";

interface SkillItemProps {
  skill: Skill;
}

export default function SkillItem({ skill }: SkillItemProps) {
  const badgeStyle = getSkillLevelBadgeStyle(skill.level);

  return (
    <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-[#102C52] border border-slate-200 dark:border-[#1E3A5F] hover:border-[#D9A321] transition-colors">
      <span className="text-sm font-semibold text-[#071B33] dark:text-white">
        {skill.name}
      </span>
      <span
        className={`text-[11px] px-2.5 py-0.5 rounded-full border whitespace-nowrap ${badgeStyle}`}
      >
        {skill.level}
      </span>
    </div>
  );
}
