import { Code, Network, Database, Palette, Users, ShieldCheck, ArrowRight, Bot, Rocket } from "lucide-react";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import SkillCategory from "@/components/skills/SkillCategory";
import { BackLink } from "@/components/ui/BackToTop";
import { getSkills } from "@/lib/content";

export const metadata = {
  title: "Technical Skills",
  description: "Honest, categorized breakdown of technical competencies, programming languages, and networking fundamentals of Josephat Opiyo.",
};

export default function SkillsPage() {
  const skillsData = getSkills();

  const categories = [
    {
      id: "programming",
      title: "Programming & Web Development",
      description: "Frontend interfaces and backend software engineering.",
      icon: <Code size={22} />,
      skills: skillsData.programming || [],
    },
    {
      id: "ai_and_innovation",
      title: "AI & Modern Workflows",
      description: "Leveraging Artificial Intelligence for system building, learning, and rapid prototyping.",
      icon: <Bot size={22} />,
      skills: skillsData.ai_and_innovation || [],
    },
    {
      id: "networking",
      title: "Networking & IT Infrastructure",
      description: "Cisco routing, switching, IP addressing, and troubleshooting.",
      icon: <Network size={22} />,
      skills: skillsData.networking || [],
    },
    {
      id: "database_backend",
      title: "Databases & Backend Systems",
      description: "Relational data design, SQL querying, and ORM integration.",
      icon: <Database size={22} />,
      skills: skillsData.database_backend || [],
    },
    {
      id: "design_creative",
      title: "Design & Digital Media",
      description: "UI/UX wireframes, digital typography, and brand media.",
      icon: <Palette size={22} />,
      skills: skillsData.design_creative || [],
    },
    {
      id: "professional",
      title: "Professional & Leadership",
      description: "Cross-functional collaboration, problem solving, and project execution.",
      icon: <Users size={22} />,
      skills: skillsData.professional || [],
    },
  ];

  return (
    <Section alternate>
      <BackLink href="/" label="Return to Home" />

      {/* Header */}
      <div className="mb-14 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D9A321] mb-2 block">
          Honest Competency Matrix
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#071B33] tracking-tight mb-4">
          Technical <span className="text-[#D9A321]">Skills</span>
        </h1>
        <p className="text-lg text-[#5A6472] leading-relaxed">
          An honest breakdown of my technical capabilities. I work hand-in-hand with Artificial Intelligence to build robust systems and rapidly learn new skills. Every proficiency level is grounded in practical project implementations, ongoing academic coursework, or independent lab exercises—emphasizing transparent, evidence-based growth over arbitrary metrics.
        </p>
        <div className="mt-4 w-16 h-1 bg-[#D9A321] rounded-full" />
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {categories.map((cat, idx) => (
          <SkillCategory
            key={cat.id}
            id={cat.id}
            title={cat.title}
            description={cat.description}
            icon={cat.icon}
            skills={cat.skills}
            index={idx}
          />
        ))}
      </div>

      {/* NEW: Core Focus / Passion Statement Banner */}
      <div className="rounded-2xl bg-[#F4F6F8] border border-slate-200 p-8 md:p-10 mb-8 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center gap-6">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#D9A321]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-[#D9A321] shrink-0 shadow-sm relative z-10">
          <Rocket size={28} />
        </div>
        
        <div className="relative z-10">
          <h3 className="text-xl font-bold text-[#071B33] mb-2">
            My Core Focus
          </h3>
          <p className="text-base text-[#5A6472] leading-relaxed max-w-4xl">
            A passionate and highly adaptable <strong className="text-[#071B33]">Full-Stack Developer</strong> leveraging <strong className="text-[#071B33]">Artificial Intelligence</strong> to engineer modern web applications. My core interests lie at the intersection of <strong className="text-[#071B33]">Web Development, Networking, and Cybersecurity</strong>, where I continuously strive to build secure, scalable, and intelligent digital solutions.
          </p>
        </div>
      </div>

      {/* Verification / Certifications Banner */}
      <div className="rounded-2xl bg-white border-2 border-[#D9A321] p-8 md:p-10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#D9A321]/15 border border-[#D9A321]/30 flex items-center justify-center text-[#D9A321] shrink-0">
            <ShieldCheck size={26} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#071B33] mb-1">
              Want Verified Proof of Competence?
            </h3>
            <p className="text-sm text-[#5A6472] max-w-2xl leading-relaxed">
              Explore verified certificates and course badges from Cisco Networking Academy and Maseno University documenting my coursework achievements.
            </p>
          </div>
        </div>

        <Button href="/certifications" variant="primary" size="md" className="shrink-0 w-full md:w-auto">
          View Certifications <ArrowRight size={16} />
        </Button>
      </div>
    </Section>
  );
}