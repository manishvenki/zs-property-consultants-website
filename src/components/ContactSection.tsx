import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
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
  const { brand, contact } = siteConfig;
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

        {/* Top Grid: Direct Communication Channels & Business Enquiry Form */}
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
                      <dd className="mt-1 break-words text-[13px] text-[#171717] sm:text-sm">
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

                  {/* Business Hours (rendered when confirmed) */}
                  {details.businessHours ? (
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
                  ) : null}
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

        {/* Visit Our Office — Interactive Google Maps Section */}
        <MotionReveal delay={0.12}>
          <div
            id="visit-office"
            className="mt-14 border border-[#171717]/15 bg-[#FAF7F2] p-7 sm:p-9 lg:p-10"
          >
            <div className="mb-8 flex flex-col gap-3 border-b border-[#171717]/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <div className="mb-3 flex items-center gap-3">
                  <span className="h-[1px] w-7 bg-[#D4AF37]" aria-hidden="true" />
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#D4AF37]">
                    Office Location
                  </span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#171717] sm:text-3xl">
                  Visit Our Office
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#777777] sm:text-base">
                  Connect with ZS Property Consultants at our Bengaluru office. We look forward to
                  assisting you with your property requirements.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              {/* Left Side: Office Details & Get Directions CTA */}
              <div className="flex flex-col justify-between border border-[#171717]/12 bg-[#FFFFFF]/80 p-6 sm:p-7 lg:col-span-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                    {brand.name}
                  </p>
                  <h4 className="mt-1.5 font-serif text-xl font-semibold text-[#171717]">
                    Bengaluru Consultancy Office
                  </h4>

                  <dl className="mt-6 space-y-5 text-sm">
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777777]">
                        Office Address
                      </dt>
                      <dd className="mt-1.5 leading-relaxed text-[#171717]">
                        {details.fullAddress}
                      </dd>
                    </div>

                    {details.email ? (
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777777]">
                          Business Email
                        </dt>
                        <dd className="mt-1 break-words text-[13px] sm:text-sm">
                          <a
                            href={`mailto:${details.email}`}
                            className="font-medium text-[#171717] underline decoration-[#D4AF37]/60 underline-offset-4 hover:text-[#777777]"
                          >
                            {details.email}
                          </a>
                        </dd>
                      </div>
                    ) : null}

                    {directWhatsAppUrl ? (
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#777777]">
                          Official WhatsApp Contact
                        </dt>
                        <dd className="mt-1 flex flex-wrap items-center gap-3">
                          <a
                            href={directWhatsAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 font-medium text-[#171717] underline decoration-[#D4AF37]/60 underline-offset-4 hover:text-[#777777]"
                          >
                            <MessageCircle
                              className="h-4 w-4 shrink-0 text-[#1F6F4A]"
                              aria-hidden="true"
                            />
                            <span>{details.phoneDisplay}</span>
                          </a>
                        </dd>
                      </div>
                    ) : null}
                  </dl>
                </div>

                <div className="mt-8 border-t border-[#171717]/10 pt-6">
                  <a
                    href={details.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2.5 border border-[#D4AF37] bg-[#D4AF37] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#171717] transition-colors duration-200 hover:border-[#C29B27] hover:bg-[#C29B27]"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    <span>Get Directions</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right Side: Interactive Google Map Embed */}
              <div className="lg:col-span-7">
                <div className="h-full overflow-hidden rounded-sm border border-[#D4AF37]/40 bg-[#171717]/5">
                  <iframe
                    src={details.googleMapsEmbedUrl}
                    title="ZS Property Consultants — #162, Seppings Road, Bharathinagar, Bengaluru"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block h-[320px] w-full border-0 sm:h-[380px] lg:h-full lg:min-h-[400px]"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
