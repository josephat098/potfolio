import { Download, FileText, GraduationCap, Briefcase, Award, ShieldCheck, Mail, MapPin, ExternalLink } from "lucide-react";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { BackLink } from "@/components/ui/BackToTop";
import MotionReveal from "@/components/theme/MotionReveal";
import { getSkills, getCertifications, getExperience, getSiteConfig } from "@/lib/content";

export const metadata = {
  title: "Curriculum Vitae / Resume",
  description: "Curriculum Vitae of Josephat Opiyo Ochieng — Information Technology student, software innovator, and Cisco networking practitioner.",
};

export default function ResumePage() {
  const config = getSiteConfig();
  const skills = getSkills();
  const certs = getCertifications();
  const experiences = getExperience();

  return (
    <Section alternate>
      <BackLink href="/" label="Return to Home" />

      {/* Header with Download Action */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-slate-200 dark:border-[#1E3A5F]">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#D9A321] mb-2 block">
            Curriculum Vitae
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#071B33] dark:text-white tracking-tight mb-3">
            Josephat Opiyo <span className="text-[#D9A321]">Ochieng</span>
          </h1>
          <p className="text-base text-[#5A6472] dark:text-slate-300 max-w-2xl leading-relaxed">
            Information Technology Scholar • Aspiring Full-Stack Developer • Cisco Networking Practitioner
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            href="/files/cv/Josephat_Opiyo_Resume.pdf"
            download="Josephat_Opiyo_Resume.pdf"
            variant="primary"
            size="lg"
            className="shadow-md"
          >
            <Download size={18} /> Download CV (PDF)
          </Button>

          <Button
            href="/contact"
            variant="outline"
            size="lg"
          >
            Inquire for Attachment
          </Button>
        </div>
      </div>

      {/* Printable / Rendered Resume Sheet */}
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Personal & Contact Details Card */}
        <MotionReveal delay={0.05} duration={0.3}>
          <Card className="p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#5A6472] dark:text-slate-300 border-b border-slate-100 dark:border-[#1E3A5F] pb-4 mb-6">
              <span className="flex items-center gap-1.5 font-medium">
                <MapPin size={14} className="text-[#D9A321]" /> {config.location}
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <Mail size={14} className="text-[#D9A321]" /> {config.email}
              </span>
              <a
                href={config.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 hover:text-[#D9A321] transition-colors"
              >
                <ExternalLink size={14} className="text-[#D9A321]" /> GitHub Profile
              </a>
              <a
                href={config.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 hover:text-[#D9A321] transition-colors"
              >
                <ExternalLink size={14} className="text-[#D9A321]" /> LinkedIn Profile
              </a>
            </div>

            <h3 className="text-base font-bold text-[#071B33] dark:text-white uppercase tracking-wider mb-2">
              Professional Summary
            </h3>
            <p className="text-sm text-[#5A6472] dark:text-slate-300 leading-relaxed">
              {config.bio} Dedicated to applying solid programming principles, database normalizations, and network configurations to resolve tangible operational inefficiencies. Actively seeking an IT Industrial Attachment to contribute to meaningful engineering outcomes while acquiring industry-grade mentorship.
            </p>
          </Card>
        </MotionReveal>

        {/* Education Section */}
        <MotionReveal delay={0.1} duration={0.3}>
          <Card className="p-8">
            <div className="flex items-center gap-3 mb-6 pb-3 border-b border-slate-100 dark:border-[#1E3A5F]">
              <div className="w-9 h-9 rounded-lg bg-[#F4F6F8] dark:bg-[#102C52] flex items-center justify-center text-[#D9A321]">
                <GraduationCap size={20} />
              </div>
              <h2 className="text-xl font-bold text-[#071B33] dark:text-white uppercase tracking-wider">
                Education
              </h2>
            </div>

            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                <div>
                  <h3 className="text-base font-bold text-[#071B33] dark:text-white">
                    Bachelor of Science in Information Technology
                  </h3>
                  <p className="text-sm font-semibold text-[#D9A321]">
                    Maseno University — School of Computing & Informatics
                  </p>
                  <p className="text-xs text-[#5A6472] dark:text-slate-400 mt-1">
                    Focus: Software Development, Database Management Systems, Computer Networks, System Architecture.
                  </p>
                </div>
                <span className="text-xs font-bold text-[#5A6472] dark:text-slate-400 shrink-0">
                  2024 – 2028 (Expected)
                </span>
              </div>
            </div>
          </Card>
        </MotionReveal>

        {/* Technical Skills Summary */}
        <MotionReveal delay={0.15} duration={0.3}>
          <Card className="p-8">
            <div className="flex items-center gap-3 mb-6 pb-3 border-b border-slate-100 dark:border-[#1E3A5F]">
              <div className="w-9 h-9 rounded-lg bg-[#F4F6F8] dark:bg-[#102C52] flex items-center justify-center text-[#D9A321]">
                <FileText size={20} />
              </div>
              <h2 className="text-xl font-bold text-[#071B33] dark:text-white uppercase tracking-wider">
                Technical Competencies
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="text-xs font-bold text-[#071B33] dark:text-white uppercase tracking-wider mb-2">
                  Programming & Web Technologies
                </h4>
                <p className="text-xs text-[#5A6472] dark:text-slate-300 leading-relaxed">
                  Python, JavaScript, HTML5, CSS3, Tailwind CSS, Django Framework, React / Next.js.
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#071B33] dark:text-white uppercase tracking-wider mb-2">
                  Databases & Backend
                </h4>
                <p className="text-xs text-[#5A6472] dark:text-slate-300 leading-relaxed">
                  MySQL Relational Database, Django ORM, SQL Query Optimization, RESTful APIs.
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#071B33] dark:text-white uppercase tracking-wider mb-2">
                  Networking & Infrastructure
                </h4>
                <p className="text-xs text-[#5A6472] dark:text-slate-300 leading-relaxed">
                  Cisco Packet Tracer, IPv4/IPv6 VLSM Subnetting, Ethernet Switching, Router Configuration, Linux CLI.
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#071B33] dark:text-white uppercase tracking-wider mb-2">
                  Tools & Methodologies
                </h4>
                <p className="text-xs text-[#5A6472] dark:text-slate-300 leading-relaxed">
                  Git, GitHub, VS Code, Figma, Adobe Photoshop, Systemd automation scripting.
                </p>
              </div>
            </div>
          </Card>
        </MotionReveal>

        {/* Verifiable Certifications */}
        <MotionReveal delay={0.2} duration={0.3}>
          <Card className="p-8">
            <div className="flex items-center gap-3 mb-6 pb-3 border-b border-slate-100 dark:border-[#1E3A5F]">
              <div className="w-9 h-9 rounded-lg bg-[#F4F6F8] dark:bg-[#102C52] flex items-center justify-center text-[#D9A321]">
                <ShieldCheck size={20} />
              </div>
              <h2 className="text-xl font-bold text-[#071B33] dark:text-white uppercase tracking-wider">
                Verified Coursework & Certifications
              </h2>
            </div>

            <div className="space-y-4">
              {certs.map((c, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 text-sm">
                  <div>
                    <h4 className="font-bold text-[#071B33] dark:text-white">{c.title}</h4>
                    <p className="text-xs text-[#D9A321]">{c.issuer}</p>
                    <p className="text-xs text-[#5A6472] dark:text-slate-400 mt-0.5">{c.description}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#5A6472] dark:text-slate-400 shrink-0">{c.date}</span>
                </div>
              ))}
            </div>
          </Card>
        </MotionReveal>

        {/* Experience & Initiatives */}
        <MotionReveal delay={0.25} duration={0.3}>
          <Card className="p-8">
            <div className="flex items-center gap-3 mb-6 pb-3 border-b border-slate-100 dark:border-[#1E3A5F]">
              <div className="w-9 h-9 rounded-lg bg-[#F4F6F8] dark:bg-[#102C52] flex items-center justify-center text-[#D9A321]">
                <Briefcase size={20} />
              </div>
              <h2 className="text-xl font-bold text-[#071B33] dark:text-white uppercase tracking-wider">
                Experience & Project Leadership
              </h2>
            </div>

            <div className="space-y-6">
              {experiences.map((exp, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                    <div>
                      <h4 className="font-bold text-[#071B33] dark:text-white">{exp.role}</h4>
                      <p className="text-xs font-semibold text-[#D9A321]">{exp.organization}</p>
                    </div>
                    <span className="text-xs text-[#5A6472] dark:text-slate-400 shrink-0">{exp.period}</span>
                  </div>
                  <p className="text-xs text-[#5A6472] dark:text-slate-300 leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </Card>
        </MotionReveal>

      </div>
    </Section>
  );
}
