import Header from "../../components/Header";
import Footer from "../../components/Footer";
import HeroSection from "../../components/HeroSection";
import Link from "next/link";
import {
  Heart,
  Users,
  ShieldCheck,
  Handshake,
  BookOpen,
  MessageCircle,
  Lightbulb,
  Leaf,
  Landmark,
} from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Heart,
      label: "Compassion",
      desc: "We lead with empathy and understanding.",
    },
    {
      icon: Users,
      label: "Empowerment",
      desc: "We build confidence in adults.",
    },
    {
      icon: ShieldCheck,
      label: "Integrity",
      desc: "We are honest and reliable.",
    },
    {
      icon: Handshake,
      label: "Collaboration",
      desc: "We believe in working together.",
    },
  ];

  const approach = [
    {
      icon: BookOpen,
      title: "Evidence-Informed",
      desc: "We use proven research and best practices to inform our trainings and workshops.",
    },
    {
      icon: ShieldCheck,
      title: "Trauma-Informed",
      desc: "We create safe, respectful spaces where everyone feels seen and valued.",
    },
    {
      icon: MessageCircle,
      title: "Conversation-Based",
      desc: "We believe meaningful change happens through open dialogue and reflection.",
    },
    {
      icon: Lightbulb,
      title: "Practical & Relevant",
      desc: "We focus on real-life strategies that can be applied immediately in homes and schools.",
    },
    {
      icon: Users,
      title: "Collaborative",
      desc: "We partner with families, educators, schools, and communities to create lasting impact.",
    },
  ];

  const team = [
    {
      name: "Tawali M.",
      role: "Founder & Lead Facilitator",
      bio: "Psychologist | Mental Health Advocate",
      description:
        "Tawali is passionate about adolescent wellbeing and creating supportive environments where young people and the adults in their lives can thrive.",
    },
    {
      name: "Esther K.",
      role: "Facilitator & Trainer",
      bio: "Counsellor | Trainer",
      description:
        "Esther specializes in communication, relationship building, and emotional wellbeing in schools and families.",
    },
    {
      name: "Brian O.",
      role: "Facilitator & Trainer",
      bio: "Social Worker | Trainer",
      description:
        "Brian brings expertise in youth support, safeguarding, and community development.",
    },
    {
      name: "Mwiya S.",
      role: "Facilitator & Trainer",
      bio: "Educator | Youth Mentor",
      description:
        "Mwiya is an educator and mentor who is committed to empowering adults to support teenagers with understanding and confidence.",
    },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen font-sans text-stone-800">
      <Header />

      {/* Hero Section */}
      <HeroSection
        label="ABOUT US"
        title={
          <>
            Our story.
            <br />
            Our purpose.
          </>
        }
        description="Crack and Heal was founded to create safe, supportive spaces where adults can gain the knowledge, skills, and confidence they need to support teenagers through life's challenges."
        imageUrl="/images/about-hero.png"
        imageAlt="Team of facilitators in a supportive meeting"
      >
        <div className="flex items-center gap-3">
          <Leaf className="w-5 h-5 text-primary flex-shrink-0" />
          <p className="text-stone-700 text-sm font-medium">
            Supporting the adults who support teenagers.
          </p>
        </div>
      </HeroSection>

      {/* Our Story Section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <img
              src="/images/story-plant.png"
              alt="Plant growing in hands"
              className="w-full h-full max-h-[480px] object-cover rounded-2xl"
            />

            <div>
              <h3 className="text-xs font-bold tracking-widest text-stone-600 uppercase mb-6">
                Our Story
              </h3>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-6 leading-tight font-serif text-balance">
                Adults deserve support too.
              </h2>

              <div className="space-y-6">
                <p className="text-stone-700 leading-relaxed text-sm lg:text-base">
                  The teenage years are a time of change, pressure, and big
                  emotions. When adults understand more and respond with the
                  right tools, teenagers feel safer, more supported, and more
                  able to thrive.
                </p>

                <p className="text-stone-700 leading-relaxed text-sm lg:text-base">
                  Crack and Heal was born from a simple belief: parents,
                  teachers, and school leaders are often doing their best, yet
                  many feel uncertain about how to navigate the challenges
                  teenagers face today.
                </p>

                <div className="flex items-start gap-4 pt-2">
                  <Leaf className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <p className="text-lg text-primary italic font-serif">
                    We exist to change that.
                  </p>
                </div>

                <p className="text-stone-700 leading-relaxed text-sm lg:text-base">
                  We walk alongside the adults who show up for teenagers every
                  day—equipping them with practical, evidence-informed tools
                  that make a difference in relationships, classrooms, and
                  communities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-[#FAF9F6] py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Mission */}
            <div className="lg:col-span-5 pr-0 lg:pr-6">
              <h3 className="text-xs font-bold tracking-widest text-stone-600 uppercase mb-6">
                Our Mission
              </h3>
              <div className="w-20 h-20 bg-[#F1F2EC] rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-primary mb-6 leading-tight font-serif text-balance">
                Equipping the people who shape teenagers' lives.
              </h2>
              <p className="text-stone-700 leading-relaxed text-sm lg:text-base">
                To equip parents, teachers, and schools with practical,
                evidence-informed tools to understand and support teenage
                emotional and mental wellbeing.
              </p>
            </div>

            {/* Values */}
            <div className="lg:col-span-7 lg:pl-8">
              <h3 className="text-xs font-bold tracking-widest text-stone-600 uppercase mb-8">
                Our Values
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {values.map(({ icon: Icon, label, desc }, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-6 rounded-xl shadow-sm border border-stone-100"
                  >
                    <div className="w-14 h-14 bg-[#F1F2EC] rounded-full flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="font-bold text-primary font-serif text-lg mb-2">
                      {label}
                    </h4>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-sm font-bold tracking-widest text-stone-800 uppercase mb-2 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-stone-300"></span>
            Our Approach
            <span className="h-px w-12 bg-stone-300"></span>
          </h3>
          <Leaf className="w-5 h-5 text-primary mx-auto mb-6" />
          <p className="text-center text-stone-700 mb-12 max-w-3xl mx-auto leading-relaxed">
            Everything we do is guided by research, shaped by experience, and
            grounded in compassion.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {approach.map(({ icon: Icon, title, desc }, idx) => (
              <div
                key={idx}
                className="bg-[#F4F5F0] p-6 rounded-xl border border-stone-100"
              >
                <div className="w-12 h-12 bg-[#F1F2EC] rounded-full flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h4 className="font-bold text-primary font-serif text-lg mb-2 leading-snug">
                  {title}
                </h4>
                <p className="text-sm text-stone-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="bg-[#e8e9e2] py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-sm font-bold tracking-widest text-stone-800 uppercase mb-2 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-stone-300"></span>
            Meet the Team
            <span className="h-px w-12 bg-stone-300"></span>
          </h3>
          <Leaf className="w-5 h-5 text-primary mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4 text-center font-serif text-balance">
            The people behind Crack and Heal
          </h2>
          <p className="text-center text-stone-700 mb-12 max-w-3xl mx-auto leading-relaxed">
            Our facilitators bring professional expertise, lived experience, and
            a deep passion for supporting teenagers.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-md transition-shadow"
              >
                <img
                  src={`/images/team-${idx + 1}.png`}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h4 className="font-bold text-primary font-serif text-lg mb-1">
                    {member.name}
                  </h4>
                  <p className="text-sm font-semibold text-stone-700 mb-1">
                    {member.role}
                  </p>
                  <p className="text-xs text-stone-500 uppercase tracking-wide mb-3">
                    {member.bio}
                  </p>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section (Split Design) */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row overflow-hidden rounded-2xl bg-[#F4F5F0]">
            {/* Image Side */}
            <div className="lg:w-[45%] h-64 sm:h-80 lg:h-auto">
              <img
                src="/images/why-matters.png"
                alt="Adults supporting a teenager"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content Side */}
            <div className="lg:w-[55%] p-10 sm:p-14 lg:p-16 flex flex-col justify-center">
              <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mb-6">
                <Leaf className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-stone-800 mb-4 leading-tight">
                Ready to get started?
              </h2>
              <p className="text-stone-700 mb-8 leading-relaxed text-sm sm:text-base max-w-lg">
                Join us in creating safer, healthier spaces for teenagers and
                the adults who support them. Whether you're a parent, teacher,
                or school leader, you don't have to navigate this alone.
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

      <Footer />
    </div>
  );
}
