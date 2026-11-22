import { Award, ShieldCheck, ExternalLink, Calendar, FileText, CheckCircle2, Compass } from "lucide-react";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { BackLink } from "@/components/ui/BackToTop";
import MotionReveal from "@/components/theme/MotionReveal";
import { getCertifications, getTimeline } from "@/lib/content";

export const metadata = {
  title: "Certifications & Achievements",
  description: "Verified academic and technical credentials from Cisco Networking Academy and Maseno University.",
};

export default function CertificationsPage() {
  const certs = getCertifications();
  const timeline = getTimeline();

  return (
    <Section alternate>
      <BackLink href="/" label="Return to Home" />

      {/* Header */}
      <div className="mb-14 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D9A321] mb-2 block">
          Verified Credentials
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#071B33] dark:text-white tracking-tight mb-4">
          Certifications & <span className="text-[#D9A321]">Achievements</span>
        </h1>
        <p className="text-lg text-[#5A6472] dark:text-slate-300 leading-relaxed">
          Verifiable academic certificates, technical course badges, and my continuous learning roadmap across networking, hardware, and cybersecurity.
        </p>
        <div className="mt-4 w-16 h-1 bg-[#D9A321] rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Column: Certifications List (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold text-[#071B33] dark:text-white flex items-center gap-2 mb-6">
            <ShieldCheck className="text-[#D9A321]" size={24} /> Verified Course Badges & Certificates
          </h2>

          {certs.map((cert, index) => (
            <MotionReveal key={index} delay={index * 0.08} duration={0.3}>
              <Card className="p-8 relative overflow-hidden flex flex-col sm:flex-row gap-6 items-start">
                {/* Gold Accent Bar */}
                <div className="absolute top-0 left-0 w-1.5 h-full bg-[#D9A321]" />

                {/* Certificate Icon Box */}
                <div className="w-16 h-16 shrink-0 rounded-2xl bg-[#F4F6F8] dark:bg-[#102C52] border border-slate-200 dark:border-[#1E3A5F] flex items-center justify-center text-[#D9A321]">
                  <FileText size={28} />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h3 className="text-xl font-bold text-[#071B33] dark:text-white">
                      {cert.title}
                    </h3>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                      <CheckCircle2 size={12} /> Verified
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-[#D9A321] mb-3">
                    {cert.issuer}
                  </p>

                  <p className="text-sm text-[#5A6472] dark:text-slate-300 leading-relaxed mb-4">
                    {cert.description}
                  </p>

                  <div className="pt-4 border-t border-slate-100 dark:border-[#1E3A5F] flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="flex items-center gap-1.5 text-[#5A6472] dark:text-slate-400">
                      <Calendar size={13} /> {cert.date}
                    </span>

                    {cert.link && (
                      <Button
                        href={cert.link}
                        variant="ghost"
                        size="sm"
                        target="_blank"
                        className="px-0 font-bold text-[#D9A321] hover:text-[#C28E18]"
                      >
                        Inspect Certificate PDF <ExternalLink size={13} className="ml-1" />
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            </MotionReveal>
          ))}
        </div>

        {/* Right Column: Roadmap & Future Horizon (1 col) */}
        <div className="space-y-6">
          <MotionReveal delay={0.15} duration={0.3}>
            <Card className="p-6">
              <h3 className="text-base font-bold text-[#071B33] dark:text-white mb-4 pb-3 border-b border-slate-100 dark:border-[#1E3A5F] flex items-center gap-2">
                <Compass className="text-[#D9A321]" size={18} /> Cybersecurity Horizon
              </h3>
              <p className="text-xs text-[#5A6472] dark:text-slate-300 leading-relaxed mb-4">
                Building on CCNA networking principles, my forward-looking learning objectives are aimed toward network security, threat analysis, and defensive systems:
              </p>

              <ul className="space-y-3 text-xs">
                <li className="p-3 rounded-lg bg-[#F4F6F8] dark:bg-[#102C52] border border-slate-200 dark:border-[#1E3A5F]">
                  <strong className="block text-[#071B33] dark:text-white mb-0.5">Network Security Fundamentals</strong>
                  <span className="text-slate-500 dark:text-slate-400">Firewalls, ACL filtering, IPS/IDS concepts, and VPN tunneling.</span>
                </li>
                <li className="p-3 rounded-lg bg-[#F4F6F8] dark:bg-[#102C52] border border-slate-200 dark:border-[#1E3A5F]">
                  <strong className="block text-[#071B33] dark:text-white mb-0.5">Security Operations & Linux Hardening</strong>
                  <span className="text-slate-500 dark:text-slate-400">Privilege management, audit logging, and automated vulnerability scanning.</span>
                </li>
                <li className="p-3 rounded-lg bg-[#F4F6F8] dark:bg-[#102C52] border border-slate-200 dark:border-[#1E3A5F]">
                  <strong className="block text-[#071B33] dark:text-white mb-0.5">Ethical Hacking Explorations</strong>
                  <span className="text-slate-500 dark:text-slate-400">Packet inspection, web application penetration basics, and defensive hardening.</span>
                </li>
              </ul>
            </Card>
          </MotionReveal>

          <MotionReveal delay={0.25} duration={0.3}>
            <Card className="p-6 bg-[#071B33] text-white border-2 border-[#D9A321]">
              <h3 className="text-base font-bold text-white mb-2">
                Verification Policy
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                In accordance with Section 7 of the portfolio guidelines, CCNA 1 is represented strictly as coursework and completed module training rather than a full CCNA composite badge.
              </p>
            </Card>
          </MotionReveal>
        </div>

      </div>
    </Section>
  );
}
