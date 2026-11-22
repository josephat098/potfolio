"use client";

import Link from "next/link";
import { X } from "lucide-react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: Array<{ name: string; href: string }>;
}

export default function MobileMenu({ isOpen, onClose, links }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
      onClick={onClose}
    >
      <div
        className="fixed top-0 right-0 w-72 h-full bg-white dark:bg-[#071B33] border-l border-slate-200 dark:border-[#1E3A5F] p-6 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-[#1E3A5F]">
          <span className="text-lg font-bold text-[#071B33] dark:text-white">
            Navigation
          </span>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-500 hover:text-[#071B33] dark:hover:text-white"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 space-y-1">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={onClose}
              className="block px-3 py-2 text-sm font-semibold rounded-lg text-[#071B33] dark:text-slate-200 hover:bg-[#F4F6F8] dark:hover:bg-[#0D2544] hover:text-[#D9A321]"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="pt-4 border-t border-slate-200 dark:border-[#1E3A5F]">
          <Link
            href="/resume"
            onClick={onClose}
            className="block w-full py-2.5 text-center text-xs font-bold rounded-lg border border-[#D9A321] text-[#071B33] dark:text-[#D9A321] mb-2"
          >
            Download CV
          </Link>
          <Link
            href="/contact"
            onClick={onClose}
            className="block w-full py-2.5 text-center text-xs font-bold rounded-lg bg-[#D9A321] text-[#071B33]"
          >
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
