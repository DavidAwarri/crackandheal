import Header from "../../components/Header";
import Footer from "../../components/Footer";
import HeroSection from "../../components/HeroSection";
import Link from "next/link";
import {
  Users,
  BookOpen,
  Shield,
  MessageCircle,
  Brain,
  Users2,
  Download,
  Play,
  BookMarked,
} from "lucide-react";

export default function Resources() {
  const topics = [
    {
      icon: Users,
      label: "For Parents",
      desc: "Practical tips and strategies to support your teenager with confidence.",
    },
    {
      icon: BookOpen,
      label: "For Educators",
      desc: "Tools and insights to create supportive school environments.",
    },
    {
      icon: Shield,
      label: "Mental Health Basics",
      desc: "Understand key concepts that support teenage emotional wellbeing.",
    },
    {
      icon: MessageCircle,
      label: "Communication",
      desc: "Build stronger connections through open and respectful conversations.",
    },
    {
      icon: Brain,
      label: "Emotions & Behavior",
      desc: "Help teenagers navigate big emotions and everyday challenges.",
    },
    {
      icon: Users2,
      label: "Community & Culture",
      desc: "Create inclusive, compassionate, and connected communities.",
    },
  ];

  const downloads = [
    { title: "Conversation Starters with Teens", size: "12 MB", type: "PDF" },
    {
      title: "Recognizing Signs of Stress in Teenagers",
      size: "1.8 MB",
      type: "PDF",
    },
    { title: "Creating Emotionally Safe Spaces", size: "1.1 MB", type: "PDF" },
    {
      title: "Self-Care Checklist for Busy Adults",
      size: "0.8 MB",
      type: "DOCX",
    },
    { title: "Guide to Active Listening", size: "0.9 MB", type: "PDF" },
  ];

  const videos = [
    {
      title: "Understanding Teen Behavior",
      duration: "6:15",
      thumbnail: "/images/video-1.jpg",
    },
    {
      title: "Building Stronger Connections",
      duration: "8:23",
      thumbnail: "/images/video-2.jpg",
    },
    {
      title: "Supporting Teen Mental Health",
      duration: "7:02",
      thumbnail: "/images/video-3.jpg",
    },
    {
      title: "Creating Supportive School Environments",
      duration: "9:10",
      thumbnail: "/images/video-4.jpg",
    },
  ];

  return (
    <>
      <Header />

      {/* Hero Section */}
      <HeroSection
        label="RESOURCES"
        title="Knowledge. Tools."
        subtitle="Stronger together."
        description="Explore helpful articles, guides, and tools designed to support parents, educators, and communities in fostering the emotional wellbeing of teenagers."
        imageUrl="/images/resources-hero.png"
        imageAlt="Professional resource materials on a desk"
      />

      {/* Intro Banner */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-t border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3 md:gap-4">
            <Shield className="w-6 h-6 md:w-8 md:h-8 text-primary flex-shrink-0 mt-1" />
            <p className="text-foreground/80 text-base md:text-lg leading-relaxed">
              All resources are evidence-informed, practical, and created with
              real-world use in mind.
            </p>
          </div>
        </div>
      </section>

      {/* Browse by Topic */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-center">
            Browse by Topic
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.map(({ icon: Icon, label, desc }, idx) => (
              <Link
                key={idx}
                href={`#${label.toLowerCase().replace(/\s+/g, "-")}`}
                className="group bg-white border border-muted rounded-lg p-6 hover:border-primary hover:shadow-md transition-all"
              >
                <Icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-foreground mb-2 text-lg">
                  {label}
                </h3>
                <p className="text-sm text-foreground/70 mb-4 leading-relaxed">
                  {desc}
                </p>
                <span className="text-primary font-semibold text-sm group-hover:underline">
                  Explore Resources →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Downloads */}
      <section className="bg-muted/30 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-12 flex-col sm:flex-row">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Popular Downloads
            </h2>
            <Link
              href="/resources/downloads"
              className="inline-flex items-center justify-center border-2 border-primary text-primary hover:bg-primary/5 px-6 py-3 rounded-lg font-semibold transition-colors whitespace-nowrap"
            >
              View All Downloads →
            </Link>
          </div>

          <div className="space-y-4">
            {downloads.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg p-6 flex items-center justify-between hover:shadow-md transition-shadow gap-4"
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
      </section>

      {/* Featured Article */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-t border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-center">
            Featured Article
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <img
              src="/images/featured-article.png"
              alt="Featured article cover"
              className="w-full h-64 md:h-full object-cover rounded-2xl"
            />

            <div>
              <p className="text-sm font-semibold text-primary uppercase tracking-wide mb-2">
                Communication
              </p>
              <h3 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 leading-tight">
                How to Talk So Teens Will Listen (and Listen So Teens Will Talk)
              </h3>
              <p className="text-foreground/80 mb-6 leading-relaxed">
                Practical tips to improve communication, build trust, and
                strengthen your relationship with your teenager. Learn how
                active listening transforms conversations and opens doors to
                deeper connection.
              </p>
              <Link
                href="#"
                className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Read Article →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Videos & Learning */}
      <section className="bg-muted/30 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-12 flex-col sm:flex-row">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Videos & Learning
            </h2>
            <Link
              href="#"
              className="inline-flex items-center justify-center text-primary hover:underline font-semibold"
            >
              View All Videos →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {videos.map(({ title, duration, thumbnail }, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-lg mb-4 h-40">
                  <img
                    src={thumbnail.replace(".jpg", ".png")}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <Play className="w-12 h-12 text-white" />
                  </div>
                  <span className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                    {duration}
                  </span>
                </div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research & Reading */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-t border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-center">
            Research & Reading
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: BookMarked,
                title: "Research Summaries",
                desc: "Key findings on teenage mental health and wellbeing",
              },
              {
                icon: Download,
                title: "Reports & Guides",
                desc: "In-depth guides and reports from trusted organizations.",
              },
              {
                icon: BookOpen,
                title: "Recommended Reading",
                desc: "Books and articles we recommend.",
              },
              {
                icon: BookMarked,
                title: "Reference Library",
                desc: "A growing collection of useful and practical resources.",
              },
            ].map(({ icon: Icon, title, desc }, idx) => (
              <div
                key={idx}
                className="bg-muted/30 p-8 rounded-lg text-center hover:shadow-md transition-shadow"
              >
                <Icon className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-foreground/70 leading-relaxed mb-4">
                  {desc}
                </p>
                <Link
                  href="#"
                  className="inline-flex items-center justify-center text-primary font-semibold text-sm hover:underline"
                >
                  Explore →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-primary text-primary-foreground py-12 sm:py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Stay informed and inspired.
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90">
            Get practical tips, resources, and updates straight to your inbox.
          </p>

          <form className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground"
            />
            <button
              type="submit"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-6 py-3 rounded-lg font-semibold transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
          <p className="text-xs text-primary-foreground/80 mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}
