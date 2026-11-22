"use client";

import { useState } from "react";
import { Palette, Eye, Layout, Layers, Sparkles } from "lucide-react";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Lightbox from "@/components/ui/Lightbox";
import { BackLink } from "@/components/ui/BackToTop";
import MotionReveal from "@/components/theme/MotionReveal";

export default function DesignPage() {
  const [activeImage, setActiveImage] = useState<{
    src: string;
    title: string;
    desc: string;
  } | null>(null);

  const designItems = [
    {
      title: "Jostech Genesis UI System",
      category: "UI/UX & Design System",
      tools: ["Figma", "Tailwind CSS"],
      description: "Component layout library featuring cohesive navy and gold tokens, modular card wrappers, and responsive navigation schemes.",
      image: "/images/design/ui-system.png",
    },
    {
      title: "Maseno Campus Tech Summit Banner",
      category: "Digital Event Graphics",
      tools: ["Photoshop", "Illustrator"],
      description: "High-impact visual banner highlighting keynote developer tracks, campus informatics symposium, and student hackathons.",
      image: "/images/design/summit-banner.png",
    },
    {
      title: "Maseno TFMS Fleet Dashboard Concept",
      category: "Product Interface",
      tools: ["Figma", "Wireframing"],
      description: "Interactive dashboard mockups simplifying vehicle requisition tracking, driver dispatch, and automated maintenance status logs.",
      image: "/images/design/fleet-dashboard.png",
    },
    {
      title: "Minimalist Developer Brand Identity",
      category: "Branding & Typography",
      tools: ["Illustrator", "Canva"],
      description: "Clean geometric monogram logo exploration focused on bold initials and modern typographic proportions.",
      image: "/images/design/brand-identity.png",
    },
  ];

  return (
    <Section alternate>
      <BackLink href="/" label="Return to Home" />

      {/* Header */}
      <div className="mb-14 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D9A321] mb-2 block">
          Visual & Creative Media
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#071B33] dark:text-white tracking-tight mb-4">
          Design & <span className="text-[#D9A321]">Creative Work</span>
        </h1>
        <p className="text-lg text-[#5A6472] dark:text-slate-300 leading-relaxed">
          Where engineering precision meets intuitive aesthetics. A curated showcase of user interface prototypes, event posters, brand identities, and digital media layouts.
        </p>
        <div className="mt-4 w-16 h-1 bg-[#D9A321] rounded-full" />
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {designItems.map((item, index) => (
          <MotionReveal key={index} delay={index * 0.08} duration={0.3} className="h-full">
            <Card className="overflow-hidden group flex flex-col justify-between h-full">
              {/* Image Thumbnail Placeholder / Lightbox Trigger */}
              <div
                onClick={() =>
                  setActiveImage({
                    src: item.image,
                    title: item.title,
                    desc: item.description,
                  })
                }
                className="relative aspect-video bg-[#071B33] dark:bg-[#102C52] flex items-center justify-center cursor-pointer overflow-hidden group-hover:opacity-95 transition-opacity"
              >
                <div className="text-center p-6 text-white">
                  <Palette size={40} className="mx-auto text-[#D9A321] mb-3 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-bold block">{item.title}</span>
                  <span className="text-xs text-slate-400 mt-1 inline-flex items-center gap-1">
                    <Eye size={12} /> Click for full preview
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-[#D9A321] uppercase tracking-wider">
                    {item.category}
                  </span>
                  <div className="flex gap-1.5">
                    {item.tools.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#F4F6F8] dark:bg-[#102C52] text-[#071B33] dark:text-slate-300 border border-slate-200 dark:border-[#1E3A5F]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-[#071B33] dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-[#5A6472] dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Card>
          </MotionReveal>
        ))}
      </div>

      {/* Design Principles Banner */}
      <div className="rounded-2xl bg-white dark:bg-[#0D2544] border border-slate-200 dark:border-[#1E3A5F] p-8 md:p-10 shadow-sm">
        <h3 className="text-xl font-bold text-[#071B33] dark:text-white mb-6 flex items-center gap-2">
          <Sparkles className="text-[#D9A321]" size={22} /> Creative Principles
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-4 rounded-xl bg-[#F4F6F8] dark:bg-[#102C52] border border-slate-200 dark:border-[#1E3A5F]">
            <h4 className="text-sm font-bold text-[#071B33] dark:text-white mb-1">Visual Hierarchy</h4>
            <p className="text-xs text-[#5A6472] dark:text-slate-300">
              Guiding user attention through deliberate typographic scale, strategic contrast, and uncluttered layout structures.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#F4F6F8] dark:bg-[#102C52] border border-slate-200 dark:border-[#1E3A5F]">
            <h4 className="text-sm font-bold text-[#071B33] dark:text-white mb-1">Functional Simplicity</h4>
            <p className="text-xs text-[#5A6472] dark:text-slate-300">
              Form follows function. Eliminating visual noise so users interact effortlessly with application features.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#F4F6F8] dark:bg-[#102C52] border border-slate-200 dark:border-[#1E3A5F]">
            <h4 className="text-sm font-bold text-[#071B33] dark:text-white mb-1">Accessible Standards</h4>
            <p className="text-xs text-[#5A6472] dark:text-slate-300">
              Ensuring compliant WCAG color ratios, clear tactile button states, and readable font weights across light and dark modes.
            </p>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <Lightbox
          isOpen={Boolean(activeImage)}
          onClose={() => setActiveImage(null)}
          imageSrc={activeImage.src}
          title={activeImage.title}
          description={activeImage.desc}
        />
      )}
    </Section>
  );
}
