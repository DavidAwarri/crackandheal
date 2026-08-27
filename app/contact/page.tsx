"use client";

import Header from "../../components/Header";
import Footer from "../../components/Footer";
import HeroSection from "../../components/HeroSection";
import LocationMap from "../../components/LocationMap";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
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

// Lusaka, Zambia. Update these when a street address is confirmed — the map
// centres and drops its marker here.
const LOCATION = {
  lat: -15.3875,
  lng: 28.3228,
  label: "Map showing Crack and Heal in Lusaka, Zambia",
};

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
      text: "Personal, friendly, and helpful support",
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
        description="Whether you're a parent, educator, school leader, or organization, we're here to support you. Reach out and let's start a conversation."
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
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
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
                      href="mailto:hello@crackandheal.com"
                      className="text-sm text-stone-700 hover:text-primary transition-colors"
                    >
                      hello@crackandheal.com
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
                      href="tel:+260000000000"
                      className="text-sm text-stone-700 hover:text-primary transition-colors"
                    >
                      +260 000 000 000
                    </a>
                    <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                      Mon – Fri: 8:00 AM – 5:00 PM (CAT)
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#F1F2EC] rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-stone-800 text-sm mb-1">
                      Visit Us
                    </h3>
                    <p className="text-sm text-stone-700">Lusaka, Zambia</p>
                    <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                      By appointment only.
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
                    <Link
                      href="/institutional-training"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                    >
                      Book Now
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Location */}
      <section className="bg-[#FAF9F6] pb-12 lg:pb-16">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden grid grid-cols-1 lg:grid-cols-3">
            {/* Info */}
            <div className="p-8 sm:p-10 flex flex-col">
              <h2 className="text-xs sm:text-sm font-bold tracking-widest text-stone-800 uppercase mb-8">
                Our Location
              </h2>

              <div className="flex items-start gap-4 mb-6">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-stone-800">
                    Lusaka, Zambia
                  </p>
                  <p className="text-xs text-stone-500 mt-1">
                    By appointment only
                  </p>
                </div>
              </div>

              <p className="text-sm text-stone-600 leading-relaxed mb-6">
                We work with schools, organizations, and communities across
                Zambia and beyond.
              </p>

              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${LOCATION.lat},${LOCATION.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline mt-auto self-start"
              >
                Get Directions
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Map */}
            <div className="lg:col-span-2 h-72 sm:h-80 lg:h-auto lg:min-h-[380px]">
              <LocationMap
                lat={LOCATION.lat}
                lng={LOCATION.lng}
                label={LOCATION.label}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#FAF9F6] pb-12 lg:pb-20">
        <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F4F5F0] rounded-2xl px-6 py-10 sm:px-10 sm:py-12 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <HandHeart className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="font-serif font-bold text-2xl lg:text-3xl text-stone-800 mb-2 leading-tight text-balance">
                  Let&apos;s work together to support teenagers.
                </h2>
                <p className="text-sm text-stone-700 leading-relaxed">
                  Every conversation is the first step toward creating safer,
                  healthier spaces for young people to grow and thrive.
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
