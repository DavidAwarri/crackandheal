import Header from "../../components/Header";
import Footer from "../../components/Footer";
import HeroSection from "../../components/HeroSection";
import Link from "next/link";
import {
  Landmark,
  Users,
  Lightbulb,
  ShieldCheck,
  MessageCircle,
  BookOpen,
  ClipboardCheck,
  SlidersHorizontal,
  HeartHandshake,
  CheckCircle,
  Calendar,
  Leaf,
  ArrowRight,
  MessagesSquare,
  Phone,
  Mail,
  MapPin,
  Quote,
} from "lucide-react";
import DownloadPlaceholder from "../../components/DownloadPlaceholder";

export default function InstitutionalTraining() {
  const whoWeServe = [
    "Primary and Secondary Schools",
    "Parents and Caregiver Networks",
    "NGOs and Community-Based Organisations",
    "Youth-Serving Organisations",
    "Faith-Based and Other Community Institutions",
  ];

  const trainingAreas = [
    {
      icon: Users,
      title: "Understanding Adolescent Wellbeing",
      desc: "Build a clearer understanding of adolescence, emotional wellbeing, common challenges, and the factors that shape young people’s experiences.",
    },
    {
      icon: Lightbulb,
      title: "Recognising Distress and Responding with Care",
      desc: "Develop awareness of signs that an adolescent may be struggling and learn how to respond with empathy, appropriate support, and sound judgement.",
    },
    {
      icon: MessageCircle,
      title: "Communication and Supportive Relationships",
      desc: "Strengthen listening, communication, and relationship-building skills to help adults navigate difficult conversations and build trust with adolescents.",
    },
    {
      icon: ShieldCheck,
      title: "Creating Supportive Environments for Adolescents",
      desc: "Reflect on everyday practices, relationships, and institutional environments that help adolescents feel safe, respected, included, and able to seek support.",
    },
  ];

  const teamGains = [
    {
      icon: BookOpen,
      title: "Greater Understanding",
      desc: "Help staff make better sense of adolescent behaviour, emotional experiences, and common wellbeing challenges.",
    },
    {
      icon: MessagesSquare,
      title: "More Confident Conversations",
      desc: "Equip staff with practical ways to listen, communicate, and approach sensitive conversations with greater care.",
    },
    {
      icon: ClipboardCheck,
      title: "Skills for Everyday Situations",
      desc: "Focus on approaches participants can practise and apply in their daily interactions with adolescents.",
    },
    {
      icon: SlidersHorizontal,
      title: "Training Relevant to Your Context",
      desc: "Shape the learning experience around your institution’s setting, participants, and identified priorities.",
    },
    {
      icon: HeartHandshake,
      title: "A Shared Approach to Support",
      desc: "Create opportunities for staff to develop a common understanding of adolescent wellbeing and how they can contribute to a more supportive environment.",
    },
  ];

  const testimonials = [
    {
      quote:
        "My training with Crack and Heal was very impactful. I learnt a lot of cases and issues I handle every day as a teacher without noticing they’re a crisis. From the training, I’ve come to understand how to identify the signs and how to handle them.",
      author: "Educator",
      school: "Crisis Response Readiness Training",
    },
    {
      quote:
        "Among the things I found valuable was crisis management. I learnt the warning signs to look out for in identification of crisis, which helped me understand how to respond appropriately.",
      author: "Class Teacher",
      school: "Crisis Response Readiness Training",
    },
    {
      quote:
        "The way the facilitators were engaging us, that’s a thumbs up. The training was made fun.",
      author: "Teacher",
      school: "Crisis Response Readiness Training",
    },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen font-sans text-stone-800">
      <Header />

      {/* Hero Section */}
      <HeroSection
        label="INSTITUTIONAL TRAINING"
        title={
          <>
            Stronger teams.
            <br />
            More supportive environments.
          </>
        }
        description="We partner with institutions and communities to equip the adults who support adolescents with practical knowledge and skills to better understand adolescent wellbeing, respond to challenges with care, and create environments where young people feel supported."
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
            <div className="flex flex-col gap-1">
              <DownloadPlaceholder
                title="Crack & Heal Training Overview"
                description="A temporary overview placeholder. The final training overview will be added when it is supplied."
                fileName="crack-and-heal-training-overview-placeholder.pdf"
                label="Download Our Training Overview"
                className="inline-flex items-center justify-center border-2 border-primary text-primary hover:bg-primary/5 px-6 py-3 rounded-md font-semibold transition-colors"
              />
            </div>
          </div>
        }
      />

      {/* Who We Serve & Training Areas */}
      <section className="bg-white py-16 lg:py-24 border-t border-stone-100">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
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
                supporting adolescent wellbeing by equipping the adults who work
                with young people.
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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <div className="bg-primary text-primary-foreground rounded-2xl px-6 py-8 sm:px-10 sm:py-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold mb-2 leading-snug text-balance">
                  Let&apos;s strengthen the support your team provides.
                </h3>
                <p className="text-primary-foreground/80 text-sm sm:text-base">
                  Begin a conversation with us about your institution, the
                  challenges your team is navigating, and the support
                  you&apos;re looking for.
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
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <h3 className="text-sm font-bold tracking-widest text-stone-800 uppercase mb-2 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-stone-300"></span>
            What Your Team Gains
            <span className="h-px w-12 bg-stone-300"></span>
          </h3>
          <Leaf className="w-5 h-5 text-primary mx-auto mb-12" />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {teamGains.map(({ icon: Icon, title, desc }, idx) => (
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
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <h3 className="text-sm font-bold tracking-widest text-stone-800 uppercase mb-2 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-stone-300"></span>
            Training in Action
            <span className="h-px w-12 bg-stone-300"></span>
          </h3>
          <Leaf className="w-5 h-5 text-primary mx-auto mb-4" />
          <p className="text-stone-700 mb-12 max-w-3xl mx-auto leading-relaxed">
            A look inside CH’s workshops, training sessions, and shared learning
            experiences.
          </p>

          <div className="columns-1 gap-4 sm:columns-2 sm:gap-5 lg:columns-3 xl:columns-5 mb-10">
            {[
              { src: "training-1", aspect: "aspect-[4/3]" },
              { src: "training-2", aspect: "aspect-square" },
              { src: "training-3", aspect: "aspect-[3/4]" },
              { src: "training-4", aspect: "aspect-[4/3]" },
              { src: "training-5", aspect: "aspect-square" },
            ].map((image, idx) => (
              <div
                key={image.src}
                className="group mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-white sm:mb-5"
              >
                <img
                  src={`/images/${image.src}.png`}
                  alt={`Training moment ${idx + 1}`}
                  className={`block w-full ${image.aspect} object-cover transition-transform duration-500 group-hover:scale-[1.03]`}
                />
              </div>
            ))}
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center justify-center border-2 border-primary text-primary hover:bg-primary/5 px-6 py-2.5 rounded-md text-sm font-semibold transition-colors"
          >
            View Gallery
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <h3 className="text-sm font-bold tracking-widest text-stone-800 uppercase mb-12 text-center flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-stone-300"></span>
            What Our Partners Say
            <span className="h-px w-12 bg-stone-300"></span>
          </h3>
          <p className="text-center text-stone-600 -mt-8 mb-10">
            Hear from the educators and organisations who have taken part in
            CH’s learning experiences.
          </p>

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
      <section id="partners" className="bg-[#FAF9F6] py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-center mb-12">
            <div className="flex-grow h-px bg-stone-200"></div>
            <h3 className="px-6 text-sm font-bold tracking-widest text-stone-700 uppercase text-center">
              Schools &amp; Organizations We&apos;ve Worked With
            </h3>
            <div className="flex-grow h-px bg-stone-200"></div>
          </div>

          <div className="rounded-xl border border-dashed border-stone-300 bg-white/70 px-6 py-10 text-center">
            <p className="text-sm text-stone-600">
              Partner names and logos will be added here.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white py-12 lg:py-20">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <div className="rounded-2xl bg-[#F4F5F0] px-6 py-12 sm:p-16 flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mb-6">
              <MessagesSquare className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-stone-800 mb-4 leading-tight text-balance max-w-2xl">
              Let&apos;s equip your team to better support adolescents.
            </h2>
            <p className="text-stone-700 leading-relaxed text-sm sm:text-base mb-8 max-w-2xl">
              While every institution experiences its own challenges, explore a
              practical, tailored learning experience that strengthens how you
              support adolescent wellbeing.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3.5 rounded-md font-semibold transition-colors"
            >
              Book a Training Consultation
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mt-10 text-sm text-stone-700">
              <a
                href="tel:+254712182521"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                +254 712 182 521
              </a>
              <a
                href="mailto:crackandheal@gmail.com"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                crackandheal@gmail.com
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
