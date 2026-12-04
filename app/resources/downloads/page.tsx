import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import Link from "next/link";
import {
  Users,
  GraduationCap,
  ShieldCheck,
  MessageCircle,
  Heart,
  FileText,
  Leaf,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import DownloadPlaceholder from "../../../components/DownloadPlaceholder";
import { downloadCategories } from "../../../lib/resource-content";

export default function AllDownloads() {
  const categoryIcons = [
    Users,
    GraduationCap,
    ShieldCheck,
    MessageCircle,
    Heart,
  ];
  const downloadsByCategory = downloadCategories.map((category, index) => ({
    ...category,
    icon: categoryIcons[index],
  }));

  const totalDownloads = downloadsByCategory.reduce(
    (sum, { downloads }) => sum + downloads.length,
    0
  );

  return (
    <div className="bg-[#FAF9F6] min-h-screen font-sans text-stone-800">
      <Header />

      {/* Page Header */}
      <section className="bg-[#FAF9F6] py-12 lg:py-16">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Resources
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <h2 className="text-xs font-bold tracking-widest text-stone-600 uppercase mb-4">
                Resources
              </h2>
              <h1 className="text-3xl lg:text-5xl font-bold text-primary mb-4 leading-tight font-serif text-balance">
                All downloads.
              </h1>
              <p className="text-stone-700 leading-relaxed text-sm lg:text-base max-w-xl">
                Browse practical resource guides by topic. The downloadable
                files are clearly marked temporary placeholders until the
                finished PDFs are ready.
              </p>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              <Leaf className="w-5 h-5 text-primary flex-shrink-0" />
              <p className="text-stone-700 text-sm font-medium">
                {totalDownloads} resources available
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Downloads by Category */}
      <section className="bg-white py-16 lg:py-24 border-t border-stone-100">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <div className="space-y-16">
            {downloadsByCategory.map(
            ({ id, category, icon: Icon, downloads }) => (
              <div key={id} id={id}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-[#F1F2EC] rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="text-xs sm:text-sm font-bold tracking-widest text-stone-800 uppercase">
                      {category}
                    </h2>
                    <div className="flex-grow h-px bg-stone-200"></div>
                    <span className="text-xs text-stone-500 whitespace-nowrap">
                      {downloads.length} files
                    </span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {downloads.map(({ title, description }, idx) => (
                      <div
                        key={idx}
                        className="bg-[#F4F5F0] rounded-xl border border-stone-100 p-5 flex items-center gap-4 hover:shadow-md transition-shadow"
                      >
                        <div className="w-12 h-12 bg-white rounded-lg flex flex-col items-center justify-center flex-shrink-0">
                          <FileText className="w-4 h-4 text-primary" />
                          <span className="text-[9px] font-bold text-primary tracking-wide mt-0.5">
                            PDF
                          </span>
                        </div>

                        <div className="min-w-0 flex-grow">
                          <h3 className="font-serif font-bold text-primary text-base leading-snug">
                            {title}
                          </h3>
                          <p className="text-xs text-stone-500 mt-1">
                            Temporary placeholder PDF
                          </p>
                        </div>

                        <DownloadPlaceholder
                          title={title}
                          description={description}
                          fileName={`${title
                            .toLowerCase()
                            .replace(/[^a-z0-9]+/g, "-")
                            .replace(/^-|-$/g, "")}-placeholder.pdf`}
                          label="Download"
                          className="bg-white border border-stone-300 text-stone-800 hover:border-primary hover:text-primary px-5 py-2 rounded-md text-sm font-semibold transition-colors whitespace-nowrap flex-shrink-0"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#FAF9F6] py-12 lg:py-20">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <div className="rounded-2xl bg-[#F4F5F0] px-6 py-12 sm:p-16 flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mb-6">
              <Leaf className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-stone-800 mb-4 leading-tight text-balance">
              Need more support?
            </h2>
            <p className="text-stone-700 leading-relaxed text-sm sm:text-base mb-8 max-w-2xl">
              Explore our workshops and training programs for deeper learning
              and community support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/public-workshops"
                className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3.5 rounded-md text-sm font-semibold transition-colors"
              >
                View Workshops
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                href="/institutional-training"
                className="inline-flex items-center justify-center bg-white border-2 border-stone-200 text-stone-800 hover:border-primary hover:text-primary px-6 py-3.5 rounded-md text-sm font-semibold transition-colors"
              >
                Learn About Training
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
