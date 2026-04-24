"use client";

import Link from "next/link";

interface TickerItem {
  title: string;
  slug: string;
}

interface TickerProps {
  items: TickerItem[];
}

export default function Ticker({ items }: TickerProps) {
  const doubled = [...items, ...items];

  return (
    <div className="bg-[#b40000] overflow-hidden py-2.5 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-4">
        {/* Fixed label */}
        <div className="shrink-0 flex items-center gap-2 z-10">
          <span className="animate-pulse-dot w-1.5 h-1.5 rounded-full bg-white inline-block" />
          <span className="text-white text-[10px] font-black uppercase tracking-[0.25em] border border-white/30 px-2 py-0.5">
            En bref
          </span>
        </div>

        {/* Scrolling ticker */}
        <div className="overflow-hidden flex-1 relative">
          {/* Gradient fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#b40000] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#b40000] to-transparent z-10 pointer-events-none" />

          <div className="flex animate-marquee gap-0 whitespace-nowrap">
            {doubled.map((item, i) => (
              <Link
                key={i}
                href={`/articles/${item.slug}`}
                className="text-white/80 text-xs font-bold hover:text-white transition-colors px-6 border-r border-white/20 shrink-0"
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
