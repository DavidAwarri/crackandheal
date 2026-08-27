import Header from "../../components/Header";
import Footer from "../../components/Footer";
import HeroSection from "../../components/HeroSection";
import Link from "next/link";
import {
  Users,
  GraduationCap,
  ShieldCheck,
  MessageCircle,
  Brain,
  FileText,
  Play,
  BookOpen,
  Atom,
  Library,
  Leaf,
  ArrowRight,
} from "lucide-react";

export default function Resources() {
  const topics = [
    {
      icon: Users,
      label: "For Parents",
      desc: "Practical tips and strategies to support your teenager with confidence.",
    },
    {
      icon: GraduationCap,
      label: "For Educators",
      desc: "Tools and insights to create supportive school environments.",
    },
    {
      icon: ShieldCheck,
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
      icon: Users,
      label: "Community & Culture",
      desc: "Create inclusive, compassionate, and connected communities.",
    },
  ];

  const downloads = [
    {
      title: "Conversation Starters with Teens",
      desc: "Easy questions to open meaningful conversations.",
      type: "PDF",
      size: "1.2 MB",
    },
    {
      title: "Recognizing Signs of Stress in Teenagers",
      desc: "A quick guide for parents and educators.",
      type: "PDF",
      size: "1.5 MB",
    },
    {
      title: "Creating Emotionally Safe Spaces",
      desc: "Practical steps for families, classrooms, and communities.",
      type: "PDF",
      size: "1.1 MB",
    },
    {
      title: "Self-Care Checklist for Busy Adults",
      desc: "Simple daily practices to care for yourself.",
      type: "DOCX",
      size: "0.8 MB",
    },
    {
      title: "Guide to Active Listening",
      desc: "Build trust and connection through listening.",
      type: "PDF",
      size: "0.9 MB",
    },
  ];

  const videos = [
    {
      title: "Understanding Teen Behavior",
      desc: "What’s behind the behavior and how we can respond with empathy.",
      duration: "6:15",
      thumbnail: "/images/video-1.png",
    },
    {
      title: "Building Stronger Connections",
      desc: "Practical ways to build trust and deepen your connection with teens.",
      duration: "8:23",
      thumbnail: "/images/video-2.png",
    },
    {
      title: "Supporting Teen Mental Health",
      desc: "Key ways parents and educators can support mental wellbeing.",
      duration: "7:02",
      thumbnail: "/images/video-3.png",
    },
    {
      title: "Creating Supportive Schools",
      desc: "Strategies for educators to build safe, inclusive, and supportive environments.",
      duration: "9:10",
      thumbnail: "/images/video-4.png",
    },
  ];

  const research = [
    {
      icon: Atom,
      title: "Research Summaries",
      desc: "Key findings on teenage mental health and wellbeing.",
    },
    {
      icon: FileText,
      title: "Reports & Guides",
      desc: "In-depth guides and reports from trusted organizations.",
    },
    {
      icon: BookOpen,
      title: "Recommended Reading",
      desc: "Books and articles we recommend.",
    },
    {
      icon: Library,
      title: "Reference Library",
      desc: "A growing collection of useful references.",
    },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen font-sans text-stone-800">
      <Header />

      {/* Hero Section */}
      <HeroSection
        label="RESOURCES"
        title={
          <>
            Knowledge. Tools.
            <br />
            Stronger together.
          </>
        }
        description="Explore helpful articles, guides, and tools designed to support parents, educators, and communities in fostering the emotional wellbeing of teenagers."
        imageUrl="/images/resources-hero.png"
        imageAlt="Resource materials and a book on a desk"
      >
        <div className="inline-flex items-start gap-4 bg-[#F1F2EC] rounded-lg px-5 py-4 max-w-md">
          <Leaf className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <p className="text-stone-700 text-sm font-medium leading-relaxed">
            All resources are evidence-informed, practical, and created with
            real-world use in mind.
          </p>
        </div>
      </HeroSection>

      {/* Browse by Topic */}
      <section className="bg-white py-16 lg:py-24 border-t border-stone-100">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-sm font-bold tracking-widest text-stone-800 uppercase mb-2 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-stone-300"></span>
            Browse by Topic
            <span className="h-px w-12 bg-stone-300"></span>
          </h3>
          <Leaf className="w-5 h-5 text-primary mx-auto mb-12" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {topics.map(({ icon: Icon, label, desc }, idx) => (
              <Link
                key={idx}
                href="#"
                className="group bg-white border border-stone-200 rounded-xl p-6 flex flex-col items-center text-center hover:border-primary hover:shadow-md transition-all"
              >
                <div className="w-16 h-16 bg-[#F1F2EC] rounded-full flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h4 className="font-bold text-primary font-serif text-base mb-2 leading-snug">
                  {label}
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed mb-4 flex-grow">
                  {desc}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:underline">
                  Explore Resources
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Downloads & Featured Article */}
      <section className="bg-[#FAF9F6] py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left - Popular Downloads */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between gap-6 mb-6">
                <h2 className="text-xs sm:text-sm font-bold tracking-widest text-stone-800 uppercase">
                  Popular Downloads
                </h2>
                <Link
                  href="/resources/downloads"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-primary hover:underline whitespace-nowrap"
                >
                  View All Downloads
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="bg-[#F4F5F0] rounded-xl border border-stone-100 divide-y divide-stone-200">
                {downloads.map(({ title, desc, type, size }, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-5 hover:bg-white/60 transition-colors"
                  >
                    <div className="w-12 h-12 bg-[#F1F2EC] rounded-lg flex flex-col items-center justify-center flex-shrink-0">
                      <FileText className="w-4 h-4 text-primary" />
                      <span className="text-[9px] font-bold text-primary tracking-wide mt-0.5">
                        {type === "DOCX" ? "DOC" : type}
                      </span>
                    </div>

                    <div className="min-w-0 flex-grow">
                      <h3 className="font-serif font-bold text-primary text-base leading-snug">
                        {title}
                      </h3>
                      <p className="text-xs text-stone-600 mt-1">{desc}</p>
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

            {/* Right - Featured Article */}
            <div className="lg:col-span-5">
              <h2 className="text-xs sm:text-sm font-bold tracking-widest text-stone-800 uppercase mb-6">
                Featured Article
              </h2>

              <div className="bg-[#F4F5F0] rounded-xl border border-stone-100 overflow-hidden">
                <img
                  src="/images/featured-article.png"
                  alt="Adult and teenager in conversation"
                  className="w-full h-56 object-cover"
                />
                <div className="p-8">
                  <p className="text-xs font-bold tracking-widest text-primary uppercase mb-3">
                    Communication
                  </p>
                  <h3 className="font-serif font-bold text-primary text-xl lg:text-2xl mb-4 leading-snug text-balance">
                    How to Talk So Teens Will Listen (and Listen So Teens Will
                    Talk)
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed mb-6">
                    Practical tips to improve communication, build trust, and
                    strengthen your relationship with your teenager.
                  </p>
                  <Link
                    href="#"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    Read Article
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Videos & Learning */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6 mb-8">
            <h2 className="text-xs sm:text-sm font-bold tracking-widest text-stone-800 uppercase">
              Videos &amp; Learning
            </h2>
            <Link
              href="#"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-primary hover:underline whitespace-nowrap"
            >
              View All Videos
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {videos.map(({ title, desc, duration, thumbnail }, idx) => (
              <Link key={idx} href="#" className="group">
                <div className="relative overflow-hidden rounded-xl mb-4 h-44">
                  <img
                    src={thumbnail}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/15 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <span className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                    </span>
                  </div>
                  <span className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded">
                    {duration}
                  </span>
                </div>
                <h3 className="font-semibold text-stone-800 text-sm mb-2 group-hover:text-primary transition-colors">
                  {title}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Research & Reading */}
      <section className="bg-[#FAF9F6] py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6 mb-8">
            <h2 className="text-xs sm:text-sm font-bold tracking-widest text-stone-800 uppercase">
              Research &amp; Reading
            </h2>
            <Link
              href="#"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-primary hover:underline whitespace-nowrap"
            >
              View All Research
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-[#F4F5F0] rounded-xl border border-stone-100 p-8 lg:p-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 divide-y sm:divide-y-0 lg:divide-x divide-stone-200">
              {/* Intro */}
              <div className="flex items-start gap-5 lg:pr-6">
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-7 h-7 text-white" />
                </div>
                <p className="text-sm text-stone-700 leading-relaxed">
                  Explore research, reports, and recommended reading to stay
                  informed and inspired.
                </p>
              </div>

              {/* Categories */}
              {research.map(({ icon: Icon, title, desc }, idx) => (
                <div key={idx} className="pt-8 sm:pt-0 lg:px-6">
                  <Icon className="w-6 h-6 text-primary mb-4" />
                  <h3 className="font-serif font-bold text-primary text-base mb-2 leading-snug">
                    {title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed mb-4">
                    {desc}
                  </p>
                  <Link
                    href="#"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                  >
                    Explore
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-[#FAF9F6] pb-12 lg:pb-20">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary text-primary-foreground rounded-2xl px-6 py-10 sm:px-10 sm:py-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Leaf className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="font-serif font-bold text-2xl lg:text-3xl mb-2 leading-tight text-balance">
                  Stay informed and inspired.
                </h2>
                <p className="text-sm text-primary-foreground/80 leading-relaxed">
                  Get practical tips, resources, and updates straight to your
                  inbox.
                </p>
              </div>
            </div>

            <div className="w-full lg:w-auto lg:flex-shrink-0">
              <form className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Enter your email address"
                  className="sm:w-72 bg-white px-4 py-3 rounded-md text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <button
                  type="submit"
                  className="bg-yellow-400 hover:bg-yellow-500 text-stone-900 px-6 py-3 rounded-md text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
              <p className="text-xs text-primary-foreground/70 mt-3">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
