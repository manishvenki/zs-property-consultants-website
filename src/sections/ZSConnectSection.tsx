import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import { zsConnectData } from '../data/zsConnect';
import { SafeImage } from '../components/SafeImage';
import { MotionReveal } from '../components/MotionReveal';

interface ZSConnectSectionProps {
  onEnquireZSConnect: () => void;
}

export function ZSConnectSection({ onEnquireZSConnect }: ZSConnectSectionProps) {
  const hasExternalUrl = Boolean(zsConnectData.externalProjectUrl.trim());

  return (
    <section id="zs-connect" className="bg-[#F5F0E6] py-20 text-[#171717] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          {/* Distinct Executive Flagship Frame */}
          <div className="border border-[#D4AF37]/50 bg-[#171717] text-[#F5F0E6] shadow-sm">
            {/* Top Architectural Header Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D4AF37]/25 px-6 py-4 sm:px-10">
              <div className="flex items-center gap-3">
                <Layers className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                  {zsConnectData.eyebrow}
                </span>
              </div>
              <span className="border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#D4AF37]">
                Status: {zsConnectData.status}
              </span>
            </div>

            {/* Main Showcase Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Narrative & Vision */}
              <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
                <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#F5F0E6] sm:text-4xl lg:text-[2.75rem]">
                  {zsConnectData.title}
                </h2>
                <p className="mt-2 text-sm font-medium uppercase tracking-[0.14em] text-[#D4AF37]">
                  {zsConnectData.subtitle}
                </p>

                <p className="mt-6 text-base leading-relaxed text-[#F5F0E6]/85">
                  {zsConnectData.introduction}
                </p>

                {/* Purpose & Vision Blocks */}
                <div className="mt-8 grid grid-cols-1 gap-6 border-y border-[#F5F0E6]/12 py-7 sm:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                      {zsConnectData.purposeTitle}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#F5F0E6]/75">
                      {zsConnectData.purposeText}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                      {zsConnectData.visionTitle}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#F5F0E6]/75">
                      {zsConnectData.visionText}
                    </p>
                  </div>
                </div>

                {/* Feature Showcase Structure */}
                <div className="mt-8">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F0E6]/65">
                    Planned Initiative Framework
                  </h3>
                  <div className="mt-4 space-y-3.5">
                    {zsConnectData.featureFramework.map((item) => (
                      <div
                        key={item.title}
                        className="border-l-2 border-[#D4AF37] bg-[#202020] px-4 py-3.5"
                      >
                        <h4 className="font-serif text-base font-medium text-[#F5F0E6]">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-[#F5F0E6]/70">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  {hasExternalUrl ? (
                    <a
                      href={zsConnectData.externalProjectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 bg-[#D4AF37] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] transition-colors hover:bg-[#C29B27]"
                    >
                      <span>Explore ZS Connect</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}

                  <button
                    type="button"
                    onClick={onEnquireZSConnect}
                    className={`inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                      hasExternalUrl
                        ? 'border border-[#F5F0E6]/30 text-[#F5F0E6] hover:border-[#D4AF37] hover:text-[#D4AF37]'
                        : 'bg-[#D4AF37] text-[#171717] hover:bg-[#C29B27]'
                    }`}
                  >
                    <span>{zsConnectData.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Right Visual & Project Highlights */}
              <div className="flex flex-col justify-between border-t border-[#D4AF37]/20 bg-[#202020] p-7 sm:p-10 lg:col-span-5 lg:border-l lg:border-t-0">
                <div>
                  <div className="border border-[#D4AF37]/30 p-2 bg-[#171717]">
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <SafeImage
                        src={zsConnectData.image}
                        alt={zsConnectData.imageAlt}
                        loading="lazy"
                        fallbackLabel="ZS Connect Initiative"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="mt-8 space-y-5">
                    {zsConnectData.highlights.map((highlight) => (
                      <div
                        key={highlight.title}
                        className="border-b border-[#F5F0E6]/10 pb-5 last:border-b-0 last:pb-0"
                      >
                        <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#D4AF37]">
                          {highlight.label}
                        </span>
                        <h4 className="mt-1 font-serif text-lg font-medium text-[#F5F0E6]">
                          {highlight.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#F5F0E6]/75">
                          {highlight.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-8 border border-[#F5F0E6]/10 bg-[#171717]/75 p-4 text-[11px] leading-relaxed text-[#F5F0E6]/65">
                  {zsConnectData.configNote}
                </p>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
