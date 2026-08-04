import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import Link from "next/link";
import { Download } from "lucide-react";

export default function AllDownloads() {
  const downloadsByCategory = [
    {
      category: "For Parents",
      downloads: [
        {
          title: "Conversation Starters with Teens",
          size: "12 MB",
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
      downloads: [
        { title: "Understanding Teen Anxiety", size: "1.3 MB", type: "PDF" },
        {
          title: "Depression in Adolescents: A Guide",
          size: "1.9 MB",
          type: "PDF",
        },
        {
          title: "Recognizing Signs of Stress in Teenagers",
          size: "1.8 MB",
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
      downloads: [
        {
          title: "Conversation Starters with Teens",
          size: "12 MB",
          type: "PDF",
        },
        { title: "Active Listening Skills", size: "0.95 MB", type: "PDF" },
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
      ],
    },
    {
      category: "Emotions & Behavior",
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

  return (
    <>
      <Header />

      {/* Hero */}
      <section className="bg-white py-8 sm:py-12 lg:py-16 border-b border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 flex-col sm:flex-row">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-2">
                All Downloads
              </h1>
              <p className="text-foreground/80">
                Complete library of resources organized by topic
              </p>
            </div>
            <Link
              href="/resources"
              className="inline-flex items-center justify-center border-2 border-primary text-primary hover:bg-primary/5 px-6 py-3 rounded-lg font-semibold transition-colors whitespace-nowrap"
            >
              Back to Resources
            </Link>
          </div>
        </div>
      </section>

      {/* Downloads by Category */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {downloadsByCategory.map(({ category, downloads }, catIdx) => (
              <div key={catIdx}>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8">
                  {category}
                </h2>

                <div className="space-y-4">
                  {downloads.map((item, idx) => (
                    <div
                      key={idx}
                      className="bg-muted/30 rounded-lg p-6 flex items-center justify-between hover:shadow-md transition-shadow gap-4"
                    >
                      <div className="flex items-center gap-4 min-w-0 flex-1">
                        <Download className="w-6 h-6 text-primary flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-foreground truncate">
                            {item.title}
                          </h3>
                          <p className="text-sm text-foreground/60">
                            {item.type} • {item.size}
                          </p>
                        </div>
                      </div>
                      <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg font-semibold transition-colors whitespace-nowrap flex-shrink-0">
                        Download
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-t border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary text-primary-foreground rounded-2xl p-8 sm:p-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Need more support?
            </h2>
            <p className="text-lg mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
              Explore our workshops and training programs for deeper learning
              and community support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/public-workshops"
                className="inline-flex items-center justify-center bg-primary-foreground hover:bg-primary-foreground/90 text-primary px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                View Workshops
              </Link>
              <Link
                href="/institutional-training"
                className="inline-flex items-center justify-center border-2 border-primary-foreground hover:bg-primary-foreground/10 text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Learn About Training
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
