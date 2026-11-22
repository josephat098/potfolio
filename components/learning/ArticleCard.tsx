"use client";

import Link from "next/link";
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";
import { ArticleFrontmatter } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import MotionReveal from "@/components/theme/MotionReveal";

interface ArticleCardProps {
  article: ArticleFrontmatter;
  index?: number;
}

export default function ArticleCard({ article, index = 0 }: ArticleCardProps) {
  return (
    <MotionReveal delay={Math.min(index * 0.08, 0.3)} duration={0.3} className="h-full">
      <article className="group rounded-2xl bg-white dark:bg-[#0D2544] border border-slate-200 dark:border-[#1E3A5F] hover:border-[#D9A321] p-6 flex flex-col h-full transition-all duration-300 hover:shadow-xl hover:shadow-[#071B33]/5 dark:hover:shadow-[#D9A321]/5 hover:-translate-y-1">
        {/* Meta Bar */}
        <div className="flex items-center justify-between text-xs text-[#5A6472] dark:text-slate-400 mb-3">
          <span className="font-bold text-[#D9A321] uppercase tracking-wider">
            {article.category}
          </span>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Calendar size={13} /> {formatDate(article.date)}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={13} /> {article.readTime}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-[#071B33] dark:text-white mb-3 group-hover:text-[#D9A321] transition-colors leading-snug">
          <Link href={`/learning/${article.slug}`}>
            {article.title}
          </Link>
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-[#5A6472] dark:text-slate-300 leading-relaxed mb-6 line-clamp-3">
          {article.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md bg-[#F4F6F8] dark:bg-[#102C52] text-[#5A6472] dark:text-slate-300 border border-slate-200 dark:border-[#1E3A5F]"
            >
              <Tag size={10} className="text-[#D9A321]" />
              {tag}
            </span>
          ))}
        </div>

        {/* Read link */}
        <div className="pt-4 border-t border-slate-100 dark:border-[#1E3A5F] flex items-center justify-between">
          <Link
            href={`/learning/${article.slug}`}
            className="text-xs font-bold text-[#071B33] dark:text-[#D9A321] inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform"
          >
            Read Article <ArrowRight size={14} />
          </Link>
        </div>
      </article>
    </MotionReveal>
  );
}
