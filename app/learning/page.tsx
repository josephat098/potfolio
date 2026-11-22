import { BookOpen, Sparkles } from "lucide-react";
import Section from "@/components/ui/Section";
import ArticleCard from "@/components/learning/ArticleCard";
import { BackLink } from "@/components/ui/BackToTop";
import { getAllArticles } from "@/lib/content";

export const metadata = {
  title: "Learning & Knowledge Hub",
  description: "Technical writeups, networking cheat sheets, and development tutorials written by Josephat Opiyo.",
};

export default function LearningPage() {
  const articles = getAllArticles();

  return (
    <Section alternate>
      <BackLink href="/" label="Return to Home" />

      {/* Header */}
      <div className="mb-14 max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-[#D9A321] mb-2 block">
          Articles & Technical Guides
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#071B33] dark:text-white tracking-tight mb-4">
          Learning & <span className="text-[#D9A321]">Knowledge Hub</span>
        </h1>
        <p className="text-lg text-[#5A6472] dark:text-slate-300 leading-relaxed">
          Distilling complex concepts into practical, beginner-friendly breakdowns. Covering networking protocols, full-stack architectural tips, and lessons learned in the lab.
        </p>
        <div className="mt-4 w-16 h-1 bg-[#D9A321] rounded-full" />
      </div>

      {/* Articles Grid */}
      {articles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {articles.map((article, idx) => (
            <ArticleCard key={article.slug} article={article} index={idx} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white dark:bg-[#0D2544] rounded-2xl border border-dashed border-slate-300 dark:border-[#1E3A5F]">
          <BookOpen className="mx-auto text-[#D9A321] mb-3" size={32} />
          <h3 className="text-lg font-bold text-[#071B33] dark:text-white mb-1">
            Articles in Progress
          </h3>
          <p className="text-sm text-[#5A6472] dark:text-slate-400">
            Technical guides are currently being prepared and reviewed. Check back soon!
          </p>
        </div>
      )}

      {/* Editorial Philosophy Banner */}
      <div className="rounded-2xl bg-white dark:bg-[#0D2544] border border-slate-200 dark:border-[#1E3A5F] p-8 md:p-10 shadow-sm flex items-start gap-4">
        <Sparkles size={24} className="text-[#D9A321] shrink-0 mt-1" />
        <div>
          <h3 className="text-lg font-bold text-[#071B33] dark:text-white mb-1">
            Why I Write Technical Guides
          </h3>
          <p className="text-xs sm:text-sm text-[#5A6472] dark:text-slate-300 leading-relaxed">
            Explaining a technical concept clearly is the ultimate test of understanding. Documenting my journey through Cisco CCNA, Django backend architecture, and relational database design solidifies my knowledge and contributes back to fellow IT students.
          </p>
        </div>
      </div>
    </Section>
  );
}
