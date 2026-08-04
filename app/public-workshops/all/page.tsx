import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import Link from "next/link";
import { Clock, MapPin, Users } from "lucide-react";

export default function AllWorkshops() {
  const allWorkshops = [
    {
      date: "JUN",
      day: "15",
      year: "2025",
      time: "10:00 AM - 12:30 PM",
      title: "Understanding Today&apos;s Teenager",
      description:
        "Explore the changes, pressures, and strengths of adolescents today and what they need from the adults in their lives.",
      platform: "Online via Zoom",
      price: "K350 per person",
      seatsLeft: 10,
    },
    {
      date: "JUL",
      day: "13",
      year: "2025",
      time: "10:00 AM - 12:30 PM",
      title: "Building Emotionally Safe Conversations",
      description:
        "Learn practical communication skills to connect with your teenager and create safe spaces for open dialogue.",
      platform: "Online via Zoom",
      price: "K350 per person",
      seatsLeft: 8,
    },
    {
      date: "AUG",
      day: "17",
      year: "2025",
      time: "10:00 AM - 12:30 PM",
      title: "Supporting Teens Through Stress & Burnout",
      description:
        "Recognize signs of stress and burnout and learn ways to support your teen&apos;s wellbeing.",
      platform: "Online via Zoom",
      price: "K350 per person",
      seatsLeft: 12,
    },
    {
      date: "SEP",
      day: "21",
      year: "2025",
      time: "2:00 PM - 4:30 PM",
      title: "Trauma-Informed Parenting",
      description:
        "Understand how trauma affects teens and learn compassionate strategies to support healing and resilience.",
      platform: "Online via Zoom",
      price: "K350 per person",
      seatsLeft: 6,
    },
    {
      date: "OCT",
      day: "18",
      year: "2025",
      time: "10:00 AM - 12:30 PM",
      title: "Teen Mental Health & Self-Care",
      description:
        "Explore mental health basics and learn how to support your teen&apos;s emotional wellbeing and self-care practices.",
      platform: "Online via Zoom",
      price: "K350 per person",
      seatsLeft: 9,
    },
    {
      date: "NOV",
      day: "08",
      year: "2025",
      time: "10:00 AM - 12:30 PM",
      title: "Navigating Difficult Conversations",
      description:
        "Learn strategies for having tough conversations about sensitive topics with honesty and respect.",
      platform: "Online via Zoom",
      price: "K350 per person",
      seatsLeft: 15,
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
                All Upcoming Workshops
              </h1>
              <p className="text-foreground/80">
                Browse our complete schedule of public workshops
              </p>
            </div>
            <Link
              href="/public-workshops"
              className="inline-flex items-center justify-center border-2 border-primary text-primary hover:bg-primary/5 px-6 py-3 rounded-lg font-semibold transition-colors whitespace-nowrap"
            >
              Back to Workshops
            </Link>
          </div>
        </div>
      </section>

      {/* All Workshops */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 lg:space-y-8">
            {allWorkshops.map((workshop, idx) => (
              <div
                key={idx}
                className="border border-muted rounded-lg overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6 md:p-8">
                  {/* Date */}
                  <div className="md:border-r border-muted">
                    <div className="text-center md:text-left">
                      <p className="text-primary font-semibold text-sm uppercase tracking-wider">
                        {workshop.date}
                      </p>
                      <p className="text-4xl md:text-5xl font-bold text-foreground">
                        {workshop.day}
                      </p>
                      <p className="text-sm text-foreground/60">
                        {workshop.year}
                      </p>
                      <p className="text-sm text-foreground/80 mt-2 flex items-center justify-center md:justify-start gap-2">
                        <Clock className="w-4 h-4" />
                        {workshop.time}
                      </p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="md:col-span-2">
                    <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3">
                      {workshop.title}
                    </h3>
                    <p className="text-foreground/80 mb-4 leading-relaxed">
                      {workshop.description}
                    </p>
                    <div className="flex flex-col gap-2 text-sm text-foreground/70">
                      <p className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {workshop.platform}
                      </p>
                      <p className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        {workshop.price}
                      </p>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex flex-col items-center justify-center gap-4">
                    <div className="text-center">
                      <p className="text-sm text-foreground/60 mb-2">
                        {workshop.seatsLeft} seats left
                      </p>
                      <button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg font-semibold transition-colors whitespace-nowrap">
                        Register Now
                      </button>
                    </div>
                  </div>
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
              Don&apos;t miss out!
            </h2>
            <p className="text-lg mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
              Seats are limited to keep our workshops interactive and impactful.
            </p>
            <Link
              href="/public-workshops"
              className="inline-flex items-center justify-center bg-primary-foreground hover:bg-primary-foreground/90 text-primary px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              View Workshop Details
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
