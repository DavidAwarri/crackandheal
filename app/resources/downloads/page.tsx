import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import Link from "next/link";
import {
  Users,
  GraduationCap,
  ShieldCheck,
  MessageCircle,
  Brain,
  FileText,
  Leaf,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

export default function AllDownloads() {
  const downloadsByCategory = [
    {
      category: "For Parents",
      icon: Users,
      downloads: [
        {
          title: "Conversation Starters with Teens",
          size: "1.2 MB",
          type: "PDF",
        },
        {
          title: "Parenting Through Teen Challenges",
          size: "2.3 MB",
          type: "PDF",
        },
        {
          title: "Building Confidence in Your Teen",
          size: "1.6 MB",
          type: "PDF",
        },
        {
          title: "Creating a Safe Home Environment",
          size: "0.9 MB",
          type: "PDF",
        },
      ],
    },
    {
      category: "For Educators",
      icon: GraduationCap,
      downloads: [
        {
          title: "Classroom Strategies for Emotional Wellbeing",
          size: "2.1 MB",
          type: "PDF",
        },
        {
          title: "Supporting Student Mental Health",
          size: "1.8 MB",
          type: "PDF",
        },
        {
          title: "Trauma-Informed Teaching Guide",
          size: "2.7 MB",
          type: "PDF",
        },
        {
          title: "Creating Inclusive Classroom Spaces",
          size: "1.4 MB",
          type: "PDF",
        },
      ],
    },
    {
      category: "Mental Health Basics",
      icon: ShieldCheck,
      downloads: [
        { title: "Understanding Teen Anxiety", size: "1.3 MB", type: "PDF" },
        {
          title: "Depression in Adolescents: A Guide",
          size: "1.9 MB",
          type: "PDF",
        },
        {
          title: "Recognizing Signs of Stress in Teenagers",
          size: "1.5 MB",
          type: "PDF",
        },
        {
          title: "Mental Health Resources and Support",
          size: "2.2 MB",
          type: "PDF",
        },
      ],
    },
    {
      category: "Communication",
      icon: MessageCircle,
      downloads: [
        { title: "Guide to Active Listening", size: "0.9 MB", type: "PDF" },
        {
          title: "Difficult Conversations with Teens",
          size: "1.7 MB",
          type: "PDF",
        },
        {
          title: "Non-Verbal Communication Guide",
          size: "1.2 MB",
          type: "PDF",
        },
        {
          title: "Creating Emotionally Safe Spaces",
          size: "1.1 MB",
          type: "PDF",
        },
      ],
    },
    {
      category: "Emotions & Behavior",
      icon: Brain,
      downloads: [
        { title: "Understanding Teen Emotions", size: "1.5 MB", type: "PDF" },
        {
          title: "Managing Anger and Frustration",
          size: "1.1 MB",
          type: "PDF",
        },
        {
          title: "Self-Care Checklist for Busy Adults",
          size: "0.8 MB",
          type: "DOCX",
        },
        { title: "Emotional Resilience Toolkit", size: "2.4 MB", type: "PDF" },
      ],
    },
    {
      category: "Community & Culture",
      icon: Users,
      downloads: [
        {
          title: "Creating Inclusive Communities",
          size: "2.6 MB",
          type: "PDF",
        },
        { title: "Building Compassionate Spaces", size: "1.9 MB", type: "PDF" },
        {
          title: "Cultural Sensitivity in Schools",
          size: "2.1 MB",
          type: "PDF",
        },
        { title: "Community Engagement Guide", size: "1.8 MB", type: "PDF" },
      ],
    },
  ];

  const totalDownloads = downloadsByCategory.reduce(
    (sum, { downloads }) => sum + downloads.length,
    0
  );

  return (
    <div className="bg-[#FAF9F6] min-h-screen font-sans text-stone-800">
      <Header />

      {/* Page Header */}
      <section className="bg-[#FAF9F6] py-12 lg:py-16">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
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
                Our complete library of guides, checklists, and tools—organized
                by topic and free to use.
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
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {downloadsByCategory.map(
              ({ category, icon: Icon, downloads }, catIdx) => (
                <div key={catIdx}>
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
                    {downloads.map(({ title, type, size }, idx) => (
                      <div
                        key={idx}
                        className="bg-[#F4F5F0] rounded-xl border border-stone-100 p-5 flex items-center gap-4 hover:shadow-md transition-shadow"
                      >
                        <div className="w-12 h-12 bg-white rounded-lg flex flex-col items-center justify-center flex-shrink-0">
                          <FileText className="w-4 h-4 text-primary" />
                          <span className="text-[9px] font-bold text-primary tracking-wide mt-0.5">
                            {type === "DOCX" ? "DOC" : type}
                          </span>
                        </div>

                        <div className="min-w-0 flex-grow">
                          <h3 className="font-serif font-bold text-primary text-base leading-snug">
                            {title}
                          </h3>
                          <p className="text-xs text-stone-500 mt-1">
                            {type} • {size}
                          </p>
                        </div>

                        <button
                          type="button"
                          className="bg-white border border-stone-300 text-stone-800 hover:border-primary hover:text-primary px-5 py-2 rounded-md text-sm font-semibold transition-colors whitespace-nowrap flex-shrink-0"
                        >
                          Download
                        </button>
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
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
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
