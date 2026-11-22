import { ReactNode } from "react";

interface BadgeProps {
  text?: string;
  children?: ReactNode;
  variant?: "gold" | "navy" | "neutral" | "success" | "blue";
  size?: "sm" | "md";
  className?: string;
}

export default function Badge({
  text,
  children,
  variant = "gold",
  size = "md",
  className = "",
}: BadgeProps) {
  const sizeStyles = {
    sm: "px-2.5 py-0.5 text-xs font-medium",
    md: "px-3 py-1 text-xs font-semibold",
  };

  const variants = {
    gold: "bg-[#D9A321]/15 text-[#D9A321] border border-[#D9A321]/40",
    navy: "bg-[#071B33] text-white border border-[#1E3A5F]",
    neutral:
      "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700",
    success:
      "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30",
    blue: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/30",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full transition-colors ${sizeStyles[size]} ${variants[variant]} ${className}`}
    >
      {text || children}
    </span>
  );
}
