import Header from "../../components/Header";
import Footer from "../../components/Footer";
import HeroSection from "../../components/HeroSection";
import Link from "next/link";
import {
  BookOpen,
  Users,
  Building2,
  ShieldCheck,
  Heart,
  CheckCircle,
} from "lucide-react";

export default function InstitutionalTraining() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <HeroSection
        label="INSTITUTIONAL TRAINING"
        title="Stronger systems."
        subtitle="Healthier communities."
        description="We partner with schools and organizations to build the knowledge, skills, and systems needed to support teenage emotional wellbeing and create safe, supportive environments."
        imageUrl="/images/training-hero.png"
        imageAlt="Professional facilitator leading a workshop"
        cta={
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Book a Training Consultation
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border-2 border-primary text-primary hover:bg-primary/5 px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Download Our Overview
            </Link>
          </div>
        }
      />

      {/* Who We Serve */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-t border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left - List */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-8">
                Who We Serve
              </h2>
              <p className="text-foreground/80 mb-6 leading-relaxed">
                Our trainings are designed for institutions committed to
                supporting the emotional wellbeing of teenagers.
              </p>
              <ul className="space-y-4">
                {[
                  "Schools (Primary & Secondary)",
                  "School Districts",
                  "NGOs & Community Organizations",
                  "Faith-Based Organizations",
                  "Youth-Serving Institutions",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right - Training Areas */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-8">
                Our Training Areas
              </h2>
              <p className="text-foreground/80 mb-6 leading-relaxed">
                We offer practical, evidence-informed trainings tailored to your
                team&apos;s needs.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: Heart,
                    title: "Teenage Emotional Wellbeing",
                    desc: "Understanding and supporting teens' mental and emotional health.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Recognizing & Responding to Distress",
                    desc: "Identifying signs of stress and responding with care and confidence.",
                  },
                  {
                    icon: Users,
                    title: "Crisis Response Training",
                    desc: "Building systems for crisis prevention and response.",
                  },
                  {
                    icon: BookOpen,
                    title: "Trauma-Informed Practice",
                    desc: "Applying trauma-informed principles in school and organizational settings.",
                  },
                ].map(({ icon: Icon, title, desc }, idx) => (
                  <div key={idx} className="bg-muted/30 p-4 rounded-lg">
                    <Icon className="w-6 h-6 text-primary mb-3" />
                    <h3 className="font-semibold text-sm text-foreground mb-2">
                      {title}
                    </h3>
                    <p className="text-xs text-foreground/70">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key CTA Banner */}
      <section className="bg-primary text-primary-foreground py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 md:gap-8 flex-col md:flex-row">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-2">
                Let&apos;s build a stronger, more supportive environment for our
                teens—together.
              </h3>
              <p className="text-primary-foreground/90">
                We&apos;ll work with you to understand your needs and create a
                training that fits your goals.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-primary-foreground hover:bg-primary-foreground/90 text-primary px-6 py-3 rounded-lg font-semibold transition-colors whitespace-nowrap"
            >
              Book a Training Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Why Partner Section */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-t border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-center">
            Why Partner with Crack and Heal?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: BookOpen,
                title: "Evidence-Informed",
                desc: "Our trainings are grounded in research and best practices.",
              },
              {
                icon: Users,
                title: "Experienced Facilitators",
                desc: "Our team brings professional expertise and real-world experience.",
              },
              {
                icon: CheckCircle,
                title: "Practical & Applicable",
                desc: "Tools and strategies your team can use immediately in real settings.",
              },
              {
                icon: Heart,
                title: "Customizable",
                desc: "We tailor each training to your contact, challenges, and goals.",
              },
              {
                icon: ShieldCheck,
                title: "Ongoing Support",
                desc: "We don't just train—we partner with you for lasting impact.",
              },
              {
                icon: Building2,
                title: "Collaborative Approach",
                desc: "We work closely with your leadership and teams throughout.",
              },
            ].map(({ icon: Icon, title, desc }, idx) => (
              <div key={idx} className="bg-muted/30 p-8 rounded-lg text-center">
                <Icon className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-foreground mb-3">{title}</h3>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training in Action */}
      <section className="bg-muted/30 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-8 text-center">
            Training in Action
          </h2>
          <p className="text-center text-foreground/80 mb-12 max-w-3xl mx-auto">
            Moments from our workshops and trainings.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              "training-1",
              "training-2",
              "training-3",
              "training-4",
              "training-5",
            ].map((img, idx) => (
              <img
                key={idx}
                src={`/images/${img}.png`}
                alt={`Training moment ${idx + 1}`}
                className="w-full h-48 object-cover rounded-lg"
              />
            ))}
          </div>
          <div className="text-center mt-6">
            <Link
              href="#"
              className="inline-flex items-center justify-center border-2 border-primary text-primary hover:bg-primary/5 px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              See More Moments
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-center">
            What Our Partners Say
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                quote:
                  "The training was practical, relevant, and empowering. Our staff felt more equipped and confident to support our students.",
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
                  "One of the best professional trainings we had. Engaging, informative, and immediately applicable.",
                author: "Program Manager",
                school: "Youth Empowerment Foundation",
              },
            ].map(({ quote, author, school }, idx) => (
              <div key={idx} className="bg-muted/30 p-8 rounded-lg">
                <p className="text-lg font-semibold text-foreground mb-4 italic">{`"${quote}"`}</p>
                <p className="font-semibold text-foreground mb-1">— {author}</p>
                <p className="text-sm text-foreground/60">{school}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logos Section */}
      <section className="bg-muted/30 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-12 text-center">
            Schools & Organizations We&apos;ve Worked With
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-8">
            {[
              "LUSAKA INTERNATIONAL COMMUNITY SCHOOL",
              "TEACH FOR ZAMBIA",
              "World Vision ZAMBIA",
              "ZAMBIA RED CROSS SOCIETY",
              "YOUNG WOMEN CHRISTIAN ASSOCIATION OF ZAMBIA",
              "LUSAKA DISTRICT EDUCATION BOARD",
            ].map((org, idx) => (
              <div
                key={idx}
                className="h-16 md:h-20 bg-white rounded-lg flex items-center justify-center px-4 text-xs md:text-sm font-semibold text-foreground/60 text-center"
              >
                {org}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-t border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary text-primary-foreground rounded-2xl p-8 sm:p-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">
              Ready to strengthen your team and support your students?
            </h2>
            <p className="text-lg mb-8 text-primary-foreground/90 max-w-2xl mx-auto leading-relaxed">
              Let&apos;s start a conversation about how we can partner with your
              institution.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-primary-foreground hover:bg-primary-foreground/90 text-primary px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Book a Training Consultation
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
