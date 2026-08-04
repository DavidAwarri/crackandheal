"use client";

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import HeroSection from "../../components/HeroSection";
import {
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Users,
  Shield,
} from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    contactType: "i am contacting as a ...",
    message: "",
    consent: false,
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value, type } = e.target;
    setFormState((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formState);
    // Reset form
    setFormState({
      name: "",
      email: "",
      phone: "",
      organization: "",
      contactType: "i am contacting as a ...",
      message: "",
      consent: false,
    });
  };

  return (
    <>
      <Header />

      {/* Hero Section */}
      <HeroSection
        label="CONTACT US"
        title="We'd love to hear from you."
        description="Whether you're a parent, educator, school leader, or organization, we're here to support you. Reach out and let's start a conversation."
        imageUrl="/images/contact-hero.png"
        imageAlt="Coffee cup and notebook on desk"
      />

      {/* Intro Section */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-t border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                icon: MessageSquare,
                title: "Quick Response",
                desc: "We respond within 1-2 business days",
              },
              {
                icon: Users,
                title: "Personal & Friendly Support",
                desc: "Our team is here to help and listen",
              },
              {
                icon: Shield,
                title: "Your Information is Confidential",
                desc: "Your privacy is always protected",
              },
            ].map(({ icon: Icon, title, desc }, idx) => (
              <div key={idx} className="text-center">
                <Icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-foreground mb-1">{title}</h3>
                <p className="text-sm text-foreground/70">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Form */}
            <div className="bg-muted/20 rounded-lg p-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
                Send Us a Message
              </h2>
              <p className="text-foreground/80 mb-6">
                Fill out the form below and we&apos;ll get back to you soon.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Your Name <span className="text-primary">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-lg border border-muted bg-white text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Email Address <span className="text-primary">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-lg border border-muted bg-white text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formState.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full px-4 py-3 rounded-lg border border-muted bg-white text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                {/* Organization */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Organization / School (if applicable)
                  </label>
                  <input
                    type="text"
                    name="organization"
                    value={formState.organization}
                    onChange={handleChange}
                    placeholder="Enter your organization or school"
                    className="w-full px-4 py-3 rounded-lg border border-muted bg-white text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                {/* Contact Type */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    I am contacting as a ...{" "}
                    <span className="text-primary">*</span>
                  </label>
                  <select
                    name="contactType"
                    value={formState.contactType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-muted bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    required
                  >
                    <option value="i am contacting as a ...">
                      Select an option
                    </option>
                    <option value="parent">Parent</option>
                    <option value="educator">Educator</option>
                    <option value="school-leader">
                      School Leader / Organization
                    </option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    How can we support you?{" "}
                    <span className="text-primary">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Tell us more about how we can help"
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-muted bg-white text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                    required
                  />
                </div>

                {/* Consent */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={formState.consent}
                    onChange={handleChange}
                    className="mt-1 w-4 h-4 rounded border-muted text-primary focus:ring-primary"
                    required
                  />
                  <label className="text-sm text-foreground/80">
                    I agree to be contacted by Crack and Heal regarding my
                    inquiry.
                  </label>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-semibold transition-colors"
                >
                  Send Message
                </button>

                {/* Privacy Notice */}
                <p className="text-xs text-foreground/60 flex items-start gap-1">
                  <Shield className="w-3 h-3 flex-shrink-0 mt-0.5" />
                  We respect your privacy. Your information will never be
                  shared.
                </p>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
                  Other Ways to Reach Us
                </h2>
              </div>

              {/* Email */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <Mail className="w-6 h-6 text-primary" />
                  <h3 className="font-semibold text-foreground">Email Us</h3>
                </div>
                <a
                  href="mailto:hello@crackandheal.com"
                  className="text-primary hover:underline font-medium"
                >
                  hello@crackandheal.com
                </a>
                <p className="text-sm text-foreground/70 mt-2">
                  We aim to reply within 1-2 business days.
                </p>
              </div>

              {/* Phone */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <Phone className="w-6 h-6 text-primary" />
                  <h3 className="font-semibold text-foreground">
                    Call / WhatsApp
                  </h3>
                </div>
                <a
                  href="tel:+260000000000"
                  className="text-primary hover:underline font-medium"
                >
                  +260 000 000 000
                </a>
                <p className="text-sm text-foreground/70 mt-2">
                  Mon - Fri: 8:00 AM – 5:00 PM (SCAT)
                </p>
              </div>

              {/* Location */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <MapPin className="w-6 h-6 text-primary" />
                  <h3 className="font-semibold text-foreground">Visit Us</h3>
                </div>
                <p className="text-foreground/80">Lusaka, Zambia</p>
                <p className="text-sm text-foreground/70 mt-2">
                  By appointment only.
                </p>
              </div>

              {/* Testimonial Box */}
              <div className="bg-primary text-primary-foreground rounded-lg p-6 mt-8">
                <h3 className="font-bold text-lg mb-3">Book a Consultation</h3>
                <p className="text-sm text-primary-foreground/90 mb-4">
                  Schedule a free 20-minute call to discuss your needs.
                </p>
                <button className="w-full bg-primary-foreground hover:bg-primary-foreground/90 text-primary px-4 py-2 rounded-lg font-semibold transition-colors text-sm">
                  Book Now →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Map Section */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-t border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
            Our Location
          </h2>
          <p className="text-foreground/80 mb-8">Find us in Lusaka, Zambia</p>

          <div className="bg-muted/30 rounded-lg h-80 md:h-96 overflow-hidden">
            <img
              src="/images/location-map.png"
              alt="Map of Lusaka, Zambia"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-6 p-6 bg-muted/20 rounded-lg">
            <p className="text-foreground/80">
              We work with schools, organizations, and communities across Zambia
              and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-t border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary text-primary-foreground rounded-2xl p-8 sm:p-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">
              Let&apos;s work together to support teenagers.
            </h2>
            <p className="text-lg mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
              Every conversation is the first step toward creating safer,
              healthier spaces for young people to grow and thrive.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
