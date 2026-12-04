"use client";

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import HeroSection from "../../components/HeroSection";
import Link from "next/link";
import {
  Mail,
  Phone,
  MessagesSquare,
  Users,
  ShieldCheck,
  UserRound,
  Building2,
  Pencil,
  Lock,
  CalendarDays,
  ChevronDown,
  ArrowRight,
  HandHeart,
} from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    contactType: "",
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
    setFormState({
      name: "",
      email: "",
      phone: "",
      organization: "",
      contactType: "",
      message: "",
      consent: false,
    });
  };

  const trustPoints = [
    {
      icon: MessagesSquare,
      text: "We respond within 1–2 business days",
    },
    {
      icon: Users,
      text: "Personal, helpful support",
    },
    {
      icon: ShieldCheck,
      text: "Your information is always confidential",
    },
  ];

  const inputClass =
    "w-full bg-white border border-stone-200 rounded-lg pl-11 pr-4 py-3.5 text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-colors";
  const iconClass =
    "absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none";

  return (
    <div className="bg-[#FAF9F6] min-h-screen font-sans text-stone-800">
      <Header />

      {/* Hero Section */}
      <HeroSection
        label="CONTACT US"
        title={
          <>
            We&apos;d love to
            <br />
            hear from you.
          </>
        }
        description="Whether you’re a parent, caregiver, educator, school leader, or part of an organization working with adolescents, we’re here to support you. Reach out and let’s start a conversation."
        imageUrl="/images/contact-hero.png"
        imageAlt="Coffee cup and notebook on a desk"
      >
        <div className="grid grid-cols-3 divide-x divide-stone-300 max-w-lg">
          {trustPoints.map(({ icon: Icon, text }, idx) => (
            <div key={idx} className="px-4 first:pl-0 last:pr-0">
              <Icon className="w-7 h-7 text-primary mb-3" />
              <p className="text-xs text-stone-600 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </HeroSection>

      {/* Form & Other Ways to Reach Us */}
      <section className="bg-[#FAF9F6] py-12 lg:py-16">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Form */}
            <div className="lg:col-span-8 bg-white rounded-xl shadow-sm border border-stone-100 p-8 sm:p-10">
              <h2 className="text-xs sm:text-sm font-bold tracking-widest text-stone-800 uppercase mb-3">
                Send Us a Message
              </h2>
              <p className="text-sm text-stone-600 mb-8">
                Fill out the form below and we&apos;ll get back to you soon.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="relative">
                    <label htmlFor="name" className="sr-only">
                      Your name (required)
                    </label>
                    <UserRound className={iconClass} />
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Your Name *"
                      className={inputClass}
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <label htmlFor="email" className="sr-only">
                      Email address (required)
                    </label>
                    <Mail className={iconClass} />
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="Email Address *"
                      className={inputClass}
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div className="relative">
                    <label htmlFor="phone" className="sr-only">
                      Phone number
                    </label>
                    <Phone className={iconClass} />
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      value={formState.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      className={inputClass}
                    />
                  </div>

                  {/* Contact Type */}
                  <div className="relative">
                    <label htmlFor="contactType" className="sr-only">
                      I am contacting as a (required)
                    </label>
                    <UserRound className={iconClass} />
                    <select
                      id="contactType"
                      name="contactType"
                      value={formState.contactType}
                      onChange={handleChange}
                      className={`${inputClass} appearance-none cursor-pointer ${
                        formState.contactType ? "" : "text-stone-400"
                      }`}
                      required
                    >
                      <option value="" disabled>
                        I am contacting as a... *
                      </option>
                      <option value="parent">Parent</option>
                      <option value="educator">Educator</option>
                      <option value="school-leader">
                        School Leader / Organization
                      </option>
                      <option value="other">Other</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
                  </div>
                </div>

                {/* Organization */}
                <div className="relative">
                  <label htmlFor="organization" className="sr-only">
                    Organization or school
                  </label>
                  <Building2 className={iconClass} />
                  <input
                    id="organization"
                    type="text"
                    name="organization"
                    value={formState.organization}
                    onChange={handleChange}
                    placeholder="Organization / School (if applicable)"
                    className={inputClass}
                  />
                </div>

                {/* Message */}
                <div className="relative">
                  <label htmlFor="message" className="sr-only">
                    How can we support you? (required)
                  </label>
                  <Pencil className="absolute left-4 top-4 w-4 h-4 text-stone-400 pointer-events-none" />
                  <textarea
                    id="message"
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="How can we support you? *"
                    rows={5}
                    className={`${inputClass} resize-none`}
                    required
                  />
                </div>

                {/* Consent */}
                <div className="flex items-start gap-3 pt-2">
                  <input
                    id="consent"
                    type="checkbox"
                    name="consent"
                    checked={formState.consent}
                    onChange={handleChange}
                    className="mt-0.5 w-4 h-4 rounded border-stone-300 accent-primary focus:ring-2 focus:ring-primary/20"
                    required
                  />
                  <label htmlFor="consent" className="text-sm text-stone-600">
                    I agree to be contacted by Crack and Heal regarding my
                    inquiry.
                  </label>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3.5 rounded-md font-semibold transition-colors shadow-sm"
                >
                  Send Message
                </button>

                <p className="text-xs text-stone-500 flex items-start gap-2">
                  <Lock className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                  We respect your privacy. Your information will never be
                  shared.
                </p>
              </form>
            </div>

            {/* Other Ways to Reach Us */}
            <div className="lg:col-span-4 bg-white rounded-xl shadow-sm border border-stone-100 p-8 sm:p-10">
              <h2 className="text-xs sm:text-sm font-bold tracking-widest text-stone-800 uppercase mb-8">
                Other Ways to Reach Us
              </h2>

              <div className="space-y-8">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#F1F2EC] rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-stone-800 text-sm mb-1">
                      Email Us
                    </h3>
                    <a
                      href="mailto:crackandheal@gmail.com"
                      className="text-sm text-stone-700 hover:text-primary transition-colors"
                    >
                      crackandheal@gmail.com
                    </a>
                    <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                      We aim to reply within 1–2 business days.
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#F1F2EC] rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-stone-800 text-sm mb-1">
                      Call / WhatsApp
                    </h3>
                    <a
                      href="tel:+254712182521"
                      className="text-sm text-stone-700 hover:text-primary transition-colors"
                    >
                      +254 712 182 521
                    </a>
                    <a
                      href="https://wa.me/254712182521"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-xs font-semibold text-primary hover:underline"
                    >
                      Message us on WhatsApp
                    </a>
                    <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                      Mon – Fri: 8:00 AM – 5:00 PM (EAT)
                    </p>
                  </div>
                </div>

                {/* Book a Consultation */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#F1F2EC] rounded-full flex items-center justify-center flex-shrink-0">
                    <CalendarDays className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-stone-800 text-sm mb-1">
                      Book a Consultation
                    </h3>
                    <p className="text-xs text-stone-600 leading-relaxed mb-3">
                      Schedule a free 20-minute call to discuss your needs.
                    </p>
                    <a
                      href="mailto:crackandheal@gmail.com?subject=Free%2020-minute%20consultation&body=Hello%20Crack%20%26%20Heal%2C%0A%0AI%27d%20like%20to%20schedule%20a%20free%2020-minute%20consultation.%0A%0AMy%20name%3A%20%0AMy%20availability%3A%20%0AWhat%20I%27d%20like%20to%20discuss%3A%20%0A"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                    >
                      Book Now
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#FAF9F6] pb-12 lg:pb-20">
        <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12">
          <div className="bg-[#F4F5F0] rounded-2xl px-6 py-10 sm:px-10 sm:py-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <HandHeart className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="font-serif font-bold text-2xl lg:text-3xl text-stone-800 mb-2 leading-tight text-balance">
                  Join Us in Supporting Teenagers
                </h2>
                <p className="text-sm text-stone-700 leading-relaxed">
                  Every conversation is the first step toward creating safer,
                  healthier spaces for young people.
                </p>
              </div>
            </div>

            <Link
              href="/institutional-training"
              className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3.5 rounded-md text-sm font-semibold transition-colors whitespace-nowrap flex-shrink-0"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
