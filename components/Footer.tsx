import Link from "next/link";
import { Phone, Mail, MapPin, Leaf } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1B4332] text-white">
      {/* Main Footer Content */}
      <div className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:pr-4">
            <div className="flex items-center gap-2 mb-6">
              <Leaf className="w-8 h-8 text-white" />
              <div>
                <p className="font-bold text-lg leading-none tracking-wide">
                  Crack
                </p>
                <p className="font-bold text-lg leading-none tracking-wide">
                  and Heal
                </p>
              </div>
            </div>
            <p className="text-sm text-white/90 mb-8 leading-relaxed">
              Empowering adults.
              <br />
              Supporting teenagers.
              <br />
              Healing relationships.
            </p>
            <div className="flex gap-5">
              <a
                href="#"
                aria-label="Facebook"
                className="hover:text-white/70 transition-colors"
              >
                <FaFacebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="hover:text-white/70 transition-colors"
              >
                <FaInstagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="hover:text-white/70 transition-colors"
              >
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="hover:text-white/70 transition-colors"
              >
                <FaYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-sm mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm text-white/90">
              <li>
                <Link href="/" className="hover:underline transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:underline transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/approach"
                  className="hover:underline transition-colors"
                >
                  Our Approach
                </Link>
              </li>
              <li>
                <Link
                  href="/team"
                  className="hover:underline transition-colors"
                >
                  Meet the Team
                </Link>
              </li>
              <li>
                <Link
                  href="/institutional-training"
                  className="hover:underline transition-colors"
                >
                  Institutional Training
                </Link>
              </li>
              <li>
                <Link
                  href="/public-workshops"
                  className="hover:underline transition-colors"
                >
                  Public Workshops
                </Link>
              </li>
              <li>
                <Link
                  href="/community"
                  className="hover:underline transition-colors"
                >
                  Community
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="hover:underline transition-colors"
                >
                  Resources
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:underline transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* For Organizations */}
          <div>
            <h3 className="font-bold text-sm mb-6">For Organizations</h3>
            <ul className="space-y-3 text-sm text-white/90">
              <li>
                <Link
                  href="/institutional-training"
                  className="hover:underline transition-colors"
                >
                  Trainings & Workshops
                </Link>
              </li>
              <li>
                <Link
                  href="/partner"
                  className="hover:underline transition-colors"
                >
                  Why Partner With Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:underline transition-colors"
                >
                  Book a Consultation
                </Link>
              </li>
              <li>
                <Link
                  href="/faqs"
                  className="hover:underline transition-colors"
                >
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* For Parents & Educators */}
          <div>
            <h3 className="font-bold text-sm mb-6">For Parents & Educators</h3>
            <ul className="space-y-3 text-sm text-white/90">
              <li>
                <Link
                  href="/public-workshops"
                  className="hover:underline transition-colors"
                >
                  Upcoming Workshops
                </Link>
              </li>
              <li>
                <Link
                  href="/topics"
                  className="hover:underline transition-colors"
                >
                  Workshop Topics
                </Link>
              </li>
              <li>
                <Link
                  href="/faqs"
                  className="hover:underline transition-colors"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="hover:underline transition-colors"
                >
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="font-bold text-sm mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm text-white/90">
              <li>
                <a
                  href="tel:+260000000000"
                  className="flex items-center gap-3 hover:underline transition-colors"
                >
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  +260 000 000 000
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@crackandheal.com"
                  className="flex items-center gap-3 hover:underline transition-colors"
                >
                  <Mail className="w-5 h-5 flex-shrink-0" />
                  hello@crackandheal.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0" />
                Lusaka, Zambia
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/20">
        <div className="max-w-[1375px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-sm text-white/80 text-center">
            © {currentYear} Crack and Heal. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
