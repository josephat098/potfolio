"use client";

import Link from "next/link";
import { Mail, MapPin, GraduationCap, ArrowUp } from "lucide-react";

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

export default function Footer() {
  return (
    <footer className="bg-[#071B33] text-slate-300 border-t border-[#1E3A5F] pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#1E3A5F]">
          
          {/* Brand & Bio (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="w-9 h-9 rounded-lg bg-[#0D2544] border border-[#D9A321] text-[#D9A321] font-extrabold text-lg flex items-center justify-center">
                JO
              </span>
              <span className="text-xl font-bold text-white tracking-tight">
                Josephat Opiyo Ochieng
              </span>
            </Link>
            
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Information Technology student at Maseno University. Building robust software architectures, mastering Cisco networking principles, and crafting intuitive user interfaces.
            </p>

            <div className="flex flex-col gap-2 pt-2 text-xs text-slate-400">
              <span className="flex items-center gap-2">
                <GraduationCap size={15} className="text-[#D9A321]" />
                Maseno University — School of Computing & Informatics
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={15} className="text-[#D9A321]" />
                Kisumu, Kenya
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-[#D9A321] transition-colors">
                  About Me
                </Link>
              </li>
              <li>
                <Link href="/skills" className="hover:text-[#D9A321] transition-colors">
                  Technical Skills
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#D9A321] transition-colors">
                  Projects & Case Studies
                </Link>
              </li>
              <li>
                <Link href="/networking" className="hover:text-[#D9A321] transition-colors">
                  Networking & Infrastructure
                </Link>
              </li>
              <li>
                <Link href="/experience" className="hover:text-[#D9A321] transition-colors">
                  Experience & Leadership
                </Link>
              </li>
            </ul>
          </div>

          {/* Portfolio & Creative */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Specialties
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/certifications" className="hover:text-[#D9A321] transition-colors">
                  Certifications & Badges
                </Link>
              </li>
              <li>
                <Link href="/design" className="hover:text-[#D9A321] transition-colors">
                  Design & Creative Work
                </Link>
              </li>
              <li>
                <Link href="/learning" className="hover:text-[#D9A321] transition-colors">
                  Learning & Knowledge Hub
                </Link>
              </li>
              <li>
                <Link href="/resume" className="hover:text-[#D9A321] transition-colors">
                  Download Curriculum Vitae
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#D9A321] transition-colors">
                  Attachment Inquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Connect
            </h3>
            <div className="flex gap-3 mb-4">
              <a
                href="https://github.com/josephat098"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#0D2544] border border-[#1E3A5F] flex items-center justify-center text-slate-300 hover:text-[#D9A321] hover:border-[#D9A321] transition-colors"
                aria-label="GitHub Profile"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href="https://linkedin.com/in/josephat-opiyo"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#0D2544] border border-[#1E3A5F] flex items-center justify-center text-slate-300 hover:text-[#D9A321] hover:border-[#D9A321] transition-colors"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href="mailto:ochiengjosephat38@gmail.com"
                className="w-9 h-9 rounded-lg bg-[#0D2544] border border-[#1E3A5F] flex items-center justify-center text-slate-300 hover:text-[#D9A321] hover:border-[#D9A321] transition-colors"
                aria-label="Email Contact"
              >
                <Mail size={18} />
              </a>
            </div>
            <p className="text-xs text-slate-400">
              Open to IT attachment, junior developer roles, and technical collaborations.
            </p>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 Josephat Opiyo Ochieng. Built with Next.js, TypeScript & Tailwind CSS.</p>
          <div className="flex items-center gap-6">
            <span>Option 2 Frontend-First Launch</span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1 hover:text-[#D9A321] transition-colors"
            >
              Back to top <ArrowUp size={12} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
