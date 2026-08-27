import Header from "../../components/Header";
import Footer from "../../components/Footer";
import HeroSection from "../../components/HeroSection";
import Link from "next/link";
import {
  Landmark,
  Users,
  Lightbulb,
  ShieldCheck,
  Brain,
  Sun,
  BookOpen,
  UserRound,
  ClipboardCheck,
  SlidersHorizontal,
  HeartHandshake,
  CheckCircle,
  Calendar,
  Download,
  Leaf,
  ArrowRight,
  MessagesSquare,
  Phone,
  Mail,
  MapPin,
  Quote,
} from "lucide-react";

export default function InstitutionalTraining() {
  const whoWeServe = [
    "Schools (Primary & Secondary)",
    "School Districts",
    "NGOs & Community Organizations",
    "Faith-Based Organizations",
    "Youth-Serving Institutions",
  ];

  const trainingAreas = [
    {
      icon: Users,
      title: "Teenage Emotional Wellbeing",
      desc: "Understanding teens and supporting their mental and emotional health.",
    },
    {
      icon: Lightbulb,
      title: "Recognizing & Responding to Distress",
      desc: "Identifying signs early and responding with care and confidence.",
    },
    {
      icon: ShieldCheck,
      title: "Crisis Response Training",
      desc: "Building safe, effective systems for crisis prevention and response.",
    },
    {
      icon: Brain,
      title: "Trauma-Informed Practice",
      desc: "Applying trauma-informed principles in school and organizational settings.",
    },
    {
      icon: Sun,
      title: "Positive School Climate",
      desc: "Strengthening relationships, communication, and a culture of belonging.",
    },
  ];

  const whyPartner = [
    {
      icon: BookOpen,
      title: "Evidence-Informed",
      desc: "Our trainings are grounded in research and best practices.",
    },
    {
      icon: UserRound,
      title: "Experienced Facilitators",
      desc: "Our team brings professional expertise and real-world experience.",
    },
    {
      icon: ClipboardCheck,
      title: "Practical & Applicable",
      desc: "Tools and strategies your team can use immediately in real settings.",
    },
    {
      icon: SlidersHorizontal,
      title: "Customizable",
      desc: "We tailor each training to your context, challenges, and goals.",
    },
    {
      icon: HeartHandshake,
      title: "Ongoing Support",
      desc: "We don't just train—we partner with you for lasting impact.",
    },
  ];

  const testimonials = [
    {
      quote:
        "The training was practical, relevant, and empowering. Our staff left feeling more equipped and confident to support our students.",
      author: "Head Teacher",
      school: "Lusaka Secondary School",
    },
    {
      quote:
        "Crack and Heal understood our needs and delivered a workshop that made a real difference in our school community.",
      author: "School Counsellor",
      school: "Private School, Ndola",
    },
    {
      quote:
        "One of the best professional trainings we've had. Engaging, informative, and immediately applicable.",
      author: "Program Manager",
      school: "Youth Empowerment Foundation",
    },
  ];

  // Placeholder brand logos (same working CDN set as the home page's "Trusted By"
  // wall). Swap these for real partner logos when available.
  const partnerLogos = [
    { src: "https://cdn.simpleicons.org/google/333333", alt: "Google" },
    { src: "https://cdn.simpleicons.org/intel/333333", alt: "Intel" },
    { src: "https://cdn.simpleicons.org/cisco/333333", alt: "Cisco" },
    { src: "https://cdn.simpleicons.org/toyota/333333", alt: "Toyota" },
    { src: "https://cdn.simpleicons.org/bluesky/333333", alt: "Bluesky" },
    { src: "https://cdn.simpleicons.org/appstore/333333", alt: "App Store" },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen font-sans text-stone-800">
      <Header />

      {/* Hero Section */}
      <HeroSection
        label="INSTITUTIONAL TRAINING"
        title={
          <>
            Stronger systems.
            <br />
            Healthier communities.
          </>
        }
        description="We partner with schools and organizations to build the knowledge, skills, and systems needed to support teenage emotional wellbeing and create safe, supportive environments."
        imageUrl="/images/training-hero.png"
        imageAlt="Professional facilitator leading a workshop"
        cta={
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-md font-semibold transition-colors shadow-sm"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book a Training Consultation
            </Link>
            <Link
              href="/resources/downloads"
              className="inline-flex items-center justify-center border-2 border-primary text-primary hover:bg-primary/5 px-6 py-3 rounded-md font-semibold transition-colors"
            >
              <Download className="w-5 h-5 mr-2" />
              Download Our Overview
            </Link>
          </div>
        }
      />

      {/* Who We Serve & Training Areas */}
      <section className="bg-white py-16 lg:py-24 border-t border-stone-100">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Left - Who We Serve */}
            <div className="lg:col-span-4 pr-0 lg:pr-6">
              <div className="w-20 h-20 bg-[#F1F2EC] rounded-full flex items-center justify-center mb-6">
                <Landmark className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xs font-bold tracking-widest text-stone-600 uppercase mb-4">
                Who We Serve
              </h2>
              <p className="text-stone-700 mb-8 leading-relaxed text-sm lg:text-base">
                Our trainings are designed for institutions committed to
                supporting the emotional wellbeing of teenagers.
              </p>
              <ul className="space-y-4">
                {whoWeServe.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-stone-700 text-sm font-medium">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right - Training Areas */}
            <div className="lg:col-span-8 lg:pl-8">
              <h2 className="text-xs font-bold tracking-widest text-stone-600 uppercase mb-4">
                Our Training Areas
              </h2>
              <p className="text-stone-700 mb-10 leading-relaxed text-sm lg:text-base max-w-2xl">
                We offer practical, evidence-informed trainings tailored to your
                team&apos;s needs.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
                {trainingAreas.map(({ icon: Icon, title, desc }, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="w-16 h-16 bg-[#F1F2EC] rounded-full flex items-center justify-center mb-4">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-bold text-primary font-serif text-base mb-2 leading-snug">
                      {title}
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key CTA Banner */}
      <section className="bg-[#FAF9F6] py-8 lg:py-12">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary text-primary-foreground rounded-2xl px-6 py-8 sm:px-10 sm:py-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold mb-2 leading-snug text-balance">
                  Let&apos;s build a stronger, more supportive environment for
                  our teens—together.
                </h3>
                <p className="text-primary-foreground/80 text-sm sm:text-base">
                  We&apos;ll work with you to understand your needs and create a
                  training that fits your goals.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-yellow-400 hover:bg-yellow-500 text-stone-900 px-6 py-3 rounded-md font-semibold transition-colors whitespace-nowrap flex-shrink-0"
            >
              Book a Training Consultation
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Partner Section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-sm font-bold tracking-widest text-stone-800 uppercase mb-2 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-stone-300"></span>
            Why Partner with Crack and Heal?
            <span className="h-px w-12 bg-stone-300"></span>
          </h3>
          <Leaf className="w-5 h-5 text-primary mx-auto mb-12" />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {whyPartner.map(({ icon: Icon, title, desc }, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-[#F1F2EC] rounded-full flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h4 className="font-bold text-primary font-serif text-base mb-2 leading-snug">
                  {title}
                </h4>
                <p className="text-xs text-stone-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training in Action */}
      <section className="bg-[#FAF9F6] py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-sm font-bold tracking-widest text-stone-800 uppercase mb-2 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-stone-300"></span>
            Training in Action
            <span className="h-px w-12 bg-stone-300"></span>
          </h3>
          <Leaf className="w-5 h-5 text-primary mx-auto mb-4" />
          <p className="text-stone-700 mb-12 max-w-3xl mx-auto leading-relaxed">
            Moments from our workshops and trainings.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-10">
            {["training-1", "training-2", "training-3", "training-4", "training-5"].map(
              (img, idx) => (
                <img
                  key={idx}
                  src={`/images/${img}.png`}
                  alt={`Training moment ${idx + 1}`}
                  className="w-full h-48 object-cover rounded-xl"
                />
              )
            )}
          </div>

          <Link
            href="#"
            className="inline-flex items-center justify-center border-2 border-primary text-primary hover:bg-primary/5 px-6 py-2.5 rounded-md text-sm font-semibold transition-colors"
          >
            See More Moments
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-sm font-bold tracking-widest text-stone-800 uppercase mb-12 text-center flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-stone-300"></span>
            What Our Partners Say
            <span className="h-px w-12 bg-stone-300"></span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map(({ quote, author, school }, idx) => (
              <div
                key={idx}
                className="bg-[#F4F5F0] p-8 rounded-xl border border-stone-100 relative"
              >
                <Quote className="w-8 h-8 text-primary/30 fill-primary/20 mb-4" />
                <p className="text-stone-700 leading-relaxed mb-6 text-sm sm:text-base">
                  {quote}
                </p>
                <p className="font-bold text-stone-800 text-sm">— {author}</p>
                <p className="text-sm text-stone-500">{school}</p>
              </div>
            ))}
          </div>

          {/* Carousel dots (decorative) */}
          {/* <div className="flex justify-center gap-2 mt-10">
            <span className="w-2.5 h-2.5 rounded-full bg-primary"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-stone-300"></span>
          </div> */}
        </div>
      </section>

      {/* Partner Logos */}
      <section className="bg-[#FAF9F6] py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center mb-12">
            <div className="flex-grow h-px bg-stone-200"></div>
            <h3 className="px-6 text-sm font-bold tracking-widest text-stone-700 uppercase text-center">
              Schools &amp; Organizations We&apos;ve Worked With
            </h3>
            <div className="flex-grow h-px bg-stone-200"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 sm:gap-12 items-center justify-items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-300">
            {partnerLogos.map((logo) => (
              <img
                key={logo.alt}
                src={logo.src}
                alt={`${logo.alt} logo`}
                className="h-8 md:h-10 object-contain"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white py-12 lg:py-20">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#F4F5F0] px-6 py-12 sm:p-16 flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mb-6">
              <MessagesSquare className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-stone-800 mb-4 leading-tight text-balance max-w-2xl">
              Ready to strengthen your team and support your students?
            </h2>
            <p className="text-stone-700 leading-relaxed text-sm sm:text-base mb-8 max-w-2xl">
              Let&apos;s start a conversation about how we can partner with your
              institution.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3.5 rounded-md font-semibold transition-colors"
            >
              Book a Consultation
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mt-10 text-sm text-stone-700">
              <a
                href="tel:+260000000000"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                +260 000 000 000
              </a>
              <a
                href="mailto:hello@crackandheal.com"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                hello@crackandheal.com
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                Lusaka, Zambia
              </span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
