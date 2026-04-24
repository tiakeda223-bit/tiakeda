"use client";

import { useState } from "react";
import Link from "next/link";
import type { Article } from "@/lib/data";
import CategoryBadge from "./CategoryBadge";
import FadeIn from "./FadeIn";

const FILTERS = ["Tous", "Entrepreneur", "Success Story"] as const;
type Filter = (typeof FILTERS)[number];

interface EntrepreneurGridProps {
  entrepreneurs: Article[];
}

export default function EntrepreneurGrid({ entrepreneurs }: EntrepreneurGridProps) {
  const [active, setActive] = useState<Filter>("Tous");

  const filtered =
    active === "Tous"
      ? entrepreneurs
      : entrepreneurs.filter((e) => e.category === active);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex gap-2 mb-10 flex-wrap">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`text-[10px] font-black uppercase tracking-widest px-5 py-2.5 border transition-all duration-200 ${
              f === active
                ? "bg-[#b40000] text-white border-[#b40000]"
                : "bg-white text-[#222222] border-gray-200 hover:border-[#222222]"
            }`}
          >
            {f}
            <span className={`ml-2 text-[9px] ${f === active ? "text-white/70" : "text-gray-400"}`}>
              {f === "Tous"
                ? entrepreneurs.length
                : entrepreneurs.filter((e) => e.category === f).length}
            </span>
          </button>
        ))}
      </div>

      {/* Featured */}
      {featured && (
        <FadeIn>
          <Link
            href={`/articles/${featured.slug}`}
            className="group block mb-10 border border-gray-100 hover:border-[#b40000] transition-colors overflow-hidden card-lift"
          >
            <div className="grid grid-cols-1 md:grid-cols-5">
              <div
                className="md:col-span-2 min-h-64 md:min-h-80 flex items-end p-6 transition-transform duration-500 group-hover:scale-[1.02] origin-center"
                style={{ backgroundColor: featured.bgColor }}
              >
                <CategoryBadge category={featured.category} />
              </div>
              <div className="md:col-span-3 p-8 flex flex-col justify-center bg-white">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b40000] mb-3">
                  À la une
                </span>
                <h2 className="font-black text-[#222222] text-2xl md:text-3xl leading-tight mb-4 group-hover:text-[#b40000] transition-colors">
                  {featured.title}
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6 line-clamp-3">{featured.excerpt}</p>
                <div className="flex items-center gap-3 mb-6 flex-wrap">
                  <span className="text-sm font-bold text-gray-400">{featured.author}</span>
                  <span className="text-gray-200">·</span>
                  <span className="text-sm text-gray-400">{featured.date}</span>
                  <span className="text-gray-200">·</span>
                  <span className="text-sm text-gray-400">{featured.readTime} de lecture</span>
                </div>
                <span className="inline-block bg-[#222222] text-white text-xs font-black uppercase px-6 py-3 group-hover:bg-[#b40000] transition-colors tracking-widest w-fit">
                  Lire l&apos;article →
                </span>
              </div>
            </div>
          </Link>
        </FadeIn>
      )}

      {/* Grid */}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-0 border border-gray-100">
          {rest.map((e, i) => (
            <FadeIn key={e.id} delay={i * 60}>
              <Link
                href={`/articles/${e.slug}`}
                className="group block border-b border-r border-gray-100 overflow-hidden hover:border-[#b40000] transition-colors h-full"
              >
                <div
                  className="w-full aspect-[4/3] flex items-end p-4 transition-transform duration-300 group-hover:scale-[1.03] origin-center"
                  style={{ backgroundColor: e.bgColor }}
                >
                  <CategoryBadge category={e.category} />
                </div>
                <div className="p-5 bg-white">
                  <h3 className="font-black text-[#222222] text-sm leading-snug line-clamp-2 group-hover:text-[#b40000] transition-colors">
                    {e.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-relaxed">
                    {e.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-4">
                    <p className="text-xs text-gray-400 font-bold">{e.date}</p>
                    <span className="text-xs font-black text-[#b40000] group-hover:translate-x-0.5 transition-transform inline-block">
                      {e.readTime} →
                    </span>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      )}

      {filtered.length === 0 && (
        <p className="text-center text-gray-400 py-20 font-bold text-sm">
          Aucun article dans cette catégorie.
        </p>
      )}
    </div>
  );
}
