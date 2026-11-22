"use client";

import { TimelineItem } from "@/lib/types";
import { GraduationCap, Award, Flag, Compass } from "lucide-react";
import MotionReveal from "@/components/theme/MotionReveal";

interface TimelineProps {
  items: TimelineItem[];
}

export default function Timeline({ items }: TimelineProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case "education":
        return <GraduationCap size={16} className="text-[#D9A321]" />;
      case "certification":
        return <Award size={16} className="text-[#D9A321]" />;
      case "milestone":
        return <Flag size={16} className="text-emerald-500" />;
      case "planned":
      default:
        return <Compass size={16} className="text-sky-400" />;
    }
  };

  return (
    <div className="relative border-l-2 border-slate-200 dark:border-[#1E3A5F] ml-4 md:ml-6 pl-6 md:pl-8 space-y-10">
      {items.map((item, index) => {
        const isPlanned = item.type === "planned";

        return (
          <MotionReveal
            key={index}
            delay={Math.min(index * 0.08, 0.3)}
            duration={0.3}
            yOffset={12}
            className="relative group"
          >
            {/* Dot marker */}
            <div className="absolute -left-[31px] md:-left-[39px] top-1.5 w-7 h-7 rounded-full bg-white dark:bg-[#071B33] border-2 border-[#D9A321] flex items-center justify-center shadow-sm">
              {getIcon(item.type)}
            </div>

            {/* Content card */}
            <div className="bg-white dark:bg-[#0D2544] p-5 rounded-xl border border-slate-200 dark:border-[#1E3A5F] group-hover:border-[#D9A321] transition-colors shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                    isPlanned
                      ? "bg-sky-500/10 text-sky-500 dark:text-sky-400 border border-sky-500/20"
                      : "bg-[#D9A321]/15 text-[#071B33] dark:text-[#D9A321] border border-[#D9A321]/30"
                  }`}
                >
                  {item.year}
                </span>
                {isPlanned && (
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Planned Horizon
                  </span>
                )}
              </div>

              <h4 className="text-base font-bold text-[#071B33] dark:text-white mb-1.5">
                {item.title}
              </h4>
              <p className="text-sm text-[#5A6472] dark:text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          </MotionReveal>
        );
      })}
    </div>
  );
}
