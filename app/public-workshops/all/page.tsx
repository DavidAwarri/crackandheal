import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import Link from "next/link";
import {
  Clock,
  Monitor,
  Tag,
  Leaf,
  CalendarDays,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

export default function AllWorkshops() {
  const allWorkshops = [
    {
      month: "JUN",
      day: "15",
      year: "2025",
      time: "10:00 AM – 12:30 PM",
      title: "Understanding Today’s Teenager",
      description:
        "Explore the changes, pressures, and strengths of adolescents today and what they need from the adults in their lives.",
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
    {
      month: "SEP",
      day: "21",
      year: "2025",
      time: "2:00 PM – 4:30 PM",
      title: "Trauma-Informed Parenting",
      description:
        "Understand how trauma affects teens and learn compassionate strategies to support healing and resilience.",
      platform: "Online via Zoom",
      price: "K350 per person",
      seatsLeft: 6,
    },
    {
      month: "OCT",
      day: "18",
      year: "2025",
      time: "10:00 AM – 12:30 PM",
      title: "Teen Mental Health & Self-Care",
      description:
        "Explore mental health basics and learn how to support your teen’s emotional wellbeing and self-care practices.",
      platform: "Online via Zoom",
      price: "K350 per person",
      seatsLeft: 9,
    },
    {
      month: "NOV",
      day: "08",
      year: "2025",
      time: "10:00 AM – 12:30 PM",
      title: "Navigating Difficult Conversations",
      description:
        "Learn strategies for having tough conversations about sensitive topics with honesty and respect.",
      platform: "Online via Zoom",
      price: "K350 per person",
      seatsLeft: 15,
    },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen font-sans text-stone-800">
      <Header />

      {/* Page Header */}
      <section className="bg-[#FAF9F6] py-12 lg:py-16">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/public-workshops"
            className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Workshops
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <h2 className="text-xs font-bold tracking-widest text-stone-600 uppercase mb-4">
                Public Workshops
              </h2>
              <h1 className="text-3xl lg:text-5xl font-bold text-primary mb-4 leading-tight font-serif text-balance">
                All upcoming workshops.
              </h1>
              <p className="text-stone-700 leading-relaxed text-sm lg:text-base max-w-xl">
                Browse our complete schedule of public workshops for parents,
                educators, and caregivers.
              </p>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              <Leaf className="w-5 h-5 text-primary flex-shrink-0" />
              <p className="text-stone-700 text-sm font-medium">
                {allWorkshops.length} workshops scheduled
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* All Workshops */}
      <section className="bg-white py-16 lg:py-24 border-t border-stone-100">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-5">
            {allWorkshops.map((workshop, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow p-5 sm:p-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-center">
                  {/* Date */}
                  <div className="sm:col-span-2">
                    <div className="bg-[#F4F5F0] rounded-xl py-4 px-3 text-center">
                      <p className="text-xs font-bold tracking-widest text-primary uppercase">
                        {workshop.month}
                      </p>
                      <p className="text-3xl lg:text-4xl font-serif font-bold text-stone-800 leading-tight">
                        {workshop.day}
                      </p>
                      <p className="text-xs text-stone-500">{workshop.year}</p>
                    </div>
                    <p className="flex items-center justify-center gap-2 text-xs text-stone-600 mt-3">
                      <Clock className="w-4 h-4 text-primary flex-shrink-0" />
                      {workshop.time}
                    </p>
                  </div>

                  {/* Content */}
                  <div className="sm:col-span-8 sm:px-4">
                    <h3 className="font-serif font-bold text-primary text-lg lg:text-xl mb-2 leading-snug">
                      {workshop.title}
                    </h3>
                    <p className="text-sm text-stone-600 leading-relaxed mb-4 max-w-3xl">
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
                  <div className="sm:col-span-2 flex flex-col items-center">
                    <Link
                      href="/contact"
                      className="w-full inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2.5 rounded-md text-sm font-semibold transition-colors whitespace-nowrap"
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
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#FAF9F6] py-12 lg:py-20">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#F4F5F0] px-6 py-12 sm:p-16 flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mb-6">
              <CalendarDays className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-stone-800 mb-4 leading-tight text-balance">
              Don&apos;t miss out!
            </h2>
            <p className="text-stone-700 leading-relaxed text-sm sm:text-base mb-8 max-w-2xl">
              Seats are limited to keep our workshops interactive and impactful.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/public-workshops"
                className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3.5 rounded-md text-sm font-semibold transition-colors"
              >
                View Workshop Details
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-white border-2 border-stone-200 text-stone-800 hover:border-primary hover:text-primary px-6 py-3.5 rounded-md text-sm font-semibold transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
