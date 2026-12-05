import { Mail, MapPin, GraduationCap, Clock, MessageSquare, ShieldCheck, Phone, MessageCircle } from "lucide-react";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import ContactForm from "@/components/sections/ContactForm";
import { BackLink } from "@/components/ui/BackToTop";
import MotionReveal from "@/components/theme/MotionReveal";
import { getSiteConfig } from "@/lib/content";

export const metadata = {
  title: "Contact & Collaboration",
  description: "Get in touch with Josephat Opiyo Ochieng for IT attachment inquiries, software projects, or technical collaborations.",
};

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

export default function ContactPage() {
  const config = getSiteConfig();

  return (
    <Section alternate>
      <BackLink href="/" label="Return to Home" />

      {/* Header */}
      <div className="mb-14 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D9A321] mb-2 block">
          Get in Touch
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#071B33] tracking-tight mb-4">
          Contact & <span className="text-[#D9A321]">Collaboration</span>
        </h1>
        <p className="text-lg text-[#5A6472] leading-relaxed">
          Open to IT Industrial Attachment opportunities, software development projects, technical consultations, and academic research collaborations.
        </p>
        <div className="mt-4 w-16 h-1 bg-[#D9A321] rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Direct Info & Availability (5 cols) */}
        <MotionReveal delay={0.05} duration={0.3} className="lg:col-span-5 space-y-6">
          
          {/* Fixed Status Card (Now White) */}
          <Card className="p-8 bg-white shadow-sm border-2 border-[#D9A321]">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Active Attachment Applicant
            </div>
            <h3 className="text-2xl font-bold text-[#071B33] mb-2">
              Ready for Attachment
            </h3>
            <p className="text-xs sm:text-sm text-[#5A6472] leading-relaxed mb-6">
              I am prepared to immediately integrate into software development, network support, or IT operations teams. Available in Kisumu and nationwide remote/hybrid setups.
            </p>
            <div className="space-y-2 text-xs text-[#5A6472]">
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-[#D9A321]" />
                <span>Response Time: Typically within 24 hours</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-[#D9A321]" />
                <span>Verified academic reference available upon request</span>
              </div>
            </div>
          </Card>

          {/* Details Card */}
          <Card className="p-8 space-y-6">
            <h3 className="text-lg font-bold text-[#071B33] pb-3 border-b border-slate-100">
              Contact Coordinates
            </h3>

            <div className="space-y-4 text-sm">
              {/* Email */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#F4F6F8] flex items-center justify-center text-[#D9A321] shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="block text-xs text-[#5A6472]">Direct Email</span>
                  <a
                    href={`mailto:${config.email}`}
                    className="font-bold text-[#071B33] hover:text-[#D9A321] transition-colors"
                  >
                    {config.email}
                  </a>
                </div>
              </div>

              {/* NEW: Phone Number */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#F4F6F8] flex items-center justify-center text-[#D9A321] shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="block text-xs text-[#5A6472]">Mobile Phone</span>
                  {/* CHANGE THIS TO YOUR ACTUAL NUMBER */}
                  <a
                    href="tel:+254708802686" 
                    className="font-bold text-[#071B33] hover:text-[#D9A321] transition-colors"
                  >
                    +254 708 802 686
                  </a>
                </div>
              </div>

              {/* NEW: WhatsApp */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#25D366]/10 flex items-center justify-center text-[#25D366] shrink-0">
                  <MessageCircle size={18} />
                </div>
                <div>
                  <span className="block text-xs text-[#5A6472]">WhatsApp</span>
                  {/* CHANGE THIS TO YOUR ACTUAL NUMBER (No + sign or spaces) */}
                  <a
                    href="https://wa.me/254708802686" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#071B33] hover:text-[#25D366] transition-colors"
                  >
                    Message me directly
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#F4F6F8] flex items-center justify-center text-[#D9A321] shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="block text-xs text-[#5A6472]">Base Location</span>
                  <span className="font-bold text-[#071B33]">
                    {config.location}
                  </span>
                </div>
              </div>

              {/* University */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#F4F6F8] flex items-center justify-center text-[#D9A321] shrink-0">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <span className="block text-xs text-[#5A6472]">University Institution</span>
                  <span className="font-bold text-[#071B33]">
                    {config.institution}
                  </span>
                  <span className="block text-xs text-[#5A6472] mt-0.5">
                    School of Computing & Informatics
                  </span>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="pt-4 border-t border-slate-100">
              <span className="text-xs font-bold text-[#5A6472] block mb-3 uppercase tracking-wider">
                Professional Networks
              </span>
              <div className="flex gap-3">
                <a
                  href={config.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-[#F4F6F8] text-xs font-bold text-[#071B33] hover:text-[#D9A321] border border-slate-200 flex items-center gap-2 transition-colors"
                >
                  <GithubIcon size={16} /> GitHub
                </a>
                <a
                  href={config.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-[#F4F6F8] text-xs font-bold text-[#071B33] hover:text-[#D9A321] border border-slate-200 flex items-center gap-2 transition-colors"
                >
                  <LinkedinIcon size={16} /> LinkedIn
                </a>
              </div>
            </div>
          </Card>

        </MotionReveal>

        {/* Right Column: Contact Form (7 cols) */}
        <MotionReveal delay={0.15} duration={0.3} className="lg:col-span-7">
          <ContactForm />
        </MotionReveal>

      </div>
    </Section>
  );
}