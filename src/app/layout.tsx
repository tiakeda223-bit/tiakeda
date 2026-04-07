import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "tiakeda. | Media de l'Entrepreneuriat Malien",
  description:
    "Tiakeda est le média de référence sur l'entrepreneuriat malien. Actualités, opportunités, événements, portraits d'entrepreneurs.",
  keywords: ["entrepreneuriat", "Mali", "startup", "business", "Bamako", "opportunités"],
  openGraph: {
    title: "tiakeda. | Media de l'Entrepreneuriat Malien",
    description:
      "Tiakeda est le média de référence sur l'entrepreneuriat malien. Actualités, opportunités, événements, portraits d'entrepreneurs.",
    siteName: "tiakeda.",
    locale: "fr_ML",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
