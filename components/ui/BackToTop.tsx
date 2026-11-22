"use client";

import { useEffect, useState } from "react";
import { ArrowUp, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#071B33] text-[#D9A321] dark:bg-[#D9A321] dark:text-[#071B33] border border-[#D9A321]/40 shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer"
      title="Back to top"
    >
      <ArrowUp size={20} strokeWidth={2.5} />
    </button>
  );
}

export function BackLink({
  href = "/",
  label = "Back to Home",
}: {
  href?: string;
  label?: string;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center text-sm font-semibold text-[#5A6472] dark:text-slate-400 hover:text-[#D9A321] dark:hover:text-[#D9A321] transition-colors mb-8 group"
    >
      <ArrowLeft size={16} className="mr-2 transition-transform group-hover:-translate-x-1" />
      {label}
    </Link>
  );
}
