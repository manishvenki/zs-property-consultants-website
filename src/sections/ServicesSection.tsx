import { ArrowRight } from 'lucide-react';
import { generalConsultationService, servicesData } from '../data/services';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { MotionReveal } from '../components/MotionReveal';

interface ServicesSectionProps {
  onEnquireService: (serviceTitle: string) => void;
}

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="architectural-hairline-grid bg-[#171717] py-20 text-[#F5F0E6] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Our Services"
              title="Property Consultancy &amp; Real Estate Guidance"
              description="Focused property services designed around residential and commercial buyers, sellers, and investors across Bengaluru."
              theme="dark"
            />
            <p className="max-w-sm border-l border-[#D4AF37]/40 pl-4 text-xs leading-relaxed text-[#F5F0E6]/65">
              All services focus on property consultancy and administrative coordination. We do not
              act as legal counsel or guarantee financial returns.
            </p>
          </div>
        </MotionReveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, index) => (
            <MotionReveal key={service.id} delay={index * 0.05}>
              <ServiceCard service={service} onEnquire={onEnquireService} />
            </MotionReveal>
          ))}
        </div>

        {/* Seventh Approved Service: General Property Consultation */}
        <MotionReveal delay={0.12}>
          <article className="mt-6 flex flex-col justify-between gap-6 border border-[#D4AF37]/25 bg-[#202020] p-7 transition-colors duration-300 hover:border-[#D4AF37]/65 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="font-serif text-lg tracking-wider text-[#D4AF37]/80">
                  {generalConsultationService.number}
                </span>
                <span className="h-[1px] w-6 bg-[#D4AF37]/50" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#D4AF37]">
                  Advisory Discussion
                </span>
              </div>
              <h3 className="mt-2 font-serif text-xl font-semibold text-[#F5F0E6] sm:text-2xl">
                {generalConsultationService.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F5F0E6]/75">
                {generalConsultationService.shortDescription}
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onEnquireService(generalConsultationService.title)}
                className="inline-flex items-center gap-2.5 border border-[#D4AF37] bg-[#D4AF37] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#171717] transition-colors duration-200 hover:border-[#C29B27] hover:bg-[#C29B27]"
              >
                <span>Enquire for Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        </MotionReveal>
      </div>
    </section>
  );
}
