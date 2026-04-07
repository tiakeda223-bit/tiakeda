import Link from "next/link";

interface LogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
}

export default function Logo({ variant = "dark", size = "md" }: LogoProps) {
  const sizeClasses = {
    sm: "text-2xl",
    md: "text-3xl",
    lg: "text-5xl",
  };

  const textColor = variant === "light" ? "text-white" : "text-[#222222]";

  return (
    <Link href="/" className="inline-flex items-baseline gap-0 group">
      <span
        className={`${sizeClasses[size]} ${textColor} font-black tracking-tight leading-none`}
        style={{ fontFamily: "'Barlow', sans-serif" }}
      >
        tiakeda
      </span>
      <span
        className={`${sizeClasses[size]} font-black leading-none`}
        style={{ color: "#b40000", fontFamily: "'Barlow', sans-serif" }}
      >
        .
      </span>
    </Link>
  );
}
