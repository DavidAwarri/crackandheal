import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroSection from '../components/HeroSection'
import Link from 'next/link'
import { Heart, Users, Shield, Leaf, Star } from 'lucide-react'

export default function Home() {
  return (
    <>
      <Header />

      {/* Hero Section */}
      <HeroSection
        title="Better support."
        subtitle="Stronger relationships."
        description="We equip parents, teachers, and schools with practical, evidence-informed tools to understand and support teenage emotional wellbeing."
        imageUrl="/images/hero-home.png"
        imageAlt="Adult and teenager having a meaningful conversation"
        cta={
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/institutional-training"
              className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Bring a Workshop to Your School
            </Link>
            <Link
              href="/public-workshops"
              className="inline-flex items-center justify-center bg-secondary hover:bg-secondary/90 text-secondary-foreground px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              View Upcoming Workshops
            </Link>
          </div>
        }
      />

      {/* Intro Section */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-t border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-3 md:gap-4">
            <Shield className="w-6 h-6 md:w-8 md:h-8 text-primary flex-shrink-0 mt-1" />
            <p className="text-foreground/80 text-sm md:text-base leading-relaxed">
              Evidence-informed. Practical. Compassionate.
            </p>
          </div>
        </div>
      </section>

      {/* Why This Works Matters */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6 leading-tight">
                Why This Work Matters
              </h2>
              <p className="text-foreground/80 mb-4 leading-relaxed">
                Adolescence is a time of change, pressure, and big emotions. When adults understand more and respond with the right tools, teenagers feel safer, more supported, and more able to thrive.
              </p>
              <p className="text-foreground/80 mb-6 leading-relaxed">
                Crack and Heal was born from a simple belief: adults deserve support too. Parents, teachers, and school leaders are often doing their best, yet many feel uncertain about how to navigate the challenges teenagers face today.
              </p>
              <p className="text-foreground/80 font-semibold text-primary mb-6">
                We exist to change that.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                We walk alongside the adults who show up for teenagers every day—equipping them with practical, evidence-informed tools that make a difference in relationships, classrooms, and communities.
              </p>
            </div>
            <img
              src="/images/why-matters.png"
              alt="Supportive interaction in a classroom setting"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-muted/30 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mb-12">
            {/* Mission */}
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-sm font-semibold text-primary uppercase tracking-wide">Our Mission</h3>
              </div>
              <p className="text-foreground/80 leading-relaxed">
                To equip parents, teachers, and schools with practical, evidence-informed tools to understand and support teenage emotional and mental wellbeing.
              </p>
            </div>

            {/* Values Grid */}
            <div>
              <h3 className="text-sm font-semibold text-primary uppercase tracking-wide mb-6">Our Values</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Heart, label: 'Compassion', desc: 'We lead with empathy and understanding' },
                  { icon: Users, label: 'Empowerment', desc: 'We build confidence in adults' },
                  { icon: Shield, label: 'Integrity', desc: 'We are honest and reliable' },
                  { icon: Leaf, label: 'Collaboration', desc: 'We believe in working together' },
                ].map(({ icon: Icon, label, desc }, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-lg">
                    <Icon className="w-6 h-6 text-primary mb-2" />
                    <p className="font-semibold text-sm text-foreground mb-1">{label}</p>
                    <p className="text-xs text-foreground/60 leading-tight">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Approach */}
          <div className="mt-16 pt-16 border-t border-muted">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-8 text-center">Our Approach</h2>
            <p className="text-center text-foreground/80 mb-8 max-w-3xl mx-auto leading-relaxed">
              Everything we do is guided by research, shaped by experience, and grounded in compassion.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { title: 'Evidence-Informed', desc: 'We use proven research and best practices' },
                { title: 'Trauma-Informed', desc: 'We create safe, respectful spaces' },
                { title: 'Conversation-Based', desc: 'We believe meaningful change happens through dialogue' },
                { title: 'Practical & Relevant', desc: 'We focus on real-life strategies' },
                { title: 'Collaborative', desc: 'We partner with educators and families' },
              ].map(({ title, desc }, idx) => (
                <div key={idx} className="bg-white p-6 rounded-lg text-center">
                  <Star className="w-8 h-8 text-secondary mx-auto mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">{title}</h3>
                  <p className="text-sm text-foreground/70 leading-snug">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-t border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary text-primary-foreground rounded-2xl p-8 sm:p-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">
              We&apos;re here to walk alongside you.
            </h2>
            <p className="text-lg mb-8 text-primary-foreground/90 max-w-2xl mx-auto leading-relaxed">
              Whether you&apos;re a parent, teacher, school leader, or community member, you don&apos;t have to navigate this alone. We&apos;re here to support you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
              <Link
                href="/institutional-training"
                className="inline-flex items-center justify-center bg-primary-foreground hover:bg-primary-foreground/90 text-primary px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Bring a Workshop to Your School
              </Link>
              <Link
                href="/public-workshops"
                className="inline-flex items-center justify-center bg-secondary hover:bg-secondary/90 text-secondary-foreground px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                View Upcoming Workshops
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
