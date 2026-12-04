import Header from "../../components/Header";
import Footer from "../../components/Footer";
import HeroSection from "../../components/HeroSection";
import Link from "next/link";
import {
  Heart,
  Users,
  ShieldCheck,
  Handshake,
  MessageCircle,
  Lightbulb,
  Leaf,
  Landmark,
} from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Heart,
      label: "Empathy",
      desc: "We seek to understand people’s experiences with curiosity and compassion, responding without rushing to judgment.",
    },
    {
      icon: Users,
      label: "Empowerment",
      desc: "We help adults build the knowledge, skills, and confidence to respond to adolescent wellbeing with greater understanding and care.",
    },
    {
      icon: Handshake,
      label: "Inclusion",
      desc: "We value different backgrounds, perspectives, and experiences, working to make our learning spaces welcoming and accessible.",
    },
    {
      icon: ShieldCheck,
      label: "Confidentiality",
      desc: "We handle personal information and shared experiences with care, respecting privacy and the boundaries of trust.",
    },
  ];

  const approach = [
    {
      icon: ShieldCheck,
      title: "Trauma-Informed",
      desc: "We consider how adversity and difficult experiences can affect people, prioritising safety, trust, choice, and respectful engagement.",
    },
    {
      icon: MessageCircle,
      title: "Conversation-Based",
      desc: "We create opportunities for open dialogue, reflection, and shared learning, recognising that meaningful understanding grows when people can engage honestly.",
    },
    {
      icon: Lightbulb,
      title: "Practical & Relevant",
      desc: "We focus on usable strategies that adults can apply in everyday interactions, relationships, classrooms, and caregiving situations.",
    },
    {
      icon: Users,
      title: "Collaborative",
      desc: "We work with parents, caregivers, educators, schools, and community partners to strengthen the support available to adolescents.",
    },
  ];

  const team = [
    {
      name: "Esther Wekoto",
      role: "Founder & Executive Director",
      bio: "Adolescent Wellbeing Advocate | Trauma-Informed Care",
      description:
        "Esther founded Crack & Heal to help equip the adults around adolescents with the understanding and practical skills to respond to their wellbeing with greater care. She leads CH’s strategic direction, program development, and partnerships, drawing on her background in criminal justice studies, psychology, and trauma-informed care.",
    },
    {
      name: "Neema Mtawali",
      role: "Lead Program Facilitator",
      bio: "Program Facilitation | Counselor",
      description:
        "Neema supports the development and delivery of CH’s learning experiences, helping translate key concepts about adolescent wellbeing into engaging, practical conversations and activities for adults.",
    },
    {
      name: "Fiona Omondi",
      role: "Licensed Psychologist",
      bio: "Psychological Practice | Training",
      description:
        "Fiona brings psychological expertise to CH’s educational work, contributing professional insight to workshops and training on adolescent wellbeing and emotional distress. She also facilitates therapy independently through her professional practice.",
    },
    {
      name: "David Awarri",
      role: "Digital & Technical Support",
      bio: "Website Support | Digital Operations",
      description:
        "David supports Crack & Heal’s digital presence by helping maintain and improve its website and providing technical assistance that supports the initiative’s day-to-day operations.",
    },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen font-sans text-stone-800">
      <Header />

      {/* Hero Section */}
      <HeroSection
        label="ABOUT CRACK & HEAL"
        title={
          <>
            Our story.
            <br />
            Our purpose.
          </>
        }
        description="Crack & Heal was founded on the belief that adolescents thrive when the adults around them are equipped with the understanding, skills, and confidence to support their wellbeing. Through practical workshops and training, we help parents, caregivers, and educators respond to adolescent wellbeing with greater understanding and care."
        imageUrl="/images/about-hero.png"
        imageAlt="Team of facilitators in a supportive meeting"
      >
        <div className="flex items-center gap-3">
          <Leaf className="w-5 h-5 text-primary flex-shrink-0" />
          <p className="text-stone-700 text-sm font-medium">
            Supporting the adults who support adolescents.
          </p>
        </div>
      </HeroSection>

      {/* Our Story Section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <img
              src="/images/story-plant.png"
              alt="Plant growing in hands"
              className="w-full h-full max-h-[480px] object-cover rounded-2xl"
            />

            <div>
              <h3 className="text-xs font-bold tracking-widest text-stone-600 uppercase mb-6">
                Our Story, Our Purpose
              </h3>
              <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-6 leading-tight font-serif text-balance">
                The Experience That Shaped Our Purpose
              </h2>

              <div className="space-y-6">
                <p className="text-stone-700 leading-relaxed text-sm lg:text-base">
                  Crack & Heal’s story is rooted in the personal experience of
                  its founder, Esther Wekoto. During her high school years,
                  Esther experienced depression amid academic pressure and
                  challenges connected to earlier experiences in her life. She
                  struggled with more than she knew how to explain, and at
                  times, her distress led to self-harming behaviour.
                </p>

                <p className="text-stone-700 leading-relaxed text-sm lg:text-base">
                  A turning point came when she reached out to a teacher who
                  had previously worked with mental health organisations. His
                  exposure to mental health work had given him some
                  understanding of the challenges young people can face, and
                  Esther believes this helped him respond with the care and
                  understanding she needed.
                </p>

                <div className="flex items-start gap-4 pt-2">
                  <Leaf className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <p className="text-lg text-primary italic font-serif">
                    This is why Crack &amp; Heal exists.
                  </p>
                </div>

                <p className="text-stone-700 leading-relaxed text-sm lg:text-base">
                  That experience shaped her understanding of the role adults
                  can play in an adolescent’s life. It showed her how
                  important it is for young people to have access to adults
                  who can recognise distress, respond with understanding, and
                  help them find appropriate support. It also highlighted a
                  wider need: support should not depend on whether a young
                  person happens to find someone who knows what to do.
                </p>
                <p className="text-stone-700 leading-relaxed text-sm lg:text-base">
                  Founded on the belief that adolescents thrive when the adults
                  around them are equipped to support their wellbeing, Crack &
                  Heal works to bridge this gap. Through practical,
                  evidence-informed workshops, institutional training, and
                  community learning experiences, CH equips parents,
                  caregivers, and educators with the knowledge, skills, and
                  confidence to respond to adolescent wellbeing with greater
                  care.
                </p>
                <p className="text-stone-700 leading-relaxed text-sm lg:text-base">
                  Because every young person deserves the chance to be met
                  with understanding, and every adult supporting them deserves
                  the opportunity to learn how.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-[#FAF9F6] py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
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
                Equipping the people who shape teenagers&apos; lives.
              </h2>
              <p className="text-stone-700 leading-relaxed text-sm lg:text-base">
                To empower parents, caregivers, educators, and organizations
                with the knowledge, skills, and confidence to support
                adolescent wellbeing through practical, trauma-informed
                learning experiences.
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
      <section id="approach" className="bg-white py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <h3 className="text-sm font-bold tracking-widest text-stone-800 uppercase mb-2 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-stone-300"></span>
            Our Approach
            <span className="h-px w-12 bg-stone-300"></span>
          </h3>
          <Leaf className="w-5 h-5 text-primary mx-auto mb-6" />
          <p className="text-center text-stone-700 mb-12 max-w-3xl mx-auto leading-relaxed">
            Everything we do is guided by research, informed by experience, and
            grounded in compassion.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
      <section id="team" className="bg-[#e8e9e2] py-16 lg:py-24">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <h3 className="text-sm font-bold tracking-widest text-stone-800 uppercase mb-2 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-stone-300"></span>
            Meet the Team
            <span className="h-px w-12 bg-stone-300"></span>
          </h3>
          <Leaf className="w-5 h-5 text-primary mx-auto mb-6" />
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4 text-center font-serif text-balance">
            The People Behind Crack &amp; Heal
          </h2>
          <p className="text-center text-stone-700 mb-12 max-w-3xl mx-auto leading-relaxed">
            Our team brings together program leadership, psychological
            expertise, facilitation, and technical support to deliver
            meaningful learning experiences for the adults who support
            adolescents.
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
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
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
                Ready to strengthen the support around adolescents?
              </h2>
              <p className="text-stone-700 mb-8 leading-relaxed text-sm sm:text-base max-w-lg">
                Whether you&apos;re a parent, caregiver, educator, or school
                leader, CH offers practical learning experiences to help you
                better understand adolescent wellbeing and respond with
                greater care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/institutional-training"
                  className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3.5 rounded-md text-sm font-semibold transition-colors"
                >
                  <Landmark className="w-4 h-4 mr-2" />
                  Bring CH to Your School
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
