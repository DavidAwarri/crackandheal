import Link from 'next/link'
import { Heart, Users, Share2, Play } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-foreground rounded-full flex items-center justify-center">
                <span className="text-primary font-bold text-sm">C&H</span>
              </div>
              <div>
                <p className="font-bold text-sm leading-tight">Crack</p>
                <p className="font-bold text-sm leading-tight">and Heal</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/90 mb-6">
              Empowering adults.<br />
              Supporting teenagers.<br />
              Healing relationships.
            </p>
            <div className="flex gap-4">
              <a href="#" aria-label="Facebook" className="hover:bg-primary-foreground/20 p-2 rounded-lg transition-colors">
                <div className="w-5 h-5 bg-current rounded-full" />
              </a>
              <a href="#" aria-label="Instagram" className="hover:bg-primary-foreground/20 p-2 rounded-lg transition-colors">
                <div className="w-5 h-5 border-2 border-current rounded" />
              </a>
              <a href="#" aria-label="LinkedIn" className="hover:bg-primary-foreground/20 p-2 rounded-lg transition-colors">
                <Share2 className="w-5 h-5" />
              </a>
              <a href="#" aria-label="YouTube" className="hover:bg-primary-foreground/20 p-2 rounded-lg transition-colors">
                <Play className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-sm mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:underline transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:underline transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/institutional-training" className="hover:underline transition-colors">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link href="/institutional-training" className="hover:underline transition-colors">
                  Institutional Training
                </Link>
              </li>
              <li>
                <Link href="/public-workshops" className="hover:underline transition-colors">
                  Public Workshops
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:underline transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* For Organizations */}
          <div>
            <h3 className="font-bold text-sm mb-4">For Organizations</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/institutional-training" className="hover:underline transition-colors">
                  Trainings & Workshops
                </Link>
              </li>
              <li>
                <Link href="/institutional-training" className="hover:underline transition-colors">
                  Why Partner With Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline transition-colors">
                  Book a Consultation
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* For Parents & Educators */}
          <div>
            <h3 className="font-bold text-sm mb-4">For Parents & Educators</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/public-workshops" className="hover:underline transition-colors">
                  Upcoming Workshops
                </Link>
              </li>
              <li>
                <Link href="/public-workshops" className="hover:underline transition-colors">
                  Workshop Topics
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:underline transition-colors">
                  Resources
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="font-bold text-sm mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-medium">Phone</p>
                <a href="tel:+260000000000" className="hover:underline transition-colors">
                  +260 000 000 000
                </a>
              </div>
              <div>
                <p className="font-medium">Email</p>
                <a href="mailto:hello@crackandheal.com" className="hover:underline transition-colors">
                  hello@crackandheal.com
                </a>
              </div>
              <div>
                <p className="font-medium">Location</p>
                <p>Lusaka, Zambia</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-primary-foreground/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-sm text-primary-foreground/80 text-center">
            © 2025 Crack and Heal. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
