"use client";

import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { ArrowRight, Download, Send, Terminal, Network, ShieldCheck } from "lucide-react";
import MotionReveal from "@/components/theme/MotionReveal";

export default function Hero() {
  return (
    // Reduced the minimum height from 85vh to 70vh to make it more compact
    <section className="relative min-h-[70vh] flex items-center justify-center bg-white overflow-hidden border-b border-slate-200">
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-[#D9A321]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-64 h-64 bg-[#071B33]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Reduced py-20 to py-12 for tighter spacing */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        
        {/* Status Pill - Comic Font */}
        <MotionReveal delay={0.05} yOffset={10}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F4F6F8] border border-slate-200 mb-6 shadow-sm font-['Comic_Sans_MS','Comic_Neue',cursive]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-[#071B33] tracking-wide uppercase">
              Available for IT Attachment
            </span>
          </div>
        </MotionReveal>

        {/* Headline - Comic Font & Drastically Reduced Size */}
        <MotionReveal delay={0.12} yOffset={14}>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#071B33] tracking-tight mb-4 max-w-3xl mx-auto leading-snug font-['Comic_Sans_MS','Comic_Neue',cursive]">
            Engineering Practical Systems.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D9A321] via-[#EAB308] to-[#D9A321]">
              Exploring Network Foundations.
            </span>
          </h1>
        </MotionReveal>

        {/* Subtitle - Clean Font, Smaller Size */}
        <MotionReveal delay={0.18} yOffset={14}>
          <p className="text-sm sm:text-base md:text-lg text-[#5A6472] max-w-2xl mx-auto mb-8 leading-relaxed">
            I am <strong className="text-[#071B33]">Josephat Opiyo Ochieng</strong>, an IT scholar at{" "}
            <span className="text-[#D9A321] font-semibold">Maseno University</span>. I build robust web architectures, design relational databases, and configure enterprise networks.
          </p>
        </MotionReveal>

        {/* Highlight Pills - Reduced size */}
        <MotionReveal delay={0.24} yOffset={12}>
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <Badge variant="gold" size="sm">
              <Terminal size={12} className="text-[#D9A321]" /> Full-Stack Dev
            </Badge>
            <Badge variant="neutral" size="sm">
              <Network size={12} /> Cisco CCNA 1
            </Badge>
            <Badge variant="neutral" size="sm">
              MySQL & DB Architecture
            </Badge>
            <Badge variant="neutral" size="sm">
              Python & Automation
            </Badge>
            <Badge variant="gold" size="sm">
              <ShieldCheck size={12} className="text-[#D9A321]" /> Verified Academic
            </Badge>
          </div>
        </MotionReveal>

        {/* Action Buttons - Changed to md size instead of lg */}
        <MotionReveal delay={0.3} yOffset={10}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto">
            <Button href="/projects" variant="primary" size="md" className="w-full sm:w-auto">
              View Projects <ArrowRight size={16} />
            </Button>
            <Button href="/contact" variant="secondary" size="md" className="w-full sm:w-auto">
              Discuss Attachment <Send size={16} />
            </Button>
            <Button href="/resume" variant="outline" size="md" className="w-full sm:w-auto">
              Resume <Download size={16} />
            </Button>
          </div>
        </MotionReveal>

      </div>
    </section>
  );
}