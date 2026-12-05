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
      "bg-[#F4F6F8] text-[#071B33] border border-slate-200",
    success:
      "bg-emerald-50 text-emerald-700 border border-emerald-200",
    blue: "bg-sky-50 text-sky-700 border border-sky-200",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full transition-colors ${sizeStyles[size]} ${variants[variant]} ${className}`}
    >
      {text || children}
    </span>
  );
}