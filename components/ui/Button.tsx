"use client";

import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
  download?: boolean | string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  target,
  rel,
  download,
  type = "button",
  disabled = false,
}: ButtonProps) {
  const sizeStyles = {
    sm: "px-3.5 py-1.5 text-xs font-semibold rounded-md",
    md: "px-5 py-2.5 text-sm font-semibold rounded-lg",
    lg: "px-7 py-3 text-base font-semibold rounded-lg",
  };

  const variants = {
    primary:
      "bg-[#D9A321] text-[#071B33] hover:bg-[#C28E18] active:bg-[#AA7B12] shadow-sm hover:shadow transition-all duration-200 border border-transparent font-bold",
    secondary:
      "bg-[#071B33] text-white hover:bg-[#0D2544] dark:bg-[#0D2544] dark:hover:bg-[#102C52] border border-slate-700/50 shadow-sm transition-all duration-200",
    outline:
      "border-2 border-[#D9A321] text-[#071B33] dark:text-[#D9A321] hover:bg-[#D9A321] hover:text-[#071B33] dark:hover:text-[#071B33] transition-all duration-200",
    ghost:
      "text-[#071B33] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#0D2544] transition-colors duration-150",
  };

  const baseStyles =
    "inline-flex items-center justify-center gap-2 text-center select-none disabled:opacity-50 disabled:pointer-events-none cursor-pointer";
  const combined = `${baseStyles} ${sizeStyles[size]} ${variants[variant]} ${className}`;

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
    return (
      <Link
        href={href}
        className={combined}
        target={target || (isExternal ? "_blank" : undefined)}
        rel={rel || (isExternal ? "noopener noreferrer" : undefined)}
        download={download}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combined}
    >
      {children}
    </button>
  );
}
