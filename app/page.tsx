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
      text: "The ‘SAFER’ technique is amazing! I think that was my major takeaway. With this tool, I believe I will be able to solve learners’ problems with ease and from a point of knowledge.",
      author: "Teacher",
      role: "Crisis Response Readiness Training",
    },
    {
      text: "I learnt that safe spaces are not just physical spaces, and that wherever I am, I can represent the safe space. I also learnt that not all signs constitute as crisis because some can be part of their developmental stages.",
      author: "School administrator",
      role: "Crisis Response Readiness Training",
    },
    {
      text: "What I found valuable was learning how to de-escalate a panic attack and how to regulate myself first before stepping in to help.",
      author: "Teacher",
      role: "Crisis Response Readiness Training",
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
            Begins.
            <br />
            With understanding.
          </>
        }
        description="We equip parents, caregivers, and educators with the knowledge, skills, and confidence to understand adolescent wellbeing and respond with greater care."
        imageUrl="/images/hero-home.png"
        imageAlt="Adult and teenager having a meaningful conversation"
        cta={
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/institutional-training"
              className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-md font-semibold transition-colors shadow-sm"
            >
              <Landmark className="w-5 h-5 mr-2" />
              Bring CH to Your School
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
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Left Column (Takes up 5/12 columns on desktop) */}
            <div className="lg:col-span-5 pr-0 lg:pr-6">
              <h3 className="text-xs font-bold tracking-widest text-stone-600 uppercase mb-6">
                Why This Work Matters
              </h3>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-6 leading-tight font-serif text-balance">
                Adults want the best for adolescents. Many just need the right
                support to know how.
              </h2>
              <p className="text-stone-700 mb-8 leading-relaxed text-sm lg:text-base">
                Adolescence is a time of change, pressure, and unpredictable
                emotions. When adults understand more and respond with the
                right tools, adolescents feel safer, more supported, and more
                able to thrive.
              </p>

              <div className="flex items-start gap-4">
                <Leaf className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-sm text-stone-700 italic font-serif">
                  We&apos;re here to equip the adults who show up for
                  adolescents every day.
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
                    Build the knowledge, confidence, and practical skills to
                    understand your teen and respond with greater care.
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
                    Develop practical skills to recognise signs of distress,
                    respond appropriately, and create supportive learning
                    environments.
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
                    Strengthen your approach to adolescent wellbeing through
                    tailored workshops and practical, evidence-informed
                    training.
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
                    Build more understanding and supportive communities where
                    adolescents feel seen, heard, and valued.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Stats & Testimonial */}
      <section className="bg-[#e8e9e2] py-12 md:py-16">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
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
                    70+
                  </span>
                  <span className="text-xs text-stone-600 uppercase tracking-wider font-medium">
                    Participants reached
                  </span>
                </div>
                <div className="text-center flex flex-col items-center">
                  <CalendarDays className="w-9 h-9 text-primary mb-4" />
                  <span className="text-3xl lg:text-4xl font-serif font-bold text-primary mb-2">
                    6
                  </span>
                  <span className="text-xs text-stone-600 uppercase tracking-wider font-medium">
                    Workshops &amp; trainings delivered
                  </span>
                </div>
                <div className="text-center flex flex-col items-center">
                  <Landmark className="w-9 h-9 text-primary mb-4 fill-primary" />
                  <span className="text-3xl lg:text-4xl font-serif font-bold text-primary mb-2">
                    5
                  </span>
                  <span className="text-xs text-stone-600 uppercase tracking-wider font-medium">
                    Schools &amp; organizations engaged
                  </span>
                </div>
                <div className="text-center flex flex-col items-center">
                  <Star className="w-9 h-9 text-primary mb-4 fill-primary" />
                  <span className="text-3xl lg:text-4xl font-serif font-bold text-primary mb-2">
                    96%
                  </span>
                  <span className="text-xs text-stone-600 uppercase tracking-wider font-medium">
                    Participants reporting increased confidence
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
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <h3 className="text-sm font-bold tracking-widest text-stone-800 uppercase mb-2 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-stone-300"></span>
            Inside Our Workshops
            <span className="h-px w-12 bg-stone-300"></span>
          </h3>
          <Leaf className="w-5 h-5 text-primary mx-auto mb-10" />

          <div className="columns-1 gap-4 sm:columns-2 sm:gap-5 lg:columns-4 mb-10">
            {[
              {
                src: "/images/training-1.png",
                alt: "Conversations that build understanding",
                aspect: "aspect-[4/3]",
              },
              {
                src: "/images/training-2.png",
                alt: "Practical skills for everyday support",
                aspect: "aspect-square",
              },
              {
                src: "/images/training-3.png",
                alt: "Learning we can put into practice",
                aspect: "aspect-[3/4]",
              },
              {
                src: "/images/training-4.png",
                alt: "Stronger support, together",
                aspect: "aspect-[4/3]",
              },
            ].map((image) => (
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

          <Link
            href="/gallery"
            className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-md text-sm font-semibold transition-colors"
          >
            View Gallery
          </Link>
        </div>
      </section>

      {/* Call to Action Section (Split Design) */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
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
                Let&apos;s create more supportive spaces for adolescents,
                together.
              </h2>
              <p className="text-stone-700 mb-8 leading-relaxed text-sm sm:text-base max-w-lg">
                Whether you&apos;re a parent, caregiver, educator, or part of a
                school or community, CH offers practical learning experiences
                to help you better understand adolescent wellbeing and respond
                with greater care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/institutional-training"
                  className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3.5 rounded-md text-sm font-semibold transition-colors"
                >
                  <Landmark className="w-4 h-4 mr-2" />
                  Explore Workshops for Your School
                </Link>
                <Link
                  href="/public-workshops"
                  className="inline-flex items-center justify-center bg-yellow-400 hover:bg-yellow-500 text-stone-900 px-6 py-3.5 rounded-md text-sm font-semibold transition-colors"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Find Your Next Workshop
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          {/* Header with horizontal lines */}
          <div className="flex items-center justify-center mb-12">
            <div className="flex-grow h-px bg-stone-200"></div>
            <h3 className="px-6 text-sm font-bold tracking-widest text-stone-700 uppercase">
              Trusted By
            </h3>
            <div className="flex-grow h-px bg-stone-200"></div>
          </div>

          <div className="rounded-xl border border-dashed border-stone-300 bg-[#F4F5F0] px-6 py-10 text-center">
            <p className="text-sm text-stone-600">
              School and organization partners will be featured here when
              confirmed.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
