"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ChevronDown, Leaf } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Approach", href: "/approach" },
    { label: "Meet the Team", href: "/team" },
    {
      label: "Institutional Training",
      href: "/institutional-training",
      hasDropdown: true,
    },
    { label: "Public Workshops", href: "/public-workshops" },
    { label: "Community", href: "/community" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-50 shadow-sm">
      <nav className="max-w-375 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            <Leaf className="w-7 h-7 text-primary" />
            <div className="flex flex-col">
              <span className="text-stone-900 font-bold text-base leading-none">
                Crack
              </span>
              <span className="text-stone-900 font-bold text-base leading-none mt-0.5">
                and Heal
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative flex items-center gap-1 font-semibold text-sm transition-colors py-2 ${
                    isActive
                      ? "text-primary font-bold"
                      : "text-stone-700 hover:text-primary"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && (
                    <ChevronDown className="w-3.5 h-3.5 mt-0.5" />
                  )}

                  {/* Active Indicator Bar */}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* CTA Button and Mobile Menu Button */}
          <div className="flex items-center gap-3 md:gap-4">
            <Link
              href="/contact"
              className="hidden sm:inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-2.5 rounded-lg font-medium text-sm transition-colors shadow-sm"
            >
              Get in Touch
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 hover:bg-stone-100 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-stone-900" />
              ) : (
                <Menu className="w-6 h-6 text-stone-900" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden pb-6 border-t border-stone-100 pt-4">
            <div className="flex flex-col gap-1">
              {menuItems.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2.5 rounded-lg font-semibold text-sm transition-colors flex items-center justify-between ${
                      isActive
                        ? "bg-primary/10 text-primary font-bold"
                        : "text-stone-700 hover:bg-stone-100"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span>{item.label}</span>
                    {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                className="sm:hidden bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2.5 rounded-lg font-medium text-sm transition-colors text-center mt-3"
                onClick={() => setIsMenuOpen(false)}
              >
                Get in Touch
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
