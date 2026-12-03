import { servicesData } from '../data/services';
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
              title="Comprehensive Property Consultancy &amp; Coordination"
              description="Structured advisory and transaction support tailored for property buyers, owners, and investors across Bengaluru."
              theme="dark"
            />
            <p className="max-w-sm border-l border-[#D4AF37]/40 pl-4 text-xs leading-relaxed text-[#F5F0E6]/65">
              All services focus on consultancy and administrative coordination. We do not act as
              legal counsel or guarantee financial returns.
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
      </div>
    </section>
  );
}
