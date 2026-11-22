import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverEffect?: boolean;
  highlight?: boolean;
}

export default function Card({
  children,
  className = "",
  hoverEffect = true,
  highlight = false,
}: CardProps) {
  return (
    <div
      className={`rounded-2xl bg-white dark:bg-[#0D2544] border transition-all duration-300 ${
        highlight
          ? "border-[#D9A321] shadow-md shadow-[#D9A321]/5"
          : "border-slate-200 dark:border-[#1E3A5F]"
      } ${
        hoverEffect
          ? "hover:border-[#D9A321] hover:shadow-lg hover:shadow-[#071B33]/5 dark:hover:shadow-[#D9A321]/5 hover:-translate-y-1"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
