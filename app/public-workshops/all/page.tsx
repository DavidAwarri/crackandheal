import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import Link from "next/link";
import { Leaf, CalendarDays, ArrowLeft, ArrowRight } from "lucide-react";

export default function AllWorkshops() {
  return (
    <div className="bg-[#FAF9F6] min-h-screen font-sans text-stone-800">
      <Header />

      {/* Page Header */}
      <section className="bg-[#FAF9F6] py-12 lg:py-16">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <Link
            href="/public-workshops"
            className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Workshops
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <h2 className="text-xs font-bold tracking-widest text-stone-600 uppercase mb-4">
                Public Workshops
              </h2>
              <h1 className="text-3xl lg:text-5xl font-bold text-primary mb-4 leading-tight font-serif text-balance">
                Upcoming workshops.
              </h1>
              <p className="text-stone-700 leading-relaxed text-sm lg:text-base max-w-xl">
                Our next public workshop schedule will be posted here when the
                2027 calendar is finalised.
              </p>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              <Leaf className="w-5 h-5 text-primary flex-shrink-0" />
              <p className="text-stone-700 text-sm font-medium">
                2027 calendar coming soon
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* All Workshops */}
      <section className="bg-white py-16 lg:py-24 border-t border-stone-100">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <div className="space-y-5">
            <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-5 sm:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-center">
                <div className="sm:col-span-2">
                  <div className="bg-[#F4F5F0] rounded-xl py-6 px-3 text-center">
                    <CalendarDays className="mx-auto mb-2 h-7 w-7 text-primary" />
                    <p className="text-xs font-bold tracking-widest text-primary uppercase">
                      2027
                    </p>
                  </div>
                </div>
                <div className="sm:col-span-8 sm:px-4">
                  <h3 className="font-serif font-bold text-primary text-lg lg:text-xl mb-2 leading-snug">
                    Workshop calendar in development
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed max-w-3xl">
                    Final workshop dates and registration details will be
                    shared here once the 2027 calendar is ready.
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2.5 rounded-md text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    Ask About Workshops
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#FAF9F6] py-12 lg:py-20">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <div className="rounded-2xl bg-[#F4F5F0] px-6 py-12 sm:p-16 flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mb-6">
              <CalendarDays className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-stone-800 mb-4 leading-tight text-balance">
              The 2027 workshop calendar is being planned.
            </h2>
            <p className="text-stone-700 leading-relaxed text-sm sm:text-base mb-8 max-w-2xl">
              Check back for the finalized schedule, session details, and
              registration information.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3.5 rounded-md text-sm font-semibold transition-colors"
              >
                Ask About Workshops
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                href="/public-workshops"
                className="inline-flex items-center justify-center bg-white border-2 border-stone-200 text-stone-800 hover:border-primary hover:text-primary px-6 py-3.5 rounded-md text-sm font-semibold transition-colors"
              >
                Back to Workshops
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
