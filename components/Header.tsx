'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const menuItems = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Institutional Training', href: '/institutional-training' },
    { label: 'Public Workshops', href: '/public-workshops' },
    { label: 'Resources', href: '/resources' },
    { label: 'Contact Us', href: '/contact' },
  ]

  return (
    <header className="bg-white border-b border-muted sticky top-0 z-50 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm md:text-base">C&H</span>
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-primary font-bold text-sm md:text-base leading-none">Crack</span>
              <span className="text-primary font-bold text-sm md:text-base leading-none">and Heal</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-foreground hover:text-primary font-medium text-sm transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA Button and Mobile Menu Button */}
          <div className="flex items-center gap-3 md:gap-4">
            <Link
              href="/contact"
              className="hidden sm:inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-4 md:px-6 py-2 rounded-lg font-medium text-sm transition-colors"
            >
              Get in Touch
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-foreground" />
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden pb-4">
            <div className="flex flex-col gap-2">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-foreground hover:bg-muted px-3 py-2 rounded-lg font-medium text-sm transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="sm:hidden bg-primary hover:bg-primary/90 text-primary-foreground px-3 py-2 rounded-lg font-medium text-sm transition-colors text-center mt-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Get in Touch
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
