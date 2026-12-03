import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, MapPin, PhoneCall } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { SafeImage } from './SafeImage';

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const { hero, brand } = siteConfig;

  const fadeProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#171717] pt-24 pb-20 sm:pt-28 sm:pb-24"
    >
      {/* Background Architectural Image */}
      <div className="absolute inset-0 z-0">
        <SafeImage
          src={hero.backgroundImage}
          alt={hero.backgroundImageAlt}
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover object-center opacity-50"
          fallbackLabel={brand.name}
        />
        {/* Clean editorial charcoal scrim for crisp contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#171717] via-[#171717]/85 to-[#171717]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-[#171717]/60"
        />
      </div>

      {/* Subtle architectural frame line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-24 bottom-8 hidden border border-[#D4AF37]/15 xl:block"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeProps} className="max-w-3xl">
          {/* Eyebrow */}
          <div className="mb-6 inline-flex items-center gap-3 border border-[#D4AF37]/35 bg-[#171717]/75 px-4 py-2 backdrop-blur-xs">
            <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#F5F0E6]">
              {hero.eyebrow}
            </span>
          </div>

          {/* Official Brand Context */}
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.24em] text-[#D4AF37]">
            {brand.name}
          </p>

          {/* Primary Headline */}
          <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#F5F0E6] sm:text-5xl lg:text-6xl">
            {hero.headline}
          </h1>

          {/* Supporting Text */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F5F0E6]/85 sm:text-lg">
            {hero.supportingText}
          </p>

          {/* Action CTAs */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-3 bg-[#D4AF37] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] transition-colors duration-200 hover:bg-[#C29B27]"
            >
              <span>{hero.primaryCtaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 border border-[#F5F0E6]/35 bg-[#171717]/60 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F0E6] backdrop-blur-xs transition-colors duration-200 hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              <PhoneCall className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              <span>{hero.secondaryCtaLabel}</span>
            </a>
          </div>

          {/* Grounded Corporate Pillars (No invented stats) */}
          <div className="mt-14 grid max-w-2xl grid-cols-1 gap-6 border-t border-[#D4AF37]/25 pt-7 sm:grid-cols-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4AF37]">Practice Focus</p>
              <p className="mt-1 text-sm text-[#F5F0E6]/90">
                Residential &amp; Commercial Property Advisory
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4AF37]">Approach</p>
              <p className="mt-1 text-sm text-[#F5F0E6]/90">
                Transparent Coordination &amp; Documentation Support
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4AF37]">Headquarters</p>
              <p className="mt-1 text-sm text-[#F5F0E6]/90">{brand.locationLabel}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
