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
      className={`rounded-2xl bg-white border transition-all duration-300 ${
        highlight
          ? "border-[#D9A321] shadow-md shadow-[#D9A321]/5"
          : "border-slate-200"
      } ${
        hoverEffect
          ? "hover:border-[#D9A321] hover:shadow-lg hover:shadow-[#071B33]/5 hover:-translate-y-1"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}