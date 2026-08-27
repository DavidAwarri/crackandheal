import Header from "../../components/Header";
import Footer from "../../components/Footer";
import HeroSection from "../../components/HeroSection";
import Link from "next/link";
import {
  Clock,
  Monitor,
  Tag,
  Users,
  CheckCircle,
  Star,
  Quote,
  Leaf,
  CalendarDays,
  Compass,
  Wrench,
  MessageCircle,
  BookOpen,
  Plus,
  Mail,
  ArrowRight,
} from "lucide-react";

export default function PublicWorkshops() {
  const workshops = [
    {
      month: "JUN",
      day: "15",
      year: "2025",
      time: "10:00 AM – 12:30 PM",
      title: "Understanding Today’s Teenager",
      description:
        "Explore the changes, pressures, and strengths of adolescents today and what they need from the adults around them.",
      platform: "Online via Zoom",
      price: "K350 per person",
      seatsLeft: 10,
    },
    {
      month: "JUL",
      day: "13",
      year: "2025",
      time: "10:00 AM – 12:30 PM",
      title: "Building Emotionally Safe Conversations",
      description:
        "Learn practical communication skills to connect with your teenager and create safe spaces for open dialogue.",
      platform: "Online via Zoom",
      price: "K350 per person",
      seatsLeft: 8,
    },
    {
      month: "AUG",
      day: "17",
      year: "2025",
      time: "10:00 AM – 12:30 PM",
      title: "Supporting Teens Through Stress & Burnout",
      description:
        "Recognize signs of stress and burnout and learn ways to support your teen’s wellbeing.",
      platform: "Online via Zoom",
      price: "K350 per person",
      seatsLeft: 12,
    },
  ];

  const whatToExpect = [
    { icon: Wrench, label: "Practical tools you can use right away" },
    { icon: MessageCircle, label: "Real conversations in a safe space" },
    { icon: BookOpen, label: "Evidence-informed content" },
    { icon: Users, label: "Supportive community" },
    { icon: CheckCircle, label: "Actionable takeaways" },
  ];

  const pastMoments = [
    "Engaging sessions",
    "Meaningful conversations",
    "Practical learning",
    "Community and connection",
    "Stronger together",
  ];

  const testimonials = [
    {
      quote:
        "The workshop gave me tools I can use every day. I feel more patient and understanding with my teenager.",
      author: "Mother of 2",
      rating: 5,
    },
    {
      quote:
        "I learned so much about listening without judgment. It has changed the way I talk to my daughter.",
      author: "Father",
      rating: 5,
    },
    {
      quote:
        "Practical, relatable, and so helpful! I now feel less alone in this parenting journey.",
      author: "Educator",
      rating: 5,
    },
  ];

  const faqs = [
    {
      q: "Who can attend these workshops?",
      a: "Our workshops are open to parents, educators, caregivers, and anyone who wants to support teenagers.",
    },
    {
      q: "Are the workshops online or in person?",
      a: "Our public workshops are currently offered online via Zoom, making them accessible from anywhere.",
    },
    {
      q: "How much do the workshops cost?",
      a: "Each workshop costs K350 per person. Group discounts are available—contact us for details.",
    },
    {
      q: "Can I register for more than one workshop?",
      a: "Yes! You can register for as many workshops as you’d like. Early registration is recommended.",
    },
    {
      q: "Will I receive a certificate?",
      a: "Yes, participants receive a certificate of completion after attending the workshop.",
    },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen font-sans text-stone-800">
      <Header />

      {/* Hero Section */}
      <HeroSection
        label="PUBLIC WORKSHOPS"
        title={
          <>
            Learn. Connect.
            <br />
            Support our teenagers—together.
          </>
        }
        description="Our public workshops are open to parents, educators, and caregivers who want practical tools and real conversations to support teenagers with confidence and compassion."
        imageUrl="/images/workshops-hero.png"
        imageAlt="Group of people in a supportive workshop setting"
        cta={
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="#upcoming"
              className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-md font-semibold transition-colors shadow-sm"
            >
              <CalendarDays className="w-5 h-5 mr-2" />
              View Upcoming Workshops
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex items-center justify-center bg-white border-2 border-stone-200 text-stone-800 hover:border-primary hover:text-primary px-6 py-3 rounded-md font-semibold transition-colors"
            >
              <Compass className="w-5 h-5 mr-2" />
              How It Works
            </Link>
          </div>
        }
      >
        <div className="flex items-center gap-3">
          <Leaf className="w-5 h-5 text-primary flex-shrink-0" />
          <p className="text-stone-700 text-sm font-medium">
            Practical. Evidence-informed. Compassionate.
          </p>
        </div>
      </HeroSection>

      {/* Upcoming Workshops & What to Expect */}
      <section
        id="upcoming"
        className="bg-white py-16 lg:py-24 border-t border-stone-100"
      >
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6 mb-8">
            <h2 className="text-xs sm:text-sm font-bold tracking-widest text-stone-800 uppercase">
              Upcoming Workshops
            </h2>
            <Link
              href="/public-workshops/all"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-primary hover:underline whitespace-nowrap"
            >
              View All Workshops
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left - Workshop Cards */}
            <div className="lg:col-span-9">
              <div className="space-y-5">
                {workshops.map((workshop, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow p-5 sm:p-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-center">
                      {/* Date */}
                      <div className="sm:col-span-3">
                        <div className="bg-[#F4F5F0] rounded-xl py-4 px-3 text-center">
                          <p className="text-xs font-bold tracking-widest text-primary uppercase">
                            {workshop.month}
                          </p>
                          <p className="text-3xl lg:text-4xl font-serif font-bold text-stone-800 leading-tight">
                            {workshop.day}
                          </p>
                          <p className="text-xs text-stone-500">
                            {workshop.year}
                          </p>
                        </div>
                        <p className="flex items-center justify-center gap-2 text-xs text-stone-600 mt-3">
                          <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                          {workshop.time}
                        </p>
                      </div>

                      {/* Content */}
                      <div className="sm:col-span-6">
                        <h3 className="font-serif font-bold text-primary text-lg lg:text-xl mb-2 leading-snug">
                          {workshop.title}
                        </h3>
                        <p className="text-sm text-stone-600 leading-relaxed mb-4">
                          {workshop.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-stone-600">
                          <span className="flex items-center gap-2">
                            <Monitor className="w-4 h-4 text-primary flex-shrink-0" />
                            {workshop.platform}
                          </span>
                          <span className="flex items-center gap-2">
                            <Tag className="w-4 h-4 text-primary flex-shrink-0" />
                            {workshop.price}
                          </span>
                        </div>
                      </div>

                      {/* CTA */}
                      <div className="sm:col-span-3 flex flex-col items-center">
                        <Link
                          href="/contact"
                          className="w-full inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2.5 rounded-md text-sm font-semibold transition-colors"
                        >
                          Register Now
                        </Link>
                        <p className="text-xs text-stone-500 mt-3">
                          {workshop.seatsLeft} seats left
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center mt-8">
                <Link
                  href="/public-workshops/all"
                  className="inline-flex items-center justify-center border-2 border-primary text-primary hover:bg-primary/5 px-6 py-2.5 rounded-md text-sm font-semibold transition-colors"
                >
                  View All Workshops
                </Link>
              </div>
            </div>

            {/* Right - What to Expect */}
            <div id="how-it-works" className="lg:col-span-3">
              <div className="bg-[#F1F2EC] rounded-xl p-6 h-full flex flex-col">
                <h3 className="text-xs font-bold tracking-widest text-stone-700 uppercase mb-5">
                  What to Expect
                </h3>
                <ul className="space-y-4 mb-6">
                  {whatToExpect.map(({ icon: Icon, label }, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Icon className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-stone-700 leading-snug">
                        {label}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6 border-t border-stone-300/60">
                  <Quote className="w-5 h-5 text-primary/40 fill-primary/20 mb-3" />
                  <p className="font-serif text-sm lg:text-base text-stone-800 leading-relaxed mb-3">
                    I left feeling more confident and connected. These workshops
                    truly make a difference.
                  </p>
                  <p className="text-xs font-semibold text-stone-700">
                    — Parent Participant
                  </p>

                  {/* Carousel dots (decorative) */}
                  <div className="flex gap-2 mt-5">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    <span className="w-2 h-2 rounded-full bg-stone-300"></span>
                    <span className="w-2 h-2 rounded-full bg-stone-300"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Past Workshops Highlights */}
      <section className="bg-[#FAF9F6] py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6 mb-8">
            <h2 className="text-xs sm:text-sm font-bold tracking-widest text-stone-800 uppercase">
              Past Workshops Highlights
            </h2>
            <Link
              href="#"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-primary hover:underline whitespace-nowrap"
            >
              View More Moments
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {pastMoments.map((caption, idx) => (
              <div key={idx} className="text-center">
                <img
                  src={`/images/workshop-past-${idx + 1}.png`}
                  alt={caption}
                  className="w-full h-44 object-cover rounded-xl mb-4"
                />
                <p className="text-sm text-stone-600">{caption}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Participants Say */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-sm font-bold tracking-widest text-stone-800 uppercase mb-2 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-stone-300"></span>
            What Participants Say
            <span className="h-px w-12 bg-stone-300"></span>
          </h3>
          <Leaf className="w-5 h-5 text-primary mx-auto mb-12" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map(({ quote, author, rating }, idx) => (
              <div
                key={idx}
                className="bg-[#F4F5F0] p-8 rounded-xl border border-stone-100 flex flex-col"
              >
                <Quote className="w-7 h-7 text-primary/30 fill-primary/20 mb-4" />
                <p className="text-sm text-stone-700 leading-relaxed mb-6 flex-grow">
                  {quote}
                </p>
                <p className="text-sm font-bold text-stone-800 mb-3">
                  — {author}
                </p>
                <div className="flex gap-1">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>
              </div>
            ))}

            {/* Community card */}
            <div className="bg-primary text-primary-foreground p-8 rounded-xl flex flex-col justify-center">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-5">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-serif font-bold text-xl lg:text-2xl mb-3 leading-snug text-balance">
                Join a community that supports you.
              </h4>
              <p className="text-sm text-primary-foreground/80 leading-relaxed mb-6">
                Spaces to learn, share, and grow—together.
              </p>
              <Link
                href="/public-workshops/all"
                className="inline-flex items-center justify-center bg-white hover:bg-white/90 text-primary px-5 py-2.5 rounded-md text-sm font-semibold transition-colors"
              >
                View Upcoming Workshops
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs & Reminder */}
      <section className="bg-[#FAF9F6] py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xs sm:text-sm font-bold tracking-widest text-stone-800 uppercase mb-8">
            Frequently Asked Questions
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Left - Accordion */}
            <div className="space-y-3">
              {faqs.map(({ q, a }, idx) => (
                <details
                  key={idx}
                  className="group bg-white border border-stone-200 rounded-lg px-5 py-4"
                >
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-sm font-semibold text-stone-800">
                    {q}
                    <Plus className="w-4 h-4 text-primary flex-shrink-0 group-open:rotate-45 transition-transform" />
                  </summary>
                  <p className="text-sm text-stone-600 leading-relaxed mt-4">
                    {a}
                  </p>
                </details>
              ))}
            </div>

            {/* Right - Don't miss out */}
            <div className="bg-[#FAEFD9] rounded-2xl overflow-hidden flex flex-col sm:flex-row">
              <div className="p-8 sm:p-10 flex flex-col justify-center sm:w-3/5">
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mb-6">
                  <CalendarDays className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-serif font-bold text-2xl lg:text-3xl text-stone-800 mb-3 leading-tight">
                  Don&apos;t miss out!
                </h3>
                <p className="text-sm text-stone-700 leading-relaxed mb-6">
                  Seats are limited to keep our workshops interactive and
                  impactful.
                </p>
                <Link
                  href="/public-workshops/all"
                  className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-md text-sm font-semibold transition-colors self-start"
                >
                  View Upcoming Workshops
                </Link>
              </div>
              <div className="sm:w-2/5 h-48 sm:h-auto">
                <img
                  src="/images/resources-hero.png"
                  alt="Workshop schedule reminder"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F4F5F0] rounded-2xl px-6 py-10 sm:px-10 sm:py-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <Leaf className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="font-serif font-bold text-2xl lg:text-3xl text-stone-800 mb-2 leading-tight text-balance">
                  We&apos;re here to walk alongside you.
                </h2>
                <p className="text-sm text-stone-700 leading-relaxed">
                  Whether you&apos;re a parent, teacher, or caregiver, you
                  don&apos;t have to navigate this alone.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-md text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4 mr-2" />
                Get in Touch
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center bg-white border-2 border-stone-200 text-stone-800 hover:border-primary hover:text-primary px-6 py-3 rounded-md text-sm font-semibold transition-colors"
              >
                <Leaf className="w-4 h-4 mr-2 text-primary" />
                Learn About Our Approach
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
