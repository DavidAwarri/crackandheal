import Header from "../../components/Header";
import Footer from "../../components/Footer";
import HeroSection from "../../components/HeroSection";
import Link from "next/link";
import { Clock, MapPin, Users, CheckCircle, Star } from "lucide-react";

export default function PublicWorkshops() {
  const workshops = [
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
  ];

  const whatToExpect = [
    "Practical tools you can use right away",
    "Real conversations in a safe space",
    "Evidence-informed content",
    "Supportive community",
    "Actionable takeaways",
  ];

  const testimonials = [
    {
      quote:
        "I left feeling more confident and connected. These workshops truly make a difference.",
      author: "Parent Participant",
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
        "Practical, reliable, and so helpful. I now feel less alone in this parenting journey.",
      author: "Educator",
      rating: 5,
    },
  ];

  return (
    <>
      <Header />

      {/* Hero Section */}
      <HeroSection
        label="PUBLIC WORKSHOPS"
        title="Learn. Connect."
        subtitle="Support our teenagers—together."
        description="Our public workshops are open to parents, educators, and caregivers who want practical tools and real conversations to support teenagers with confidence and compassion."
        imageUrl="/images/workshops-hero.png"
        imageAlt="Group of people in a supportive workshop setting"
        cta={
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="#upcoming"
              className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              View Upcoming Workshops
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex items-center justify-center border-2 border-primary text-primary hover:bg-primary/5 px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              How It Works
            </Link>
          </div>
        }
      />

      {/* Intro Banner */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-t border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3 md:gap-4">
            <Users className="w-6 h-6 md:w-8 md:h-8 text-primary flex-shrink-0 mt-1" />
            <p className="text-foreground/80 text-base md:text-lg leading-relaxed">
              Practical. Evidence-informed. Compassionate.
            </p>
          </div>
        </div>
      </section>

      {/* Upcoming Workshops */}
      <section id="upcoming" className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-2 text-center">
            Upcoming Workshops
          </h2>
          <p className="text-center text-foreground/80 mb-12 flex items-center justify-center gap-2">
            <span className="text-secondary">View All Workshops →</span>
            <Link
              href="/public-workshops/all"
              className="text-primary hover:underline font-semibold"
            >
              See Full Schedule
            </Link>
          </p>

          <div className="space-y-6 lg:space-y-8 mb-8">
            {workshops.map((workshop, idx) => (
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
                      <button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg font-semibold transition-colors">
                        Register Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/public-workshops/all"
              className="inline-flex items-center justify-center border-2 border-primary text-primary hover:bg-primary/5 px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              View All Workshops
            </Link>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section
        id="how-it-works"
        className="bg-muted/30 py-12 sm:py-16 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                What to Expect
              </h2>
              <div className="space-y-4">
                {whatToExpect.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <p className="text-foreground/80 text-lg leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Testimonial */}
            <div className="bg-white p-8 sm:p-10 rounded-2xl">
              <div className="mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-secondary inline-block"
                  />
                ))}
              </div>
              <p className="text-lg text-foreground font-semibold mb-6 italic">
                &quot;I left feeling more confident and connected. These
                workshops truly make a difference.&quot;
              </p>
              <p className="font-semibold text-foreground">
                — Parent Participant
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Past Workshops */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-t border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-8 text-center">
            Past Workshops Highlights
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              "Engaging sessions",
              "Meaningful conversations",
              "Practical learning",
              "Community and connection",
              "Stronger together",
            ].map((caption, idx) => (
              <div
                key={idx}
                className="relative group overflow-hidden rounded-lg"
              >
                <img
                  src={`/images/workshop-past-${idx + 1}.png`}
                  alt={caption}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                  <p className="text-white font-semibold text-center px-4">
                    {caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="#"
              className="inline-flex items-center justify-center border-2 border-primary text-primary hover:bg-primary/5 px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              View More Moments
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-muted/30 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-center">
            What Participants Say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map(({ quote, author, rating }, idx) => (
              <div key={idx} className="bg-white p-8 rounded-lg">
                <div className="mb-4 flex gap-1">
                  {[...Array(rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-secondary fill-secondary"
                    />
                  ))}
                </div>
                <p className="text-lg text-foreground font-semibold mb-4 italic">{`"${quote}"`}</p>
                <p className="font-semibold text-foreground">— {author}</p>
              </div>
            ))}
          </div>

          {/* Navigation dots - placeholder */}
          <div className="flex justify-center gap-2 mt-8">
            {[...Array(3)].map((_, i) => (
              <button
                key={i}
                className={`w-2 h-2 rounded-full transition-colors ${i === 0 ? "bg-primary" : "bg-muted"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-t border-muted">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {[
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
                a: "Yes! You can register for as many workshops as you&apos;d like. Early registration is recommended.",
              },
              {
                q: "Will I receive a certificate?",
                a: "Yes, participants receive a certificate of completion after attending the workshop.",
              },
            ].map(({ q, a }, idx) => (
              <details
                key={idx}
                className="group bg-muted/30 px-6 py-4 rounded-lg cursor-pointer"
              >
                <summary className="font-semibold text-foreground flex justify-between items-center">
                  {q}
                  <span className="text-primary group-open:rotate-180 transition-transform">
                    +
                  </span>
                </summary>
                <p className="text-foreground/80 mt-4 leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-t border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary text-primary-foreground rounded-2xl p-8 sm:p-12 text-center">
            <div className="flex items-center justify-center mb-6">
              <Users className="w-10 h-10" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">
              Join a community that supports you.
            </h2>
            <p className="text-lg mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
              Spaces to learn, share, and grow—together.
            </p>
            <Link
              href="/public-workshops/all"
              className="inline-flex items-center justify-center bg-primary-foreground hover:bg-primary-foreground/90 text-primary px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              View Upcoming Workshops
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
