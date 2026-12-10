"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, FileDown } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200/80 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo - Made image bigger on mobile */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden border-2 border-[#D9A321] shadow-sm group-hover:scale-105 transition-transform bg-[#071B33] relative">
              <Image 
                src="/profile.jpeg" 
                alt="Josephat Opiyo" 
                width={48} 
                height={48} 
                className="object-cover w-full h-full"
              />
            </div>
            <div className="hidden sm:block">
              <span className="text-base font-extrabold text-[#071B33] tracking-tight block leading-tight">
                Josephat Opiyo
              </span>
              <span className="text-xs text-[#5A6472] font-medium">
                IT & Software Innovation
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1" aria-label="Main Navigation">
            {primaryLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors duration-150 ${
                  isActive(link.href)
                    ? "text-[#D9A321] bg-[#D9A321]/10"
                    : "text-[#071B33] hover:text-[#D9A321] hover:bg-slate-100"
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  secondaryLinks.some((l) => isActive(l.href))
                    ? "text-[#D9A321] bg-[#D9A321]/10"
                    : "text-[#071B33] hover:text-[#D9A321] hover:bg-slate-100"
                }`}
              >
                More <ChevronDown size={14} className={`transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
              </button>
              {dropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-52 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50">
                  {secondaryLinks.map((link) => (
                    <Link key={link.name} href={link.href} className="block px-4 py-2.5 text-sm font-medium text-[#071B33] hover:text-[#D9A321] hover:bg-[#F4F6F8] transition-colors">
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <Link href="/resume" className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg border border-slate-300 text-[#071B33] hover:border-[#D9A321] hover:text-[#D9A321] transition-colors">
              <FileDown size={15} /> Resume
            </Link>
            <Link href="/contact" className="inline-flex items-center px-4 py-2 text-xs font-bold rounded-lg bg-[#D9A321] text-[#071B33] hover:bg-[#C28E18] shadow-sm transition-all">
              Get in Touch
            </Link>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-[#071B33] bg-[#F4F6F8] hover:bg-slate-200 focus:outline-none transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer - Now an absolute overlay so it doesn't mess up page spacing */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-2xl max-h-[85vh] overflow-y-auto">
          <div className="px-4 pt-3 pb-6 space-y-1">
            {allMobileLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`block px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                  isActive(link.href)
                    ? "bg-[#D9A321]/15 text-[#D9A321]"
                    : "text-[#071B33] hover:bg-[#F4F6F8] hover:text-[#D9A321]"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-slate-200 flex flex-col gap-2">
              <Link href="/resume" className="w-full text-center py-2.5 rounded-lg text-sm font-bold border border-[#D9A321] text-[#071B33] hover:bg-[#D9A321] transition-colors">
                Download Resume (PDF)
              </Link>
              <Link href="/contact" className="w-full text-center py-2.5 rounded-lg text-sm font-bold bg-[#D9A321] text-[#071B33] hover:bg-[#C28E18] transition-colors">
                Contact & Collaboration
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}