import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/lib/data";
import CategoryBadge from "./CategoryBadge";

interface HeroSectionProps {
  article: Article;
  label?: string;
}

export default function HeroSection({ article, label }: HeroSectionProps) {
  return (
    <Link href={`/articles/${article.slug}`} className="group block relative overflow-hidden">
      <div className="relative w-full" style={{ minHeight: "620px" }}>

        {/* Background image (si disponible) */}
        {article.image ? (
          <Image
            src={article.image}
            alt={article.title}
            fill
            priority
            className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
            sizes="100vw"
          />
        ) : (
          <div className="absolute inset-0" style={{ backgroundColor: article.bgColor }} />
        )}

        {/* Dégradé : fort à gauche/bas, transparent à droite/haut */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

        {/* Accent couleur léger */}
        {article.bgColor && (
          <div
            className="absolute inset-0 opacity-30 mix-blend-color"
            style={{ backgroundColor: article.bgColor }}
          />
        )}

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-32 flex flex-col justify-end min-h-[620px]">
          {label && (
            <p className="animate-fadeInUp text-white/50 text-[10px] font-black uppercase tracking-[0.35em] mb-3">
              — {label}
            </p>
          )}
          <div className="animate-fadeInUp delay-100">
            <CategoryBadge category={article.category} className="mb-4 w-fit" />
          </div>
          <h1 className="animate-fadeInUp delay-200 text-white font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight max-w-3xl group-hover:text-white/90 transition-colors">
            {article.title}
          </h1>
          <p className="animate-fadeInUp delay-300 text-white/60 mt-5 text-base md:text-lg max-w-2xl leading-relaxed">
            {article.excerpt}
          </p>
          <div className="animate-fadeInUp delay-400 flex items-center gap-3 mt-5 flex-wrap">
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
          <div className="animate-fadeInUp delay-500 mt-7">
            <span className="inline-block border-2 border-white/30 text-white text-sm font-black uppercase px-6 py-3 tracking-wide group-hover:border-white group-hover:bg-white group-hover:text-[#222222] transition-all duration-300">
              Lire le portrait →
            </span>
          </div>
        </div>
      </div>

      <div className="h-1 bg-[#b40000]" />
    </Link>
  );
}
