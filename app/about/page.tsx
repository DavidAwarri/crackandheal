import Header from "../../components/Header";
import Footer from "../../components/Footer";
import HeroSection from "../../components/HeroSection";
import { Heart, Users, Zap } from "lucide-react";

export default function About() {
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
    <>
      <Header />

      {/* Hero Section */}
      <HeroSection
        label="ABOUT US"
        title="Our story."
        subtitle="Our purpose."
        description="Crack and Heal was founded to create safe, supportive spaces where adults can gain the knowledge, skills, and confidence they need to support teenagers through life's challenges."
        imageUrl="/images/about-hero.png"
        imageAlt="Team of facilitators in a supportive meeting"
      />

      {/* Our Story Section */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-t border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-8 text-center">
            Our Story
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <img
              src="/images/story-plant.png"
              alt="Plant growing in hands"
              className="w-full h-full object-cover rounded-2xl"
            />

            <div className="space-y-6">
              <p className="text-foreground/80 leading-relaxed">
                The teenage years are a time of change, pressure, and big
                emotions. When adults understand more and respond with the right
                tools, teenagers feel safer, more supported, and more able to
                thrive.
              </p>

              <p className="text-foreground/80 leading-relaxed">
                Crack and Heal was born from a simple belief: adults deserve
                support too. Parents, teachers, and school leaders are often
                doing their best, yet many feel uncertain about how to navigate
                the challenges teenagers face today.
              </p>

              <p className="font-semibold text-primary text-lg">
                We exist to change that.
              </p>

              <p className="text-foreground/80 leading-relaxed">
                We walk alongside the adults who show up for teenagers every
                day—equipping them with practical, evidence-informed tools that
                make a difference in relationships, classrooms, and communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-muted/30 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            {/* Mission */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Users className="w-8 h-8 text-primary flex-shrink-0" />
                <h3 className="text-sm font-semibold text-primary uppercase tracking-wide">
                  Our Mission
                </h3>
              </div>
              <p className="text-foreground/80 leading-relaxed">
                To equip parents, teachers, and schools with practical,
                evidence-informed tools to understand and support teenage
                emotional and mental wellbeing.
              </p>
            </div>

            {/* Values */}
            <div>
              <h3 className="text-sm font-semibold text-primary uppercase tracking-wide mb-6">
                Our Values
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    icon: Heart,
                    label: "Compassion",
                    desc: "We lead with empathy and understanding",
                  },
                  {
                    icon: Users,
                    label: "Empowerment",
                    desc: "We build confidence in adults",
                  },
                  {
                    icon: Zap,
                    label: "Integrity",
                    desc: "We are honest and reliable",
                  },
                  {
                    icon: Heart,
                    label: "Collaboration",
                    desc: "We believe in working together",
                  },
                ].map(({ icon: Icon, label, desc }, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-lg">
                    <Icon className="w-5 h-5 text-primary mb-2" />
                    <p className="font-semibold text-sm text-foreground">
                      {label}
                    </p>
                    <p className="text-xs text-foreground/60">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-8 text-center">
            Our Approach
          </h2>
          <p className="text-center text-foreground/80 mb-12 max-w-3xl mx-auto leading-relaxed">
            Everything we do is guided by research, shaped by experience, and
            grounded in compassion.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                title: "Evidence-Informed",
                desc: "We use proven research and best practices to inform our trainings and workshops.",
              },
              {
                title: "Trauma-Informed",
                desc: "We create safe, respectful spaces where everyone feels seen and valued.",
              },
              {
                title: "Conversation-Based",
                desc: "We believe meaningful change happens through open dialogue and reflection.",
              },
              {
                title: "Practical & Relevant",
                desc: "We focus on real-life strategies that can be applied immediately in homes and schools.",
              },
              {
                title: "Collaborative",
                desc: "We partner with families, educators, schools, and communities to create testing impact.",
              },
            ].map(({ title, desc }, idx) => (
              <div key={idx} className="bg-muted/30 p-6 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-foreground/70">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="bg-muted/30 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-center">
            Meet the People Behind Crack and Heal
          </h2>
          <p className="text-center text-foreground/80 mb-12 max-w-3xl mx-auto">
            Our facilitators bring professional expertise, lived experience, and
            a deep passion for supporting teenagers.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <img
                  src={`/images/team-${idx + 1}.png`}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="font-bold text-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm font-semibold text-primary mb-1">
                    {member.role}
                  </p>
                  <p className="text-xs text-foreground/60 mb-3">
                    {member.bio}
                  </p>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {member.description}
                  </p>
                </div>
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
              Ready to get started?
            </h2>
            <p className="text-lg mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
              Join us in creating safer, healthier spaces for teenagers and the
              adults who support them.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
