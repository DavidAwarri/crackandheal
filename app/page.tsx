"use client"

import { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import Link from "next/link";
import {
  Shield,
  Leaf,
  Users,
  GraduationCap,
  Landmark,
  Heart,
  Star,
  CalendarDays,
} from "lucide-react";

export default function Home() {

  const [activeQuote, setActiveQuote] = useState(0);

  const quotes = [
    {
      text: "The training was practical, relatable, and deeply impactful. Our teachers left feeling equipped and empowered.",
      author: "Guidance Counselor",
      role: "High School",
    },
    {
      text: "A truly transformative experience for our staff. We now have a shared language to support our students more effectively.",
      author: "School Principal",
      role: "Middle School",
    },
    {
      text: "The tools provided are simple yet profoundly effective. I feel much more confident in my interactions with teenagers.",
      author: "Lead Educator",
      role: "Community Center",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveQuote((prev) => (prev + 1) % quotes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [quotes.length]);

  return (
    <div className="bg-[#FAF9F6] min-h-screen font-sans text-stone-800">
      <Header />

      {/* Hero Section */}
      <HeroSection
        title={
          <>
            Better support.
            <br />
            Stronger relationships.
            <br />
            Healthier teenagers.
          </>
        }
        description="We equip parents, teachers, and schools with practical, evidence-informed tools to understand and support teenage emotional wellbeing."
        imageUrl="/images/hero-home.png"
        imageAlt="Adult and teenager having a meaningful conversation"
        cta={
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/institutional-training"
              className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-md font-semibold transition-colors shadow-sm"
            >
              <Landmark className="w-5 h-5 mr-2" />
              Bring a Workshop to Your School
            </Link>
            <Link
              href="/public-workshops"
              className="inline-flex items-center justify-center bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 rounded-md font-semibold transition-colors shadow-sm"
            >
              <Users className="w-5 h-5 mr-2" />
              View Upcoming Workshops
            </Link>
          </div>
        }
      >
        <div className="flex items-center gap-3">
          <Shield className="w-5 h-5 text-primary flex-shrink-0" />
          <p className="text-stone-700 text-sm font-medium">
            Evidence-informed. Practical. Compassionate.
          </p>
        </div>
      </HeroSection>

      {/* Why This Work Matters & We Work With */}
      <section className="bg-[#FAF9F6] py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Left Column (Takes up 5/12 columns on desktop) */}
            <div className="lg:col-span-5 pr-0 lg:pr-6">
              <h3 className="text-xs font-bold tracking-widest text-stone-600 uppercase mb-6">
                Why This Work Matters
              </h3>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-6 leading-tight font-serif text-balance">
                Adults want the best for teenagers—many just need the right
                support to know how.
              </h2>
              <p className="text-stone-700 mb-8 leading-relaxed text-sm lg:text-base">
                Adolescence is a time of change, pressure, and big emotions.
                When adults understand more and respond with the right tools,
                teenagers feel safer, more supported, and more able to thrive.
              </p>

              <div className="flex items-start gap-4">
                <Leaf className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-sm text-stone-700 italic font-serif">
                  We're here to walk alongside the adults who show up for
                  teenagers every day.
                </p>
              </div>
            </div>

            {/* Right Column (Takes up 7/12 columns on desktop) */}
            <div className="lg:col-span-7 lg:pl-8">
              <h3 className="text-xs font-bold tracking-widest text-stone-600 uppercase mb-8">
                We Work With
              </h3>

              {/* 4-column layout with vertical dividers on desktop, horizontal on mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-stone-200">
                {/* Parents & Caregivers */}
                <div className="flex flex-col items-center px-2 py-8 sm:py-4 lg:py-0 text-center">
                  <div className="w-20 h-20 bg-[#F1F2EC] rounded-full flex items-center justify-center mb-6">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="font-bold text-primary font-serif text-lg mb-3 leading-snug">
                    Parents &<br />
                    Caregivers
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed px-2">
                    Gain confidence and practical skills to support your teen
                    with understanding and love.
                  </p>
                </div>

                {/* Teachers & Educators */}
                <div className="flex flex-col items-center px-2 py-8 sm:py-4 lg:py-0 text-center">
                  <div className="w-20 h-20 bg-[#F1F2EC] rounded-full flex items-center justify-center mb-6">
                    <GraduationCap className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="font-bold text-primary font-serif text-lg mb-3 leading-snug">
                    Teachers &<br />
                    Educators
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed px-2">
                    Learn strategies to create emotionally safe classrooms and
                    support student wellbeing.
                  </p>
                </div>

                {/* Schools & Organizations */}
                <div className="flex flex-col items-center px-2 py-8 sm:py-4 lg:py-0 text-center">
                  <div className="w-20 h-20 bg-[#F1F2EC] rounded-full flex items-center justify-center mb-6">
                    <Landmark className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="font-bold text-primary font-serif text-lg mb-3 leading-snug">
                    Schools &<br />
                    Organizations
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed px-2">
                    Strengthen your systems with tailored trainings and
                    workshops.
                  </p>
                </div>

                {/* Communities */}
                <div className="flex flex-col items-center px-2 py-8 sm:py-4 lg:py-0 text-center">
                  <div className="w-20 h-20 bg-[#F1F2EC] rounded-full flex items-center justify-center mb-6">
                    <Heart className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="font-bold text-primary font-serif text-lg mb-3 leading-snug">
                    Communities
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed px-2 lg:mt-6">
                    Build compassionate communities where teenagers feel seen,
                    heard, and valued.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Stats & Testimonial */}
      <section className="bg-[#e8e9e2] py-12 md:py-16">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 items-center lg:items-stretch">
            {/* Left Side: Title and Stats */}
            <div className="lg:w-2/3 flex flex-col justify-center">
              <h3 className="text-xs sm:text-sm font-bold tracking-widest text-stone-700 uppercase mb-8 lg:mb-10 text-center lg:text-left">
                Trusted by Schools,
                <br className="hidden lg:block" />
                Educators & Families
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
                <div className="text-center flex flex-col items-center">
                  <Users className="w-9 h-9 text-primary mb-4 fill-primary" />
                  <span className="text-3xl lg:text-4xl font-serif font-bold text-primary mb-2">
                    350+
                  </span>
                  <span className="text-xs text-stone-600 uppercase tracking-wider font-medium">
                    Participants
                    <br />
                    Reached
                  </span>
                </div>
                <div className="text-center flex flex-col items-center">
                  <Landmark className="w-9 h-9 text-primary mb-4 fill-primary" />
                  <span className="text-3xl lg:text-4xl font-serif font-bold text-primary mb-2">
                    12+
                  </span>
                  <span className="text-xs text-stone-600 uppercase tracking-wider font-medium">
                    Schools & Organizations
                    <br />
                    Partnered
                  </span>
                </div>
                <div className="text-center flex flex-col items-center">
                  <CalendarDays className="w-9 h-9 text-primary mb-4" />
                  <span className="text-3xl lg:text-4xl font-serif font-bold text-primary mb-2">
                    20+
                  </span>
                  <span className="text-xs text-stone-600 uppercase tracking-wider font-medium">
                    Workshops & Trainings
                    <br />
                    Delivered
                  </span>
                </div>
                <div className="text-center flex flex-col items-center">
                  <Star className="w-9 h-9 text-primary mb-4 fill-primary" />
                  <span className="text-3xl lg:text-4xl font-serif font-bold text-primary mb-2">
                    96%
                  </span>
                  <span className="text-xs text-stone-600 uppercase tracking-wider font-medium">
                    Felt More Confident
                    <br />
                    Supporting Teens
                  </span>
                </div>
              </div>
            </div>

            {/* Right Side: Testimonial Carousel */}
            <div className="lg:w-1/3 w-full flex items-center">
              <div className="bg-white p-8 sm:p-10 rounded-xl shadow-sm border border-stone-100 relative w-full h-full flex flex-col justify-center min-h-[250px]">
                {/* Quote Icon */}
                <div className="absolute top-8 left-8 text-primary font-serif text-5xl leading-none">
                  “
                </div>

                <div className="relative z-10 pl-6 mt-4 flex-grow flex flex-col justify-between">
                  <div className="transition-opacity duration-500 ease-in-out">
                    <p className="text-stone-800 text-sm sm:text-base leading-relaxed mb-6 font-medium">
                      {quotes[activeQuote].text}
                    </p>
                    <div>
                      <p className="text-xs font-bold text-stone-800">
                        - {quotes[activeQuote].author},
                      </p>
                      <p className="text-xs text-stone-500">
                        {quotes[activeQuote].role}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Carousel Dots */}
                <div className="flex justify-center gap-2 mt-8">
                  {quotes.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveQuote(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        activeQuote === index
                          ? "bg-primary"
                          : "bg-stone-300 hover:bg-stone-400"
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inside Our Workshops Gallery */}
      <section className="py-20 text-center">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-sm font-bold tracking-widest text-stone-800 uppercase mb-2 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-stone-300"></span>
            Inside Our Workshops
            <span className="h-px w-12 bg-stone-300"></span>
          </h3>
          <Leaf className="w-5 h-5 text-primary mx-auto mb-10" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            <div>
              <img
                src="/images/training-1.png"
                alt="Real conversations"
                className="w-full h-48 object-cover rounded-xl mb-4"
              />
              <p className="font-semibold text-primary">Real conversations.</p>
            </div>
            <div>
              <img
                src="/images/training-2.png"
                alt="Practical learning"
                className="w-full h-48 object-cover rounded-xl mb-4"
              />
              <p className="font-semibold text-primary">Practical learning.</p>
            </div>
            <div>
              <img
                src="/images/training-3.png"
                alt="Lasting impact"
                className="w-full h-48 object-cover rounded-xl mb-4"
              />
              <p className="font-semibold text-primary">Lasting impact.</p>
            </div>
            <div>
              <img
                src="/images/training-4.png"
                alt="Stronger communities"
                className="w-full h-48 object-cover rounded-xl mb-4"
              />
              <p className="font-semibold text-primary">
                Stronger communities.
              </p>
            </div>
          </div>

          <Link
            href="#"
            className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-md text-sm font-semibold transition-colors"
          >
            View More Moments
          </Link>
        </div>
      </section>

      {/* Call to Action Section (Split Design) */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row overflow-hidden rounded-2xl bg-[#F4F5F0]">
            {/* Image Side */}
            <div className="lg:w-[45%] h-64 sm:h-80 lg:h-auto">
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1000&q=80"
                alt="Hands stacked together in support"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content Side */}
            <div className="lg:w-[55%] p-10 sm:p-14 lg:p-16 flex flex-col justify-center">
              <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mb-6">
                <Leaf className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-stone-800 mb-4 leading-tight">
                Let's create safer, healthier spaces for teenagers—together.
              </h2>
              <p className="text-stone-700 mb-8 leading-relaxed text-sm sm:text-base max-w-lg">
                Whether you're a parent, teacher, school leader, or community
                member, you don't have to navigate this alone. We're here to
                support you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/institutional-training"
                  className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3.5 rounded-md text-sm font-semibold transition-colors"
                >
                  <Landmark className="w-4 h-4 mr-2" />
                  Bring a Workshop to Your School
                </Link>
                <Link
                  href="/public-workshops"
                  className="inline-flex items-center justify-center bg-yellow-400 hover:bg-yellow-500 text-stone-900 px-6 py-3.5 rounded-md text-sm font-semibold transition-colors"
                >
                  <Users className="w-4 h-4 mr-2" />
                  View Upcoming Workshops
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header with horizontal lines */}
          <div className="flex items-center justify-center mb-12">
            <div className="flex-grow h-px bg-stone-200"></div>
            <h3 className="px-6 text-sm font-bold tracking-widest text-stone-700 uppercase">
              Trusted By
            </h3>
            <div className="flex-grow h-px bg-stone-200"></div>
          </div>

          {/* Logos Grid (Images Only) */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 sm:gap-12 items-center justify-items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-300">
            <img
              src="https://cdn.simpleicons.org/bluesky/333333"
              alt="Bluesky Logo"
              className="h-8 md:h-10 object-contain"
            />
            <img
              src="https://cdn.simpleicons.org/google/333333"
              alt="Google Logo"
              className="h-8 md:h-10 object-contain"
            />
            <img
              src="https://cdn.simpleicons.org/toyota/333333"
              alt="Toyota Logo"
              className="h-10 md:h-12 object-contain"
            />
            <img
              src="https://cdn.simpleicons.org/intel/333333"
              alt="Intel Logo"
              className="h-10 md:h-12 object-contain"
            />
            <img
              src="https://cdn.simpleicons.org/cisco/333333"
              alt="Cisco Logo"
              className="h-8 md:h-10 object-contain"
            />
            <img
              src="https://cdn.simpleicons.org/appstore/333333"
              alt="App Store Logo"
              className="h-10 md:h-12 object-contain"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
