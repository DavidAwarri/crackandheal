import Header from "../../components/Header";
import Footer from "../../components/Footer";
import HeroSection from "../../components/HeroSection";
import Link from "next/link";
import {
  Users,
  CheckCircle,
  Quote,
  Leaf,
  CalendarDays,
  Compass,
  Wrench,
  MessageCircle,
  BookOpen,
  Plus,
  ArrowRight,
} from "lucide-react";

export default function PublicWorkshops() {
  const whatToExpect = [
    {
      icon: Wrench,
      label: "Practical Tools for Everyday Situations",
      description:
        "Learn approaches you can practise in everyday interactions with teenagers.",
    },
    {
      icon: MessageCircle,
      label: "Open, Guided Conversations",
      description:
        "Explore real-life challenges in a facilitated learning space where questions and reflection are welcome.",
    },
    {
      icon: BookOpen,
      label: "Psychologically Informed Learning",
      description:
        "Build your understanding of adolescent wellbeing through content informed by relevant research and practice.",
    },
    {
      icon: Users,
      label: "Learning Alongside Others",
      description:
        "Connect with adults who are also learning how to better understand and support adolescents.",
    },
    {
      icon: CheckCircle,
      label: "Clear Next Steps",
      description:
        "Leave with key reflections and practical actions to consider in your own context.",
    },
  ];

  const pastMoments = [
    {
      src: "/images/workshop-past-1.png",
      alt: "Adults taking part in a workshop",
      aspect: "aspect-[4/3]",
    },
    {
      src: "/images/workshop-past-2.png",
      alt: "Participants sharing perspectives",
      aspect: "aspect-square",
    },
    {
      src: "/images/workshop-past-3.png",
      alt: "A moment from a past workshop",
      aspect: "aspect-[3/4]",
    },
    {
      src: "/images/workshop-past-4.png",
      alt: "A group learning together",
      aspect: "aspect-[4/3]",
    },
    {
      src: "/images/workshop-past-5.png",
      alt: "A shared learning experience",
      aspect: "aspect-square",
    },
  ];

  const testimonials = [
    {
      quote:
        "I learnt that not all signs constitute a crisis. Some are just adolescent developmental stages, and it’s important to be able to tell the difference.",
      author: "Teacher",
      workshop: "Crisis Response Readiness Training",
    },
    {
      quote:
        "I now understand why it’s important to have a sit-down with my teen, have a conversation and be their friend so that I can create a space where they feel comfortable opening up about what is going on.",
      author: "Parent",
      workshop: "Beyond “Just Say No” Workshop",
    },
    {
      quote:
        "Although I am a very temperamental person, I have learnt how I can be patient before having an immediate reaction that pushes my child away. I’ve understood the importance of talking to them so that they always feel supported.",
      author: "Parent",
      workshop: "Beyond “Just Say No” Workshop",
    },
  ];

  const faqs = [
    {
      q: "Who can attend these workshops?",
      a: "Our workshops are designed for parents, caregivers, educators, and other adults who want to better understand and support adolescent wellbeing. Please check each workshop listing for its intended audience.",
    },
    {
      q: "Are the workshops online or in person?",
      a: "The format will depend on the specific workshop. Each listing will indicate whether the session is online or in person, along with the relevant venue or joining details.",
    },
    {
      q: "How much do the workshops cost?",
      a: "Fees for each session will be listed on each workshop page before registration. If a workshop is free or subsidised, that information will be clearly stated.",
    },
    {
      q: "Can I register for more than one workshop?",
      a: "Yes, although this is subject to your availability and the registration requirements for each session. You can register for any workshops that match your interests and schedule.",
    },
    {
      q: "Will I receive a certificate?",
      a: "Most of our certificates are issued under our trainings. For workshops, certificate availability will be stated in the individual workshop listing. Please check the event details before registering.",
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
            &amp; support teenagers together.
          </>
        }
        description="Our public workshops are open to parents, educators, and caregivers who are looking for practical tools and an informed way to better understand adolescent wellbeing, navigate challenging conversations, while supporting teenagers with greater care and confidence."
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
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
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
                <div className="bg-white rounded-xl border border-stone-200 shadow-sm p-6 sm:p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-center">
                    <div className="sm:col-span-3">
                      <div className="bg-[#F4F5F0] rounded-xl px-3 py-6 text-center">
                        <CalendarDays className="mx-auto mb-2 h-7 w-7 text-primary" />
                        <p className="text-sm font-bold text-primary">
                          2027 calendar
                        </p>
                      </div>
                    </div>
                    <div className="sm:col-span-6">
                      <h3 className="font-serif font-bold text-primary text-lg lg:text-xl mb-2 leading-snug">
                        Upcoming workshops are being planned
                      </h3>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        We&apos;ll share the workshop schedule and registration
                        details once the 2027 calendar is finalised.
                      </p>
                    </div>
                    <div className="sm:col-span-3">
                      <Link
                        href="/contact"
                        className="w-full inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2.5 rounded-md text-sm font-semibold transition-colors"
                      >
                        Ask About Workshops
                      </Link>
                    </div>
                  </div>
                </div>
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
                  What You&apos;ll Take Away
                </h3>
                <ul className="space-y-4 mb-6">
                  {whatToExpect.map(({ icon: Icon, label, description }) => (
                    <li key={label} className="flex items-start gap-3">
                      <Icon className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-stone-700 leading-snug">
                        <strong className="block">{label}</strong>
                        <span className="mt-1 block text-xs text-stone-600">
                          {description}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Past Workshops Highlights */}
      <section className="bg-[#FAF9F6] py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between gap-6 mb-8">
            <h2 className="text-xs sm:text-sm font-bold tracking-widest text-stone-800 uppercase">
              Past Workshops Highlights
            </h2>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-primary hover:underline whitespace-nowrap"
            >
              View Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="columns-1 gap-4 sm:columns-2 sm:gap-5 lg:columns-3 xl:columns-5">
            {pastMoments.map((image) => (
              <div
                key={image.src}
                className="group mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-white sm:mb-5"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className={`block w-full ${image.aspect} object-cover transition-transform duration-500 group-hover:scale-[1.03]`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Participants Say */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <h3 className="text-sm font-bold tracking-widest text-stone-800 uppercase mb-2 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-stone-300"></span>
            What Participants Say
            <span className="h-px w-12 bg-stone-300"></span>
          </h3>
          <Leaf className="w-5 h-5 text-primary mx-auto mb-12" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map(({ quote, author, workshop }, idx) => (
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
                <div className="mt-auto text-xs text-stone-500">
                  {workshop}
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
                Be part of adults who are learning, sharing perspectives, and
                building better ways to support adolescents.
              </p>
              <Link
                href="/public-workshops/all"
                className="inline-flex items-center justify-center bg-white hover:bg-white/90 text-primary px-5 py-2.5 rounded-md text-sm font-semibold transition-colors"
              >
                Explore Upcoming Workshops
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs & Reminder */}
      <section id="faqs" className="bg-[#FAF9F6] py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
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
                  Find a workshop that fits your needs.
                </h3>
                <p className="text-sm text-stone-700 leading-relaxed mb-6">
                  Explore upcoming sessions, check the details, and choose a
                  learning experience that works for you.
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
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <div className="bg-[#F4F5F0] rounded-2xl px-6 py-10 sm:px-10 sm:py-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <Leaf className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="font-serif font-bold text-2xl lg:text-3xl text-stone-800 mb-2 leading-tight text-balance">
                  You can learn new ways to support the teenagers in your life.
                </h2>
                <p className="text-sm text-stone-700 leading-relaxed">
                  Whether you&apos;re a parent, caregiver, or educator, CH
                  workshops offer practical opportunities to deepen your
                  understanding, build confidence, and approach adolescent
                  wellbeing with greater care.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
              <Link
                href="/public-workshops/all"
                className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-md text-sm font-semibold transition-colors"
              >
                View Upcoming Workshops
              </Link>
              <Link
                href="/about#approach"
                className="inline-flex items-center justify-center bg-white border-2 border-stone-200 text-stone-800 hover:border-primary hover:text-primary px-6 py-3 rounded-md text-sm font-semibold transition-colors"
              >
                <Leaf className="w-4 h-4 mr-2 text-primary" />
                Explore Our Approach
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
