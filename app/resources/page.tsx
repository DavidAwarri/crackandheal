import Header from "../../components/Header";
import Footer from "../../components/Footer";
import HeroSection from "../../components/HeroSection";
import Link from "next/link";
import {
  Users,
  GraduationCap,
  ShieldCheck,
  MessageCircle,
  Heart,
  FileText,
  Leaf,
  ArrowRight,
} from "lucide-react";
import DownloadPlaceholder from "../../components/DownloadPlaceholder";
import VideoLearningList from "../../components/VideoLearningList";
import { downloadCategories, resourceVideos } from "../../lib/resource-content";

export default function Resources() {
  const topics = [
    {
      icon: Users,
      id: "for-parents-caregivers",
      label: "For Parents & Caregivers",
      desc: "Practical guidance for understanding your teenager, strengthening trust, and responding to everyday challenges with care.",
    },
    {
      icon: GraduationCap,
      id: "for-educators-schools",
      label: "For Educators & Schools",
      desc: "Tools to help educators understand students’ needs, respond to signs of distress, and foster supportive learning environments.",
    },
    {
      icon: ShieldCheck,
      id: "understanding-adolescent-wellbeing",
      label: "Understanding Adolescent Wellbeing",
      desc: "Build a clearer understanding of adolescent development, emotional wellbeing, stress, and common challenges.",
    },
    {
      icon: MessageCircle,
      id: "communication-connection",
      label: "Communication & Connection",
      desc: "Explore ways to listen, navigate difficult conversations, build trust, and respond without rushing to judgment.",
    },
    {
      icon: Heart,
      id: "wellbeing-for-the-supporter",
      label: "Wellbeing for the Supporter",
      desc: "Resources to help supporters care for their own wellbeing, navigate their responsibilities, and build sustainable ways of showing up for young people.",
    },
  ];

  const popularDownloads = downloadCategories.map((category) => ({
    ...category.downloads[0],
    fileName: `${category.downloads[0].title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")}-placeholder.pdf`,
  }));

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
            Understand more. Support better.
          </>
        }
        description="Explore articles, practical guides, and helpful tools designed to equip parents, caregivers, and educators to better understand adolescent wellbeing and respond with greater care."
        imageUrl="/images/resources-hero.png"
        imageAlt="Resource materials and a book on a desk"
      >
        <div className="inline-flex items-start gap-4 bg-[#F1F2EC] rounded-lg px-5 py-4 max-w-md">
          <Leaf className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <p className="text-stone-700 text-sm font-medium leading-relaxed">
            Thoughtful resources, grounded in relevant knowledge and designed
            for real-life situations.
          </p>
        </div>
      </HeroSection>

      {/* Browse by Topic */}
      <section className="bg-white py-16 lg:py-24 border-t border-stone-100">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <h3 className="text-sm font-bold tracking-widest text-stone-800 uppercase mb-2 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-stone-300"></span>
            Browse by Topic
            <span className="h-px w-12 bg-stone-300"></span>
          </h3>
          <Leaf className="w-5 h-5 text-primary mx-auto mb-12" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {topics.map(({ icon: Icon, id, label, desc }) => (
              <Link
                key={id}
                href={`/resources/downloads#${id}`}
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
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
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
                {popularDownloads.map(({ title, description, fileName }, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-5 hover:bg-white/60 transition-colors"
                  >
                    <div className="w-12 h-12 bg-[#F1F2EC] rounded-lg flex flex-col items-center justify-center flex-shrink-0">
                      <FileText className="w-4 h-4 text-primary" />
                      <span className="text-[9px] font-bold text-primary tracking-wide mt-0.5">
                        PDF
                      </span>
                    </div>

                    <div className="min-w-0 flex-grow">
                      <h3 className="font-serif font-bold text-primary text-base leading-snug">
                        {title}
                      </h3>
                      <p className="text-xs text-stone-600 mt-1 line-clamp-2">
                        {description}
                      </p>
                      <p className="text-xs text-stone-500 mt-1">
                        Temporary placeholder file
                      </p>
                    </div>

                    <DownloadPlaceholder
                      title={title}
                      description={description}
                      fileName={fileName}
                      label="Download"
                      className="bg-white border border-stone-300 text-stone-800 hover:border-primary hover:text-primary px-5 py-2 rounded-md text-sm font-semibold transition-colors whitespace-nowrap flex-shrink-0"
                    />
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
                    Featured Article
                  </p>
                  <h3 className="font-serif font-bold text-primary text-xl lg:text-2xl mb-4 leading-snug text-balance">
                    Article update coming soon
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed mb-6">
                    This space will feature the next article when it is ready.
                  </p>
                  <span className="text-sm font-semibold text-stone-500">
                    New article coming soon
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Videos & Learning */}
      <section id="videos" className="bg-white py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between gap-6 mb-8">
            <h2 className="text-xs sm:text-sm font-bold tracking-widest text-stone-800 uppercase">
              Videos &amp; Learning
            </h2>
            <span className="text-xs sm:text-sm text-stone-500">
              7 short learning videos — previews available
            </span>
          </div>
          <VideoLearningList
            videos={resourceVideos.map((video, index) => ({
              ...video,
              thumbnail: `/images/video-${(index % 4) + 1}.png`,
            }))}
          />
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-[#FAF9F6] pb-12 lg:pb-20">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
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
