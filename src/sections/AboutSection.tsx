import { Compass, Target } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { SectionHeading } from '../components/SectionHeading';
import { SafeImage } from '../components/SafeImage';
import { MotionReveal } from '../components/MotionReveal';

export function AboutSection() {
  const { about } = siteConfig;

  return (
    <section id="about" className="bg-[#F5F0E6] py-20 text-[#171717] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7">
            <MotionReveal>
              <SectionHeading
                eyebrow={about.eyebrow}
                title={about.title}
                description={about.lead}
                theme="light"
              />

              <div className="mt-7 space-y-4 text-sm leading-relaxed text-[#777777] sm:text-base">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </MotionReveal>

            {/* Four Core Philosophy Pillars */}
            <MotionReveal delay={0.1}>
              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {about.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="border-t-2 border-[#D4AF37] bg-[#FAF7F2] p-6"
                  >
                    <h3 className="font-serif text-lg font-semibold text-[#171717]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#777777]">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </MotionReveal>
          </div>

          {/* Architectural Visual & Vision / Mission Column */}
          <div className="lg:col-span-5">
            <MotionReveal delay={0.12}>
              <div className="relative border border-[#D4AF37]/40 p-2.5 bg-[#FAF7F2]">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#171717]">
                  <SafeImage
                    src={about.image}
                    alt={about.imageAlt}
                    loading="lazy"
                    fallbackLabel="Bengaluru Residential Architecture"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Vision & Mission Cards */}
              <div className="mt-6 space-y-4">
                <div className="border border-[#171717]/12 bg-[#FAF7F2] p-6">
                  <div className="flex items-center gap-2.5">
                    <Compass className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#171717]">
                      {about.vision.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#777777]">
                    {about.vision.statement}
                  </p>
                </div>

                <div className="border border-[#171717]/12 bg-[#171717] p-6 text-[#F5F0E6]">
                  <div className="flex items-center gap-2.5">
                    <Target className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                    <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                      {about.mission.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F5F0E6]/80">
                    {about.mission.statement}
                  </p>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
