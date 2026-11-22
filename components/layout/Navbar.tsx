"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, FileDown } from "lucide-react";
import ThemeToggle from "@/components/theme/ThemeToggle";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  const primaryLinks = [
    { name: "About", href: "/about" },
    { name: "Skills", href: "/skills" },
    { name: "Projects", href: "/projects" },
    { name: "Networking", href: "/networking" },
    { name: "Experience", href: "/experience" },
    { name: "Certifications", href: "/certifications" },
  ];

  const secondaryLinks = [
    { name: "Design & Creative", href: "/design" },
    { name: "Learning Hub", href: "/learning" },
  ];

  const allMobileLinks = [
    { name: "Home", href: "/" },
    { name: "About Me", href: "/about" },
    { name: "Technical Skills", href: "/skills" },
    { name: "Projects & Innovations", href: "/projects" },
    { name: "Networking & IT", href: "/networking" },
    { name: "Experience & Leadership", href: "/experience" },
    { name: "Certifications & Achievements", href: "/certifications" },
    { name: "Design & Creative Work", href: "/design" },
    { name: "Learning & Knowledge Hub", href: "/learning" },
    { name: "Resume / CV", href: "/resume" },
    { name: "Contact & Collaboration", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-[#071B33]/95 backdrop-blur-md shadow-md border-b border-slate-200 dark:border-[#1E3A5F]"
          : "bg-white dark:bg-[#071B33] border-b border-slate-200/80 dark:border-[#1E3A5F]/80"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="w-10 h-10 rounded-xl bg-[#071B33] dark:bg-[#0D2544] border-2 border-[#D9A321] text-[#D9A321] font-extrabold text-xl flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              JO
            </span>
            <div className="hidden sm:block">
              <span className="text-base font-extrabold text-[#071B33] dark:text-white tracking-tight block leading-tight">
                Josephat Opiyo
              </span>
              <span className="text-xs text-[#5A6472] dark:text-slate-400 font-medium">
                IT & Software Innovation
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1" aria-label="Main Navigation">
            {primaryLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors duration-150 ${
                    active
                      ? "text-[#D9A321] bg-[#D9A321]/10 dark:bg-[#0D2544]"
                      : "text-[#071B33] dark:text-slate-200 hover:text-[#D9A321] hover:bg-slate-100 dark:hover:bg-[#0D2544]/60"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Dropdown for More */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                onBlur={() => setTimeout(() => setDropdownOpen(false), 200)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  secondaryLinks.some((l) => isActive(l.href))
                    ? "text-[#D9A321] bg-[#D9A321]/10"
                    : "text-[#071B33] dark:text-slate-200 hover:text-[#D9A321] hover:bg-slate-100 dark:hover:bg-[#0D2544]/60"
                }`}
                aria-expanded={dropdownOpen}
              >
                More <ChevronDown size={14} className={`transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {dropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-52 bg-white dark:bg-[#0D2544] border border-slate-200 dark:border-[#1E3A5F] rounded-xl shadow-xl py-2 z-50">
                  {secondaryLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="block px-4 py-2.5 text-sm font-medium text-[#071B33] dark:text-slate-200 hover:text-[#D9A321] hover:bg-[#F4F6F8] dark:hover:bg-[#102C52] transition-colors"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Action Buttons & Theme Toggle */}
          <div className="hidden sm:flex items-center gap-3">
            <ThemeToggle />

            <Link
              href="/resume"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg border border-slate-300 dark:border-[#1E3A5F] text-[#071B33] dark:text-slate-200 hover:border-[#D9A321] hover:text-[#D9A321] transition-colors"
            >
              <FileDown size={15} /> Resume
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center px-4 py-2 text-xs font-bold rounded-lg bg-[#D9A321] text-[#071B33] hover:bg-[#C28E18] shadow-sm transition-all"
            >
              Get in Touch
            </Link>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-[#071B33] dark:text-white hover:bg-slate-100 dark:hover:bg-[#0D2544] focus:outline-none"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-white dark:bg-[#071B33] border-b border-slate-200 dark:border-[#1E3A5F] shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <div className="px-4 pt-3 pb-6 space-y-1">
            {allMobileLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`block px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    active
                      ? "bg-[#D9A321]/15 text-[#D9A321]"
                      : "text-[#071B33] dark:text-slate-200 hover:bg-[#F4F6F8] dark:hover:bg-[#0D2544] hover:text-[#D9A321]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-4 border-t border-slate-200 dark:border-[#1E3A5F] flex flex-col gap-2">
              <Link
                href="/resume"
                className="w-full text-center py-2.5 rounded-lg text-sm font-bold border border-[#D9A321] text-[#071B33] dark:text-[#D9A321] hover:bg-[#D9A321] hover:text-[#071B33] transition-colors"
              >
                Download Resume (PDF)
              </Link>
              <Link
                href="/contact"
                className="w-full text-center py-2.5 rounded-lg text-sm font-bold bg-[#D9A321] text-[#071B33] hover:bg-[#C28E18] transition-colors"
              >
                Contact & Collaboration
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
