import React from 'react'

interface HeroSectionProps {
  label?: string
  title: string
  subtitle?: string
  description?: string
  imageUrl?: string
  imageAlt?: string
  children?: React.ReactNode
  cta?: React.ReactNode
}

export default function HeroSection({
  label,
  title,
  subtitle,
  description,
  imageUrl,
  imageAlt = '',
  children,
  cta,
}: HeroSectionProps) {
  return (
    <section className="relative bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center min-h-[500px] md:min-h-[600px]">
          {/* Left Content */}
          <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
            {label && (
              <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-2 md:mb-4">
                {label}
              </p>
            )}
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4 md:mb-6 leading-tight text-balance">
              {title}
            </h1>

            {subtitle && (
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-6 md:mb-8 leading-tight text-balance">
                {subtitle}
              </h2>
            )}

            {description && (
              <p className="text-lg text-foreground/80 mb-6 md:mb-8 leading-relaxed max-w-2xl">
                {description}
              </p>
            )}

            {cta && <div className="mb-6 md:mb-0">{cta}</div>}
            {children}
          </div>

          {/* Right Image */}
          {imageUrl && (
            <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-0 hidden lg:block">
              <img
                src={imageUrl}
                alt={imageAlt}
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          )}
        </div>

        {/* Mobile Image */}
        {imageUrl && (
          <div className="lg:hidden px-4 sm:px-6 py-6">
            <img
              src={imageUrl}
              alt={imageAlt}
              className="w-full h-64 sm:h-80 object-cover rounded-2xl"
            />
          </div>
        )}
      </div>
    </section>
  )
}
