import Link from "next/link";
import type { Article } from "@/lib/data";
import CategoryBadge from "./CategoryBadge";

interface HeroSectionProps {
  article: Article;
}

export default function HeroSection({ article }: HeroSectionProps) {
  return (
    <Link href={`/articles/${article.slug}`} className="group block relative">
      {/* Background */}
      <div
        className="w-full"
        style={{ backgroundColor: article.bgColor, minHeight: "520px" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 flex flex-col justify-end min-h-[520px]">
          <CategoryBadge category={article.category} className="mb-4 w-fit" />
          <h1 className="text-white font-black text-3xl sm:text-4xl md:text-5xl leading-tight max-w-3xl group-hover:text-white/90 transition-colors">
            {article.title}
          </h1>
          <p className="text-white/70 mt-4 text-base md:text-lg max-w-2xl leading-relaxed">
            {article.excerpt}
          </p>
          <div className="flex items-center gap-3 mt-5">
            <span className="text-white/50 text-sm font-bold">{article.author}</span>
            <span className="text-white/30">·</span>
            <span className="text-white/50 text-sm">{article.date}</span>
            <span className="text-white/30">·</span>
            <span className="text-white/50 text-sm">{article.readTime} de lecture</span>
          </div>
          <div className="mt-6">
            <span className="inline-block border-2 border-white text-white text-sm font-black uppercase px-5 py-2.5 tracking-wide group-hover:bg-white group-hover:text-[#222222] transition-colors">
              Lire l&apos;article
            </span>
          </div>
        </div>
      </div>

      {/* Red accent line at bottom */}
      <div className="h-1 bg-[#b40000]" />
    </Link>
  );
}
