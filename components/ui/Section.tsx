import { ReactNode } from "react";

interface SectionProps {
  id?: string;
  className?: string;
  containerClassName?: string;
  alternate?: boolean;
  title?: string;
  subtitle?: string;
  tag?: string;
  children: ReactNode;
}

export default function Section({
  id,
  className = "",
  containerClassName = "",
  alternate = false,
  title,
  subtitle,
  tag,
  children,
}: SectionProps) {
  const bgClass = alternate
    ? "bg-[#F4F6F8] dark:bg-[#0D2544]"
    : "bg-white dark:bg-[#071B33]";

  return (
    <section id={id} className={`py-16 md:py-24 transition-colors ${bgClass} ${className}`}>
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${containerClassName}`}>
        {(title || subtitle || tag) && (
          <div className="mb-12 max-w-3xl">
            {tag && (
              <span className="inline-block text-xs uppercase tracking-widest font-bold text-[#D9A321] mb-2">
                {tag}
              </span>
            )}
            {title && (
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#071B33] dark:text-white tracking-tight">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-3 text-base md:text-lg text-[#5A6472] dark:text-slate-300 leading-relaxed">
                {subtitle}
              </p>
            )}
            <div className="mt-4 w-16 h-1 bg-[#D9A321] rounded-full" />
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
