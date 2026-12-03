import { ShieldCheck } from 'lucide-react';
import { whyChooseUsData } from '../data/whyChooseUs';
import { SectionHeading } from '../components/SectionHeading';
import { MotionReveal } from '../components/MotionReveal';

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="architectural-hairline-grid bg-[#171717] py-20 text-[#F5F0E6] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow={whyChooseUsData.eyebrow}
              title={whyChooseUsData.title}
              description={whyChooseUsData.description}
              theme="dark"
            />
            <div className="inline-flex items-center gap-2.5 border border-[#D4AF37]/30 bg-[#202020] px-4 py-3 text-xs text-[#F5F0E6]/80">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
              <span>Principle-Led Bengaluru Property Consultancy</span>
            </div>
          </div>
        </MotionReveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {whyChooseUsData.pillars.map((pillar, index) => (
            <MotionReveal key={pillar.number} delay={index * 0.05}>
              <article className="flex h-full flex-col border border-[#D4AF37]/20 bg-[#202020] p-7 transition-colors duration-200 hover:border-[#D4AF37]/60">
                <span className="font-serif text-2xl font-semibold text-[#D4AF37]">
                  {pillar.number}
                </span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-[#F5F0E6]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F5F0E6]/75">
                  {pillar.description}
                </p>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
