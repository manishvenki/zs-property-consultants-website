import { ArrowUp, MapPin } from 'lucide-react';
import { navigationItems } from '../data/navigation';
import { siteConfig } from '../data/siteConfig';
import { BrandMark } from './BrandMark';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { brand, footer, contact } = siteConfig;

  return (
    <footer className="border-t border-[#D4AF37]/25 bg-[#171717] text-[#F5F0E6]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a
              href="#home"
              aria-label="ZS Property Consultants — Home"
              className="inline-block focus-visible:outline-offset-4"
            >
              <BrandMark variant="dark" size="md" />
            </a>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F5F0E6]/75">
              {footer.summary}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-xs text-[#D4AF37]">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{brand.locationLabel}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Navigation
            </h2>
            <ul className="mt-5 space-y-2.5">
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-[#F5F0E6]/75 transition-colors hover:text-[#D4AF37]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Office & Disclaimer */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Consultancy Details
            </h2>
            <div className="mt-5 space-y-2 text-sm text-[#F5F0E6]/75">
              <p>{contact.details.addressLine1}</p>
              <p>{contact.details.addressLine2}</p>
              {contact.details.phoneHref ? (
                <p className="pt-1">
                  <a
                    href={`tel:${contact.details.phoneHref}`}
                    className="text-xs text-[#D4AF37] underline decoration-[#D4AF37]/40 underline-offset-4 transition-colors hover:text-[#F5F0E6]"
                  >
                    {contact.details.phoneDisplay}
                  </a>
                </p>
              ) : null}
              {contact.details.email ? (
                <p className="pt-1">
                  <a
                    href={`mailto:${contact.details.email}`}
                    className="break-all text-xs text-[#D4AF37] underline decoration-[#D4AF37]/40 underline-offset-4 transition-colors hover:text-[#F5F0E6]"
                  >
                    {contact.details.email}
                  </a>
                </p>
              ) : null}
              <p className="pt-1 text-xs text-[#F5F0E6]/60">{contact.details.businessHours}</p>
            </div>

            <p className="mt-6 border-l-2 border-[#D4AF37]/40 pl-3 text-xs leading-relaxed text-[#F5F0E6]/60">
              {footer.legalNote}
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F5F0E6]/10 pt-7 text-xs text-[#F5F0E6]/60 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {footer.copyrightOwner}. All rights reserved.
          </p>

          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#D4AF37] transition-colors hover:text-[#F5F0E6]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
