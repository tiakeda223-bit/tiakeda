import type { Category } from "@/lib/data";

const categoryColors: Record<Category, string> = {
  Actualité: "bg-[#b40000] text-white",
  Opportunités: "bg-[#222222] text-white",
  Événements: "bg-[#222222] text-white",
  Entrepreneur: "bg-[#b40000] text-white",
  Agenda: "bg-[#222222] text-white",
  Tech: "bg-[#1a2d4a] text-white",
  Finance: "bg-[#2d4a1a] text-white",
  Agriculture: "bg-[#3a2a00] text-white",
  "Success Story": "bg-[#b40000] text-white",
};

interface CategoryBadgeProps {
  category: Category;
  className?: string;
}

export default function CategoryBadge({ category, className = "" }: CategoryBadgeProps) {
  return (
    <span
      className={`inline-block text-xs font-black uppercase tracking-widest px-2 py-0.5 ${categoryColors[category]} ${className}`}
    >
      {category}
    </span>
  );
}
