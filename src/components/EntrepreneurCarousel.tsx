"use client";

import { useState } from "react";
import Link from "next/link";
import type { Article } from "@/lib/data";
import CategoryBadge from "./CategoryBadge";

interface EntrepreneurCarouselProps {
  entrepreneurs: Article[];
}

const PER_PAGE = 4;

export default function EntrepreneurCarousel({ entrepreneurs }: EntrepreneurCarouselProps) {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(entrepreneurs.length / PER_PAGE);
  const visible = entrepreneurs.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-gray-100">
        {visible.map((e, i) => (
          <Link
            key={e.id}
            href={`/articles/${e.slug}`}
            className={`group block relative overflow-hidden ${i < visible.length - 1 ? "border-r border-gray-100" : ""}`}
          >
            {/* Color background */}
            <div
              className="w-full aspect-[3/4] flex flex-col justify-between p-5 transition-transform duration-300 group-hover:scale-[1.02]"
              style={{ backgroundColor: e.bgColor }}
            >
              <CategoryBadge category={e.category} />
              <div>
                <h3 className="text-white font-black text-base leading-snug line-clamp-3 group-hover:text-white/90 transition-colors">
                  {e.title}
                </h3>
                <p className="text-white/50 text-xs mt-2 font-bold uppercase tracking-wide">
                  {e.readTime} de lecture
                </p>
              </div>
            </div>
            {/* Card footer */}
            <div className="p-4 bg-white border-t border-gray-100">
              <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{e.excerpt}</p>
              <div className="flex items-center justify-between mt-3">
                <p className="text-xs text-gray-400 font-bold">{e.author}</p>
                <span className="text-xs font-black text-[#b40000] group-hover:translate-x-0.5 transition-transform inline-block">
                  Lire →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-8">
          {/* Dots */}
          <div className="flex gap-2 items-center">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`transition-all duration-200 ${
                  i === page
                    ? "w-6 h-2 bg-[#b40000]"
                    : "w-2 h-2 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Page ${i + 1}`}
              />
            ))}
          </div>

          {/* Arrows */}
          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => p - 1)}
              disabled={page === 0}
              className="w-10 h-10 border border-gray-200 flex items-center justify-center text-[#222222] font-black hover:bg-[#222222] hover:text-white hover:border-[#222222] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              aria-label="Précédent"
            >
              ←
            </button>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={page === totalPages - 1}
              className="w-10 h-10 border border-gray-200 flex items-center justify-center text-[#222222] font-black hover:bg-[#b40000] hover:text-white hover:border-[#b40000] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              aria-label="Suivant"
            >
              →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
