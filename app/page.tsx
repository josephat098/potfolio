import Hero from "@/components/sections/Hero";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import MotionReveal from "@/components/theme/MotionReveal";
import { getSkills, getCertifications } from "@/lib/content";
import {
  Code,
  Network,
  Database,
  ShieldCheck,
  GraduationCap,
  ArrowRight,
  ExternalLink,
  Sparkles,
} from "lucide-react";

export default function HomePage() {
  const skillsData = getSkills();
  const certs = getCertifications();

  const previewCategories = [
    {
      title: "Programming & Web",
      icon: <Code size={20} className="text-[#D9A321]" />,
      skills: skillsData.programming.slice(0, 4),
    },
    {
      title: "Cisco Networking",
      icon: <Network size={20} className="text-[#D9A321]" />,
      skills: skillsData.networking.slice(0, 4),
    },
    {
      title: "Databases & Backend",
      icon: <Database size={20} className="text-[#D9A321]" />,
      skills: skillsData.database_backend.slice(0, 4),
    },
  ];

  return (
    <>
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Featured Projects */}
      <FeaturedProjects />

      {/* 3. Academic & Technical Profile Summary */}
      <Section
        id="profile-overview"
        tag="Academic Foundation"
        title="Scholarly Rigor Meets Practical Implementation"
        subtitle="Currently pursuing a B.Sc. in Information Technology at Maseno University, bridging foundational theory with scalable engineering."
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Card 1: Education */}
          <MotionReveal delay={0.05} duration={0.3} className="h-full">
            <Card className="p-8 flex flex-col justify-between h-full">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#F4F6F8] dark:bg-[#102C52] border border-slate-200 dark:border-[#1E3A5F] flex items-center justify-center text-[#D9A321] mb-6">
                  <GraduationCap size={24} />
                </div>
                <span className="text-xs font-bold text-[#D9A321] uppercase tracking-wider block mb-1">
                  Degree Program
                </span>
                <h3 className="text-xl font-bold text-[#071B33] dark:text-white mb-2">
                  B.Sc. Information Technology
                </h3>
                <p className="text-sm font-semibold text-[#071B33] dark:text-slate-200 mb-4">
                  Maseno University (2024 – 2028)
                </p>
                <p className="text-sm text-[#5A6472] dark:text-slate-300 leading-relaxed">
                  School of Computing and Informatics. Focused on algorithms, relational database systems, network design, and software engineering principles.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-[#1E3A5F]">
                <Button href="/about" variant="ghost" size="sm" className="px-0 font-bold text-[#D9A321]">
                  Read Academic Story <ArrowRight size={14} className="ml-1" />
                </Button>
              </div>
            </Card>
          </MotionReveal>

          {/* Card 2: Networking Lab */}
          <MotionReveal delay={0.12} duration={0.3} className="h-full">
            <Card className="p-8 flex flex-col justify-between h-full">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#F4F6F8] dark:bg-[#102C52] border border-slate-200 dark:border-[#1E3A5F] flex items-center justify-center text-[#D9A321] mb-6">
                  <Network size={24} />
                </div>
                <span className="text-xs font-bold text-[#D9A321] uppercase tracking-wider block mb-1">
                  Infrastructure Focus
                </span>
                <h3 className="text-xl font-bold text-[#071B33] dark:text-white mb-2">
                  Cisco CCNA 1 Coursework
                </h3>
                <p className="text-sm font-semibold text-[#071B33] dark:text-slate-200 mb-4">
                  Introduction to Networks (SummerCamp25)
                </p>
                <p className="text-sm text-[#5A6472] dark:text-slate-300 leading-relaxed">
                  Proficient in IPv4/IPv6 VLSM subnetting, LAN switching architecture, routing protocols, and Packet Tracer network topology design.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-[#1E3A5F]">
                <Button href="/networking" variant="ghost" size="sm" className="px-0 font-bold text-[#D9A321]">
                  View Network Topologies <ArrowRight size={14} className="ml-1" />
                </Button>
              </div>
            </Card>
          </MotionReveal>

          {/* Card 3: Verified Badges */}
          <MotionReveal delay={0.18} duration={0.3} className="h-full">
            <Card className="p-8 flex flex-col justify-between h-full">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#F4F6F8] dark:bg-[#102C52] border border-slate-200 dark:border-[#1E3A5F] flex items-center justify-center text-[#D9A321] mb-6">
                  <ShieldCheck size={24} />
                </div>
                <span className="text-xs font-bold text-[#D9A321] uppercase tracking-wider block mb-1">
                  Verified Credentials
                </span>
                <h3 className="text-xl font-bold text-[#071B33] dark:text-white mb-2">
                  Certifications & Badges
                </h3>
                <p className="text-sm font-semibold text-[#071B33] dark:text-slate-200 mb-4">
                  Cisco Academy & Maseno Impact
                </p>
                <p className="text-sm text-[#5A6472] dark:text-slate-300 leading-relaxed mb-4">
                  Transparent verification of technical milestones, including Hardware & Upgrade Support and English for IT 1.
                </p>
                <div className="space-y-2">
                  {certs.slice(0, 2).map((c, i) => (
                    <div key={i} className="text-xs flex items-center justify-between text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-[#071B33] dark:text-white truncate max-w-[200px]">{c.title}</span>
                      <span className="text-[#D9A321] font-bold">{c.date}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-[#1E3A5F]">
                <Button href="/certifications" variant="ghost" size="sm" className="px-0 font-bold text-[#D9A321]">
                  View Credentials <ExternalLink size={14} className="ml-1" />
                </Button>
              </div>
            </Card>
          </MotionReveal>

        </div>
      </Section>

      {/* 4. Skills Snapshot */}
      <Section
        id="skills-preview"
        alternate
        tag="Competency Overview"
        title="Technical Skills Breakdown"
        subtitle="Transparent, verified proficiency levels with zero artificial percentage bars."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {previewCategories.map((cat, idx) => (
            <MotionReveal key={cat.title} delay={idx * 0.08} duration={0.3} className="h-full">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#0D2544] border border-slate-200 dark:border-[#1E3A5F] h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100 dark:border-[#1E3A5F]">
                    {cat.icon}
                    <h4 className="font-bold text-[#071B33] dark:text-white">{cat.title}</h4>
                  </div>
                  <div className="space-y-2">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-center justify-between text-xs py-1.5"
                      >
                        <span className="font-medium text-[#071B33] dark:text-slate-200">{skill.name}</span>
                        <Badge variant={skill.level.includes("Practical") ? "gold" : "neutral"} size="sm">
                          {skill.level}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>

        <div className="text-center">
          <Button href="/skills" variant="primary" size="md">
            View Complete Skills Matrix <ArrowRight size={16} />
          </Button>
        </div>
      </Section>

      {/* 5. Call To Action Banner */}
      <Section id="cta-banner" className="py-20">
        <MotionReveal delay={0.1} duration={0.35} yOffset={14}>
          <div className="rounded-3xl bg-gradient-to-r from-[#071B33] via-[#0D2544] to-[#071B33] border-2 border-[#D9A321] p-8 md:p-14 text-center text-white relative overflow-hidden shadow-2xl">
            <div className="max-w-3xl mx-auto relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#D9A321]/20 border border-[#D9A321]/40 text-xs font-bold text-[#D9A321] uppercase tracking-wider mb-6">
                <Sparkles size={14} /> Open for Industry Attachment
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
                Looking for a Dedicated IT & Software Innovator?
              </h2>
              <p className="text-base md:text-lg text-slate-300 mb-8 leading-relaxed">
                I bring a disciplined work ethic, solid foundational skills in networking and full-stack software development, and an unquenchable drive to solve technical problems. Let&apos;s connect!
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button href="/contact" variant="primary" size="lg">
                  Initiate Attachment Inquiry
                </Button>
                <Button href="/resume" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-[#071B33]">
                  Download Curriculum Vitae
                </Button>
              </div>
            </div>
          </div>
        </MotionReveal>
      </Section>
    </>
  );
}
