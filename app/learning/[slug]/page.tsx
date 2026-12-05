import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Tag, Share2 } from "lucide-react";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { getAllArticles, getArticleBySlug } from "@/lib/content";
import { formatDate } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt || "Technical article by Josephat Opiyo Ochieng.",
  };
}

// 1. Main Page Component (Wrapped in Suspense to fix the warning)
export default function ArticleDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#F4F6F8]">
        <div className="animate-pulse text-[#5A6472] font-medium">Loading article...</div>
      </div>
    }>
      <ArticleContent params={params} />
    </Suspense>
  );
}

// 2. Child Component with the actual article logic
async function ArticleContent({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  // Parse sections by H2 (##) or H1 (#)
  const sections = article.content
    .split(/\n(?=##? )/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <Section alternate>
      {/* Back Link */}
      <Link
        href="/learning"
        className="inline-flex items-center text-sm font-semibold text-[#5A6472] hover:text-[#D9A321] transition-colors mb-8 group"
      >
        <ArrowLeft size={16} className="mr-2 transition-transform group-hover:-translate-x-1" />
        Back to Learning Hub
      </Link>

      <div className="max-w-4xl mx-auto">
        {/* Article Header Card */}
        <div className="rounded-3xl bg-white border border-slate-200 p-8 md:p-12 mb-10 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#D9A321]/15 text-[#071B33] border border-[#D9A321]/30 uppercase tracking-wider">
              {article.category}
            </span>
            <div className="flex items-center gap-4 text-xs text-[#5A6472]">
              <span className="flex items-center gap-1.5">
                <Calendar size={13} /> {formatDate(article.date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={13} /> {article.readTime}
              </span>
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-[#071B33] tracking-tight mb-6 leading-tight">
            {article.title}
          </h1>

          {article.excerpt && (
            <p className="text-lg text-[#5A6472] leading-relaxed mb-6">
              {article.excerpt}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 pt-6 border-t border-slate-100">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-md bg-[#F4F6F8] text-[#071B33] border border-slate-200"
              >
                <Tag size={11} className="text-[#D9A321]" /> {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Article Body */}
        <div className="space-y-8">
          {sections.map((section, idx) => {
            const lines = section.split("\n");
            const firstLine = lines[0];
            const isH1 = firstLine.startsWith("# ");
            const isH2 = firstLine.startsWith("## ");
            const title = firstLine.replace(/^##?\s+/, "");
            const body = lines.slice(1).join("\n").trim();

            if (isH1 && idx === 0) {
              // Skip duplicate H1 if identical to header
              return null;
            }

            return (
              <Card key={idx} className="p-8 md:p-10">
                {(isH1 || isH2) && (
                  <h2 className="text-2xl font-bold text-[#071B33] mb-4 pb-3 border-b border-slate-100 flex items-center gap-2">
                    <span className="w-2 h-6 bg-[#D9A321] rounded-full inline-block" />
                    {title}
                  </h2>
                )}
                {/* Removed dark:prose-invert so text is dark on white background */}
                <div className="prose max-w-none text-[#5A6472] text-sm md:text-base leading-relaxed whitespace-pre-line">
                  {body || (!isH1 && !isH2 ? section : "")}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Article Footer & Next Steps */}
        <div className="mt-12 p-8 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div>
            <h4 className="font-bold text-[#071B33] mb-1">
              Found this writeup insightful?
            </h4>
            <p className="text-xs text-[#5A6472]">
              Share it or explore other guides in the knowledge hub.
            </p>
          </div>
          <Button href="/learning" variant="primary" size="md">
            Browse More Articles
          </Button>
        </div>

      </div>
    </Section>
  );
}