import Link from "next/link";
import type { Article } from "@/lib/data";
import CategoryBadge from "./CategoryBadge";

interface HeroSectionProps {
  article: Article;
  label?: string;
}

export default function HeroSection({ article, label }: HeroSectionProps) {
  return (
    <Link href={`/articles/${article.slug}`} className="group block relative">
      <div
        className="w-full"
        style={{ backgroundColor: article.bgColor, minHeight: "580px" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-28 flex flex-col justify-end min-h-[580px]">
          {label && (
            <p className="text-white/50 text-xs font-black uppercase tracking-[0.3em] mb-3">
              {label}
            </p>
          )}
          <CategoryBadge category={article.category} className="mb-4 w-fit" />
          <h1 className="text-white font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight max-w-4xl group-hover:text-white/90 transition-colors">
            {article.title}
          </h1>
          <p className="text-white/60 mt-5 text-base md:text-lg max-w-2xl leading-relaxed">
            {article.excerpt}
          </p>
          <div className="flex items-center gap-3 mt-5">
            <div className="w-6 h-6 bg-[#b40000] flex items-center justify-center shrink-0">
              <span className="text-white font-black text-[10px]">
                {article.author.charAt(0)}
              </span>
            </div>
            <span className="text-white/50 text-sm font-bold">{article.author}</span>
            <span className="text-white/20">·</span>
            <span className="text-white/40 text-sm">{article.date}</span>
            <span className="text-white/20">·</span>
            <span className="text-white/40 text-sm">{article.readTime} de lecture</span>
          </div>
          <div className="mt-7">
            <span className="inline-block border-2 border-white/40 text-white text-sm font-black uppercase px-6 py-3 tracking-wide group-hover:border-white group-hover:bg-white group-hover:text-[#222222] transition-all">
              Lire le portrait →
            </span>
          </div>
        </div>
      </div>
      <div className="h-1 bg-[#b40000]" />
    </Link>
  );
}
