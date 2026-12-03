import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  ChevronUp,
  FileCheck,
  KeyRound,
  Landmark,
  Repeat,
  TrendingUp,
} from 'lucide-react';
import type { ServiceIconKey, ServiceItem } from '../data/services';

interface ServiceCardProps {
  service: ServiceItem;
  onEnquire: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<ServiceIconKey, typeof KeyRound> = {
  'key-round': KeyRound,
  'building-2': Building2,
  repeat: Repeat,
  'trending-up': TrendingUp,
  'file-check': FileCheck,
  landmark: Landmark,
};

export function ServiceCard({ service, onEnquire }: ServiceCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const Icon = SERVICE_ICONS[service.icon];

  return (
    <article className="group flex h-full flex-col justify-between border border-[#D4AF37]/20 bg-[#202020] p-7 transition-colors duration-300 hover:border-[#D4AF37]/65 sm:p-8">
      <div>
        {/* Card Header */}
        <div className="mb-6 flex items-center justify-between border-b border-[#F5F0E6]/10 pb-5">
          <div className="flex h-12 w-12 items-center justify-center border border-[#D4AF37]/40 bg-[#171717] text-[#D4AF37] transition-colors duration-300 group-hover:bg-[#D4AF37] group-hover:text-[#171717]">
            <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          </div>
          <span className="font-serif text-lg tracking-wider text-[#D4AF37]/75">
            {service.number}
          </span>
        </div>

        {/* Title & Short Description */}
        <h3 className="font-serif text-xl font-semibold leading-snug text-[#F5F0E6] sm:text-[1.35rem]">
          {service.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#F5F0E6]/75">
          {service.shortDescription}
        </p>

        {/* Expandable Details */}
        {isExpanded ? (
          <div className="mt-5 space-y-4 border-t border-[#D4AF37]/20 pt-5 text-sm">
            <p className="leading-relaxed text-[#F5F0E6]/85">{service.detailedScope}</p>
            <ul className="space-y-2 text-xs text-[#F5F0E6]/75">
              {service.keyFocusAreas.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D4AF37]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="border-l-2 border-[#D4AF37]/50 pl-3 text-xs italic leading-relaxed text-[#F5F0E6]/65">
              {service.advisoryNote}
            </p>
          </div>
        ) : null}
      </div>

      {/* Card Actions */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#F5F0E6]/10 pt-5">
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F0E6]/80 transition-colors hover:text-[#D4AF37]"
        >
          <span>{isExpanded ? 'Show Less' : 'Learn More'}</span>
          {isExpanded ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={() => onEnquire(service.title)}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#D4AF37] transition-colors hover:text-[#F5F0E6]"
        >
          <span>Enquire</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
