import React, { ReactNode } from "react";

interface HeroSectionProps {
  label?: string;
  title: string | ReactNode;
  subtitle?: string;
  description?: string;
  imageUrl?: string;
  imageAlt?: string;
  children?: React.ReactNode;
  cta?: React.ReactNode;
}

export default function HeroSection({
  label,
  title,
  subtitle,
  description,
  imageUrl,
  imageAlt = "",
  children,
  cta,
}: HeroSectionProps) {
  return (
    <section className="relative bg-[#FAF9F6] min-h-[600px]  flex items-center overflow-hidden">
      {/* Background Image with Gradient Blend */}
      {imageUrl && (
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-y-0 right-0 w-full md:w-3/4 lg:w-2/3 h-full">
            <img
              src={imageUrl}
              alt={imageAlt}
              className="w-full h-full object-cover object-top md:object-right"
            />
          </div>
          {/* Gradients to blend the image seamlessly into the left background */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF9F6] from-30% via-[#FAF9F6]/80 to-transparent"></div>
          {/* Vertical gradient for mobile readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6] from-10% via-transparent to-transparent md:hidden"></div>
        </div>
      )}

      {/* Foreground Content */}
      <div className="max-w-375 mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10 py-16 sm:py-24">
        <div className="max-w-xl lg:max-w-2xl">
          {label && (
            <p className="text-primary font-semibold text-sm uppercase tracking-wide mb-4">
              {label}
            </p>
          )}

          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-foreground mb-6 leading-[1.1] text-balance font-serif">
            {title}
          </h1>

          {subtitle && (
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-8 leading-tight text-balance font-serif">
              {subtitle}
            </h2>
          )}

          {description && (
            <p className="text-base sm:text-lg text-foreground/80 mb-8 leading-relaxed max-w-md">
              {description}
            </p>
          )}

          {cta && <div className="mb-12">{cta}</div>}

          {/* The "Evidence-informed" tag will render here */}
          {children && <div className="mt-8 pt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
