import { GraduationCap, MapPin, Code2, Cpu, Target, Heart, CheckCircle2 } from "lucide-react";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { BackLink } from "@/components/ui/BackToTop";
import MotionReveal from "@/components/theme/MotionReveal";

export const metadata = {
  title: "About Me",
  description: "Get to know Josephat Opiyo Ochieng — background, academic journey at Maseno University, and technical philosophy.",
};

export default function AboutPage() {
  const coreValues = [
    { title: "Practical Application", desc: "Theory without functional code is incomplete. I build what I learn." },
    { title: "Continuous Curiosity", desc: "Constantly expanding across full-stack development, cloud systems, and cybersecurity." },
    { title: "Accountability", desc: "Honest representation of capabilities, robust documentation, and reliability." },
    { title: "Collaborative Spirit", desc: "Effective communication and teamwork to solve multi-faceted engineering challenges." },
  ];

  return (
    <Section alternate>
      <BackLink href="/" label="Return to Home" />

      {/* Header */}
      <div className="mb-14 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D9A321] mb-2 block">
          Personal Profile
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#071B33] dark:text-white tracking-tight mb-4">
          About <span className="text-[#D9A321]">Josephat Opiyo</span>
        </h1>
        <p className="text-lg text-[#5A6472] dark:text-slate-300 leading-relaxed">
          Information Technology student at Maseno University with a focus on full-stack web architectures, enterprise networking fundamentals, and community-driven digital problem solving.
        </p>
        <div className="mt-4 w-16 h-1 bg-[#D9A321] rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Column: Story & Academic Journey (2 cols) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Story Card */}
          <MotionReveal delay={0.05} duration={0.3}>
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-[#071B33] dark:text-white mb-5 flex items-center gap-3">
                <Target className="text-[#D9A321]" size={24} /> My Story & Philosophy
              </h2>
              <div className="space-y-4 text-sm md:text-base text-[#5A6472] dark:text-slate-300 leading-relaxed">
                <p>
                  I am <strong className="text-[#071B33] dark:text-white">Josephat Opiyo Ochieng</strong>. My approach to technology is anchored in a straightforward motto: <em>&ldquo;I don&apos;t just learn technology. I build with it.&rdquo;</em>
                </p>
                <p>
                  Growing up fascinated by how digital systems communicate and organize human knowledge, I enrolled in the <strong>School of Computing and Informatics at Maseno University</strong> to pursue my Bachelor of Science in Information Technology. 
                </p>
                <p>
                  Throughout my coursework, I have actively supplemented lectures with self-directed lab work: configuring virtual router topologies in Cisco Packet Tracer, engineering relational database schemas with MySQL, and building modular full-stack web applications using Python, Django, and modern frontend tools.
                </p>
                <p>
                  Currently, I am seeking an <strong>IT Attachment opportunity</strong> where I can bring my technical enthusiasm, disciplined work ethic, and quick learning curve to a dynamic engineering team.
                </p>
              </div>
            </Card>
          </MotionReveal>

          {/* Education Card */}
          <MotionReveal delay={0.12} duration={0.3}>
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-[#071B33] dark:text-white mb-6 flex items-center gap-3">
                <GraduationCap className="text-[#D9A321]" size={26} /> Academic Credentials
              </h2>

              <div className="border-l-2 border-[#D9A321] pl-6 relative space-y-8">
                {/* Maseno University */}
                <div className="relative">
                  <div className="absolute w-4 h-4 rounded-full bg-[#D9A321] -left-[31px] top-1.5 border-2 border-white dark:border-[#071B33]" />
                  <span className="text-xs font-bold text-[#D9A321] uppercase tracking-wider">
                    2024 – 2028 (Expected)
                  </span>
                  <h3 className="text-lg font-bold text-[#071B33] dark:text-white mt-0.5">
                    Bachelor of Science in Information Technology
                  </h3>
                  <p className="text-sm font-semibold text-[#071B33] dark:text-slate-200">
                    Maseno University — School of Computing & Informatics
                  </p>
                  <p className="text-xs text-[#5A6472] dark:text-slate-400 mt-2 leading-relaxed">
                    Key Coursework: Object-Oriented Programming (Python, C++), Data Communication & Computer Networks, Database Systems Design & Management (SQL), Web Systems Architecture, Operating Systems.
                  </p>
                </div>

                {/* Cisco Networking Academy */}
                <div className="relative">
                  <div className="absolute w-4 h-4 rounded-full bg-slate-400 -left-[31px] top-1.5 border-2 border-white dark:border-[#071B33]" />
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    SummerCamp25
                  </span>
                  <h3 className="text-lg font-bold text-[#071B33] dark:text-white mt-0.5">
                    CCNA: Introduction to Networks Coursework
                  </h3>
                  <p className="text-sm font-semibold text-[#071B33] dark:text-slate-200">
                    Cisco Networking Academy
                  </p>
                  <p className="text-xs text-[#5A6472] dark:text-slate-400 mt-2 leading-relaxed">
                    Covered OSI model layers, IPv4/IPv6 addressing schemas, VLSM subnetting, Ethernet switching concepts, router and switch basic security configurations.
                  </p>
                </div>
              </div>
            </Card>
          </MotionReveal>

          {/* Core Values */}
          <MotionReveal delay={0.18} duration={0.3}>
            <Card className="p-8">
              <h2 className="text-2xl font-bold text-[#071B33] dark:text-white mb-6 flex items-center gap-3">
                <Heart className="text-[#D9A321]" size={24} /> Values & Principles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {coreValues.map((v) => (
                  <div key={v.title} className="p-4 rounded-xl bg-[#F4F6F8] dark:bg-[#102C52] border border-slate-200 dark:border-[#1E3A5F]">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle2 size={16} className="text-[#D9A321]" />
                      <h4 className="text-sm font-bold text-[#071B33] dark:text-white">{v.title}</h4>
                    </div>
                    <p className="text-xs text-[#5A6472] dark:text-slate-300 leading-relaxed">{v.desc}</p>
                  </div>
                ))}
              </div>
            </Card>
          </MotionReveal>

        </div>

        {/* Right Column: Quick Facts & Highlights (1 col) */}
        <div className="space-y-6">
          
          <Card className="p-6">
            <h3 className="text-base font-bold text-[#071B33] dark:text-white mb-4 pb-3 border-b border-slate-100 dark:border-[#1E3A5F]">
              Quick Facts
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#D9A321] shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-[#071B33] dark:text-white">Location</span>
                  <span className="text-xs text-[#5A6472] dark:text-slate-400">Kisumu, Kenya</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Code2 size={18} className="text-[#D9A321] shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-[#071B33] dark:text-white">Core Focus</span>
                  <span className="text-xs text-[#5A6472] dark:text-slate-400">Full-Stack Development & Python</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Cpu size={18} className="text-[#D9A321] shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-[#071B33] dark:text-white">Infrastructure</span>
                  <span className="text-xs text-[#5A6472] dark:text-slate-400">Cisco CCNA 1, Linux Administration</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Target size={18} className="text-[#D9A321] shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-[#071B33] dark:text-white">Immediate Goal</span>
                  <span className="text-xs text-[#5A6472] dark:text-slate-400">IT Industrial Attachment (2025/2026)</span>
                </div>
              </li>
            </ul>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-[#071B33] to-[#0D2544] text-white border-2 border-[#D9A321]">
            <h3 className="text-base font-bold text-white mb-2">
              Interested in Collaboration?
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-6">
              I am eager to contribute to innovative software or networking infrastructure projects. Let&apos;s talk!
            </p>
            <div className="space-y-2">
              <Button href="/contact" variant="primary" size="sm" className="w-full">
                Get in Touch
              </Button>
              <Button href="/resume" variant="outline" size="sm" className="w-full border-white text-white hover:bg-white hover:text-[#071B33]">
                Download CV
              </Button>
            </div>
          </Card>

        </div>

      </div>
    </Section>
  );
}
