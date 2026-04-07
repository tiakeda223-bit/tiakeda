import Link from "next/link";

interface SectionHeaderProps {
  title: string;
  href?: string;
  viewAllLabel?: string;
}

export default function SectionHeader({ title, href, viewAllLabel = "Voir tout" }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <div className="w-1 h-6 bg-[#b40000]" />
        <h2 className="text-xl font-black uppercase tracking-wide text-[#222222]">{title}</h2>
      </div>
      {href && (
        <Link
          href={href}
          className="text-xs font-black uppercase tracking-widest text-[#b40000] hover:underline"
        >
          {viewAllLabel} →
        </Link>
      )}
    </div>
  );
}
