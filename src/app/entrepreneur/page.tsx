import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import EntrepreneurGrid from "@/components/EntrepreneurGrid";
import { entrepreneurs } from "@/lib/data";

export const metadata = {
  title: "Entrepreneur | tiakeda.",
  description: "Portraits et success stories des entrepreneurs maliens qui font bouger les lignes.",
};

export default function EntrepreneurPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Page header */}
        <div className="bg-[#222222] py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-1 h-10 bg-[#b40000]" />
              <h1 className="text-4xl font-black text-white uppercase tracking-wide">
                Entrepreneur
              </h1>
            </div>
            <p className="text-white/50 ml-5 text-sm leading-relaxed max-w-xl">
              Portraits, success stories et parcours d&apos;exception — ceux et celles qui bâtissent
              l&apos;économie malienne de demain.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <EntrepreneurGrid entrepreneurs={entrepreneurs} />
        </div>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
