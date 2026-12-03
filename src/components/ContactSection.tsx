import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { buildWhatsAppUrl } from '../lib/contactHelpers';
import { BrandMark } from './BrandMark';
import { BusinessEnquiryForm } from './BusinessEnquiryForm';
import { MotionReveal } from './MotionReveal';
import { SectionHeading } from './SectionHeading';

interface ContactSectionProps {
  preselectedSubject: string;
}

export function ContactSection({ preselectedSubject }: ContactSectionProps) {
  const { contact } = siteConfig;
  const { details } = contact;

  const directWhatsAppUrl = buildWhatsAppUrl(
    details.whatsappNumber,
    'Hello ZS Property Consultants, I would like to enquire about your property consultancy services.'
  );

  return (
    <section id="contact" className="bg-[#F5F0E6] py-20 text-[#171717] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            eyebrow={contact.eyebrow}
            title={contact.title}
            description={contact.description}
            theme="light"
          />
        </MotionReveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Configurable Official Contact Details */}
          <MotionReveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between border border-[#171717]/15 bg-[#FAF7F2] p-7 sm:p-9">
              <div>
                <div className="mb-6 border-b border-[#171717]/10 pb-5">
                  <BrandMark variant="light" size="sm" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                  Consultancy Office
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#171717]">
                  Direct Communication Channels
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#777777]">
                  Connect directly with ZS Property Consultants regarding residential and commercial
                  property advisory in Bengaluru.
                </p>

                <dl className="mt-8 space-y-6">
                  {/* Office Address */}
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D4AF37]/45 bg-[#171717] text-[#D4AF37]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-[#777777]">
                        Office Address
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-[#171717]">
                        {details.addressLine1}
                        <br />
                        {details.addressLine2}
                      </dd>
                    </div>
                  </div>

                  {/* Business Phone */}
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D4AF37]/45 bg-[#171717] text-[#D4AF37]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-[#777777]">
                        Business Phone
                      </dt>
                      <dd className="mt-1 text-sm text-[#171717]">
                        {details.phoneHref ? (
                          <a
                            href={`tel:${details.phoneHref}`}
                            className="font-medium underline decoration-[#D4AF37]/60 underline-offset-4 hover:text-[#777777]"
                          >
                            {details.phoneDisplay}
                          </a>
                        ) : (
                          <span className="text-[#777777]">{details.phoneDisplay}</span>
                        )}
                      </dd>
                    </div>
                  </div>

                  {/* Official Email */}
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D4AF37]/45 bg-[#171717] text-[#D4AF37]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-[#777777]">
                        Official Email
                      </dt>
                      <dd className="mt-1 break-all text-sm text-[#171717]">
                        {details.email ? (
                          <a
                            href={`mailto:${details.email}`}
                            className="font-medium underline decoration-[#D4AF37]/60 underline-offset-4 hover:text-[#777777]"
                          >
                            {details.email}
                          </a>
                        ) : (
                          <span className="text-[#777777]">To be updated (Official Email)</span>
                        )}
                      </dd>
                    </div>
                  </div>

                  {/* Business Hours */}
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D4AF37]/45 bg-[#171717] text-[#D4AF37]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-[#777777]">
                        Consultation Hours
                      </dt>
                      <dd className="mt-1 text-sm text-[#171717]">{details.businessHours}</dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Direct WhatsApp Card — shown only when an official WhatsApp number is configured */}
              {directWhatsAppUrl ? (
                <div className="mt-9 border-t border-[#171717]/12 pt-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#171717]">
                    WhatsApp Business Enquiry
                  </p>
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex w-full items-center justify-center gap-2.5 border border-[#1F6F4A]/45 bg-[#171717] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F5F0E6] transition-colors hover:border-[#25D366] hover:bg-[#163022]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                    <span>Enquire via WhatsApp</span>
                  </a>
                </div>
              ) : null}
            </div>
          </MotionReveal>

          {/* Right Column: Reusable Validated Business Enquiry Form */}
          <MotionReveal delay={0.1} className="lg:col-span-7">
            <BusinessEnquiryForm preselectedSubject={preselectedSubject} />
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
