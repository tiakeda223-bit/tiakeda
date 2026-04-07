import Link from "next/link";
import type { Article } from "@/lib/data";
import CategoryBadge from "./CategoryBadge";

interface ArticleCardProps {
  article: Article;
  variant?: "default" | "horizontal" | "compact";
}

export default function ArticleCard({ article, variant = "default" }: ArticleCardProps) {
  if (variant === "horizontal") {
    return (
      <Link href={`/articles/${article.slug}`} className="group flex gap-4 py-4 border-b border-gray-100 hover:border-gray-300 transition-colors">
        {/* Color thumbnail */}
        <div
          className="w-24 h-20 flex-shrink-0"
          style={{ backgroundColor: article.bgColor }}
        />
        <div className="flex-1 min-w-0">
          <CategoryBadge category={article.category} className="mb-2" />
          <h3 className="font-black text-[#222222] text-sm leading-snug line-clamp-2 group-hover:text-[#b40000] transition-colors">
            {article.title}
          </h3>
          <p className="text-xs text-gray-400 mt-1">{article.date} · {article.readTime} de lecture</p>
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link href={`/articles/${article.slug}`} className="group block py-3 border-b border-gray-100 last:border-0">
        <CategoryBadge category={article.category} className="mb-1" />
        <h3 className="font-bold text-[#222222] text-sm leading-snug line-clamp-2 group-hover:text-[#b40000] transition-colors mt-1">
          {article.title}
        </h3>
        <p className="text-xs text-gray-400 mt-1">{article.date}</p>
      </Link>
    );
  }

  return (
    <Link href={`/articles/${article.slug}`} className="group block">
      {/* Image placeholder with brand color */}
      <div
        className="w-full aspect-[16/9] mb-3 relative overflow-hidden"
        style={{ backgroundColor: article.bgColor }}
      >
        <div className="absolute inset-0 flex items-end p-3">
          <CategoryBadge category={article.category} />
        </div>
      </div>
      <h3 className="font-black text-[#222222] text-base leading-snug line-clamp-2 group-hover:text-[#b40000] transition-colors">
        {article.title}
      </h3>
      <p className="text-gray-500 text-sm mt-1.5 line-clamp-2 leading-relaxed">
        {article.excerpt}
      </p>
      <div className="flex items-center gap-2 mt-2">
        <span className="text-xs font-bold text-gray-400">{article.author}</span>
        <span className="text-gray-300">·</span>
        <span className="text-xs text-gray-400">{article.date}</span>
        <span className="text-gray-300">·</span>
        <span className="text-xs text-gray-400">{article.readTime}</span>
      </div>
    </Link>
  );
}
