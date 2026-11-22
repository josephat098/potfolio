import { Briefcase, Calendar, MapPin, CheckCircle2, Award, Users } from "lucide-react";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Timeline from "@/components/sections/Timeline";
import { BackLink } from "@/components/ui/BackToTop";
import MotionReveal from "@/components/theme/MotionReveal";
import { getExperience, getTimeline } from "@/lib/content";

export const metadata = {
  title: "Experience & Leadership",
  description: "Academic journey, leadership roles, project initiatives, and timeline of Josephat Opiyo Ochieng.",
};

export default function ExperiencePage() {
  const experiences = getExperience();
  const timeline = getTimeline();

  return (
    <Section alternate>
      <BackLink href="/" label="Return to Home" />

      {/* Header */}
      <div className="mb-14 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D9A321] mb-2 block">
          Track Record & Leadership
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#071B33] dark:text-white tracking-tight mb-4">
          Experience & <span className="text-[#D9A321]">Leadership</span>
        </h1>
        <p className="text-lg text-[#5A6472] dark:text-slate-300 leading-relaxed">
          A verifiable chronicle of my academic involvement, software project leadership, community design initiatives, and technological milestones.
        </p>
        <div className="mt-4 w-16 h-1 bg-[#D9A321] rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Left Column: Detailed Experience Items (2 cols) */}
        <div className="lg:col-span-2 space-y-8">
          <h2 className="text-2xl font-bold text-[#071B33] dark:text-white flex items-center gap-2 mb-6">
            <Briefcase className="text-[#D9A321]" size={24} /> Roles & Project Leadership
          </h2>

          {experiences.map((exp, index) => (
            <MotionReveal key={index} delay={index * 0.08} duration={0.3}>
              <Card className="p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#D9A321]/15 text-[#071B33] dark:text-[#D9A321] border border-[#D9A321]/30">
                    {exp.type}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-[#5A6472] dark:text-slate-400">
                    <Calendar size={13} /> {exp.period}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#071B33] dark:text-white mb-1">
                  {exp.role}
                </h3>
                
                <div className="flex items-center gap-2 text-xs font-semibold text-[#D9A321] mb-4">
                  <span>{exp.organization}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-[#5A6472] dark:text-slate-400">
                    <MapPin size={12} /> {exp.location}
                  </span>
                </div>

                <p className="text-sm text-[#5A6472] dark:text-slate-300 leading-relaxed mb-6">
                  {exp.description}
                </p>

                {/* Achievements Bullet List */}
                <div className="space-y-2 mb-6">
                  <span className="text-xs font-bold text-[#071B33] dark:text-white block">
                    Key Achievements & Responsibilities:
                  </span>
                  {exp.achievements.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#5A6472] dark:text-slate-300">
                      <CheckCircle2 size={14} className="text-[#D9A321] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="pt-4 border-t border-slate-100 dark:border-[#1E3A5F] flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-0.5 rounded-md bg-[#F4F6F8] dark:bg-[#102C52] text-[#071B33] dark:text-slate-200 border border-slate-200 dark:border-[#1E3A5F]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </Card>
            </MotionReveal>
          ))}
        </div>

        {/* Right Column: Academic & Milestone Timeline (1 col) */}
        <div>
          <h2 className="text-2xl font-bold text-[#071B33] dark:text-white flex items-center gap-2 mb-6">
            <Award className="text-[#D9A321]" size={24} /> Journey Milestones
          </h2>

          <Card className="p-6">
            <Timeline items={timeline} />
          </Card>
        </div>

      </div>
    </Section>
  );
}
