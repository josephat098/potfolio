"use client";

import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { ArrowRight, Download, Send, Terminal, Network, ShieldCheck } from "lucide-react";
import MotionReveal from "@/components/theme/MotionReveal";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center bg-white dark:bg-[#071B33] overflow-hidden transition-colors border-b border-slate-200 dark:border-[#1E3A5F]">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#D9A321]/5 dark:bg-[#D9A321]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#071B33]/5 dark:bg-[#0D2544] rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        
        {/* Status Pill */}
        <MotionReveal delay={0.05} yOffset={10}>
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#F4F6F8] dark:bg-[#0D2544] border border-slate-200 dark:border-[#1E3A5F] mb-8 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-[#071B33] dark:text-slate-200 tracking-wide uppercase">
              Available for IT Industrial Attachment
            </span>
          </div>
        </MotionReveal>

        {/* Headline */}
        <MotionReveal delay={0.12} yOffset={14}>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-[#071B33] dark:text-white tracking-tight mb-6 max-w-5xl mx-auto leading-tight">
            Engineering Practical Systems.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D9A321] via-[#EAB308] to-[#D9A321]">
              Exploring Network Foundations.
            </span>
          </h1>
        </MotionReveal>

        {/* Subtitle */}
        <MotionReveal delay={0.18} yOffset={14}>
          <p className="text-lg sm:text-xl md:text-2xl text-[#5A6472] dark:text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
            I am <strong className="text-[#071B33] dark:text-white font-bold">Josephat Opiyo Ochieng</strong>, an Information Technology scholar at{" "}
            <span className="text-[#D9A321] font-semibold">Maseno University</span>. I build robust web architectures, design relational databases, configure enterprise networks, and create intuitive digital experiences.
          </p>
        </MotionReveal>

        {/* Highlight Pills */}
        <MotionReveal delay={0.24} yOffset={12}>
          <div className="flex flex-wrap justify-center gap-2.5 mb-12">
            <Badge variant="gold" size="md">
              <Terminal size={13} className="text-[#D9A321]" /> Full-Stack Development
            </Badge>
            <Badge variant="neutral" size="md">
              <Network size={13} /> Cisco Networking (CCNA 1)
            </Badge>
            <Badge variant="neutral" size="md">
              MySQL & Database Architecture
            </Badge>
            <Badge variant="neutral" size="md">
              Python & Automation
            </Badge>
            <Badge variant="gold" size="md">
              <ShieldCheck size={13} className="text-[#D9A321]" /> Verified Academic Track
            </Badge>
          </div>
        </MotionReveal>

        {/* Action Buttons */}
        <MotionReveal delay={0.3} yOffset={10}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto sm:max-w-none">
            <Button href="/projects" variant="primary" size="lg" className="w-full sm:w-auto">
              View Projects & Case Studies <ArrowRight size={18} />
            </Button>
            <Button href="/contact" variant="secondary" size="lg" className="w-full sm:w-auto">
              Discuss Attachment <Send size={18} />
            </Button>
            <Button href="/resume" variant="outline" size="lg" className="w-full sm:w-auto">
              Review Resume <Download size={18} />
            </Button>
          </div>
        </MotionReveal>

      </div>
    </section>
  );
}
