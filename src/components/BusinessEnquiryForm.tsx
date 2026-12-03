import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Info,
  Mail,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatEnquiryMessage,
  isValidEmailAddress,
  isValidPhoneNumber,
  validateEnquiryForm,
  type EnquiryFormValues,
  type EnquiryValidationErrors,
} from '../lib/contactHelpers';

export const ENQUIRY_AREA_OPTIONS = [
  'Property Buying Assistance',
  'Property Selling Assistance',
  'Property Resale',
  'Property Investment Consultancy',
  'Property Documentation',
  'Property Registration Assistance',
  'ZS Connect Initiative',
  'General Property Consultation',
] as const;

type LaunchedChannel = 'whatsapp' | 'email';

interface BusinessEnquiryFormProps {
  preselectedSubject: string;
}

export function BusinessEnquiryForm({ preselectedSubject }: BusinessEnquiryFormProps) {
  const { contact } = siteConfig;
  const { details } = contact;

  const [values, setValues] = useState<EnquiryFormValues>({
    fullName: '',
    phone: '',
    email: '',
    subject: preselectedSubject || ENQUIRY_AREA_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [activeDraft, setActiveDraft] = useState<{
    channel: LaunchedChannel;
    enquiry: EnquiryFormValues;
  } | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [copyFallbackVisible, setCopyFallbackVisible] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLSelectElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (preselectedSubject) {
      setValues((prev) => ({ ...prev, subject: preselectedSubject }));
      setActiveDraft(null);
      setErrors((prev) => ({ ...prev, subject: undefined }));
    }
  }, [preselectedSubject]);

  const hasPhoneInput = values.phone.trim().length > 0;
  const hasEmailInput = values.email.trim().length > 0;
  const hasWhatsAppConfigured = Boolean(buildWhatsAppUrl(details.whatsappNumber));
  const hasEmailConfigured = Boolean(details.email.trim());

  // Conditional button visibility:
  // - Phone only -> WhatsApp button
  // - Email only -> Email button
  // - Both -> Both buttons
  // - Neither -> Show both so visitor can trigger validation on whichever option they intend
  const showWhatsAppButton = hasWhatsAppConfigured && (hasPhoneInput || !hasEmailInput);
  const showEmailButton = hasEmailConfigured && (hasEmailInput || !hasPhoneInput);

  const draftWhatsAppUrl = activeDraft
    ? buildWhatsAppUrl(details.whatsappNumber, formatEnquiryMessage(activeDraft.enquiry))
    : null;
  const draftMailtoUrl = activeDraft ? buildMailtoUrl(details.email, activeDraft.enquiry) : null;

  const handleFieldChange = (field: keyof EnquiryFormValues, nextValue: string) => {
    const updatedValues = { ...values, [field]: nextValue };
    setValues(updatedValues);
    setActiveDraft(null);
    setCopiedMessage(false);
    setCopyFallbackVisible(false);

    setErrors((prev) => {
      if (Object.keys(prev).length === 0) {
        return prev;
      }

      const nextErrors = { ...prev };

      if (field === 'fullName') {
        if (nextValue.trim().length >= 2) {
          delete nextErrors.fullName;
        }
      } else if (field === 'subject') {
        if (nextValue.trim()) {
          delete nextErrors.subject;
        }
      } else if (field === 'message') {
        if (nextValue.trim().length >= 15) {
          delete nextErrors.message;
        }
      } else if (field === 'phone' || field === 'email') {
        const hasPhone = updatedValues.phone.trim().length > 0;
        const hasEmail = updatedValues.email.trim().length > 0;

        if (hasPhone || hasEmail) {
          delete nextErrors.contactMethod;
        }

        if (field === 'phone') {
          if (!hasPhone && hasEmail) {
            delete nextErrors.phone;
          } else if (hasPhone && isValidPhoneNumber(updatedValues.phone)) {
            delete nextErrors.phone;
          }
          if (hasPhone && !hasEmail) {
            delete nextErrors.email;
          }
        }

        if (field === 'email') {
          if (!hasEmail && hasPhone) {
            delete nextErrors.email;
          } else if (hasEmail && isValidEmailAddress(updatedValues.email)) {
            delete nextErrors.email;
          }
          if (hasEmail && !hasPhone) {
            delete nextErrors.phone;
          }
        }
      }

      return nextErrors;
    });
  };

  const focusFirstInvalidField = (validationErrors: EnquiryValidationErrors) => {
    if (validationErrors.fullName) {
      nameRef.current?.focus();
    } else if (validationErrors.subject) {
      subjectRef.current?.focus();
    } else if (validationErrors.phone) {
      phoneRef.current?.focus();
    } else if (validationErrors.email) {
      emailRef.current?.focus();
    } else if (validationErrors.message) {
      messageRef.current?.focus();
    }
  };

  const handleChannelAction = (channel: LaunchedChannel) => {
    const validationErrors = validateEnquiryForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setActiveDraft(null);
      focusFirstInvalidField(validationErrors);
      return;
    }

    setErrors({});
    const snapshot = { ...values };
    setActiveDraft({ channel, enquiry: snapshot });
    setCopiedMessage(false);
    setCopyFallbackVisible(false);

    if (channel === 'whatsapp') {
      const url = buildWhatsAppUrl(details.whatsappNumber, formatEnquiryMessage(snapshot));
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    } else {
      const url = buildMailtoUrl(details.email, snapshot);
      if (url) {
        window.location.href = url;
      }
    }
  };

  const handleCopyEnquiry = async () => {
    if (!activeDraft) {
      return;
    }
    const text = formatEnquiryMessage(activeDraft.enquiry);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(true);
      setCopyFallbackVisible(false);
      window.setTimeout(() => setCopiedMessage(false), 3000);
    } catch {
      setCopiedMessage(false);
      setCopyFallbackVisible(true);
    }
  };

  const inputBaseClass =
    'mt-2 w-full border px-4 py-3 text-sm text-[#171717] placeholder:text-[#777777]/65 transition-colors focus:outline-none';
  const validInputClass = 'border-[#171717]/20 bg-[#FAF7F2] focus:border-[#D4AF37]';
  const invalidInputClass = 'border-[#B91C1C] bg-[#FEF2F2] focus:border-[#B91C1C]';

  return (
    <div
      id="business-enquiry"
      className="border border-[#171717]/15 bg-[#FFFFFF]/80 p-7 sm:p-9"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#171717]/10 pb-5">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-[#171717]">
            Business Enquiry Form
          </h3>
          <p className="mt-1 text-xs text-[#777777]">
            Provide your details below and continue via WhatsApp or Email.
          </p>
        </div>
        <span className="border border-[#D4AF37]/50 bg-[#F5F0E6] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#171717]">
          Direct Enquiry
        </span>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (showWhatsAppButton && !showEmailButton) {
            handleChannelAction('whatsapp');
          } else if (showEmailButton && !showWhatsAppButton) {
            handleChannelAction('email');
          } else {
            handleChannelAction('whatsapp');
          }
        }}
        noValidate
        className="space-y-5"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Full Name */}
          <div>
            <label
              htmlFor="enquiry-full-name"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#171717]"
            >
              Full Name <span className="text-[#B91C1C]" aria-hidden="true">*</span>
            </label>
            <input
              ref={nameRef}
              id="enquiry-full-name"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              value={values.fullName}
              onChange={(e) => handleFieldChange('fullName', e.target.value)}
              aria-required="true"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'error-full-name' : undefined}
              placeholder="Enter your full name"
              className={`${inputBaseClass} ${
                errors.fullName ? invalidInputClass : validInputClass
              }`}
            />
            {errors.fullName ? (
              <p
                id="error-full-name"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.fullName}</span>
              </p>
            ) : null}
          </div>

          {/* Enquiry Area */}
          <div>
            <label
              htmlFor="enquiry-subject"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#171717]"
            >
              Enquiry Area <span className="text-[#B91C1C]" aria-hidden="true">*</span>
            </label>
            <select
              ref={subjectRef}
              id="enquiry-subject"
              name="subject"
              required
              value={values.subject}
              onChange={(e) => handleFieldChange('subject', e.target.value)}
              aria-required="true"
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'error-subject' : undefined}
              className={`${inputBaseClass} ${
                errors.subject ? invalidInputClass : validInputClass
              }`}
            >
              {ENQUIRY_AREA_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.subject ? (
              <p
                id="error-subject"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.subject}</span>
              </p>
            ) : null}
          </div>
        </div>

        {/* Contact Method Guidance Banner */}
        <div
          className={`border px-4 py-2.5 text-xs ${
            errors.contactMethod
              ? 'border-[#B91C1C]/50 bg-[#FEF2F2] text-[#B91C1C]'
              : 'border-[#171717]/10 bg-[#FAF7F2] text-[#777777]'
          }`}
        >
          {errors.contactMethod
            ? errors.contactMethod
            : 'Provide a Phone Number for WhatsApp, an Email Address for Email, or both.'}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Phone Number */}
          <div>
            <label
              htmlFor="enquiry-phone"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#171717]"
            >
              Phone Number <span className="font-normal text-[#777777]">(WhatsApp)</span>
            </label>
            <input
              ref={phoneRef}
              id="enquiry-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(e) => handleFieldChange('phone', e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'error-phone' : undefined}
              placeholder="+91 XXXXX XXXXX"
              className={`${inputBaseClass} ${
                errors.phone ? invalidInputClass : validInputClass
              }`}
            />
            {errors.phone ? (
              <p
                id="error-phone"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.phone}</span>
              </p>
            ) : null}
          </div>

          {/* Email Address */}
          <div>
            <label
              htmlFor="enquiry-email"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#171717]"
            >
              Email Address <span className="font-normal text-[#777777]">(Email)</span>
            </label>
            <input
              ref={emailRef}
              id="enquiry-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'error-email' : undefined}
              placeholder="name@example.com"
              className={`${inputBaseClass} ${
                errors.email ? invalidInputClass : validInputClass
              }`}
            />
            {errors.email ? (
              <p
                id="error-email"
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            ) : null}
          </div>
        </div>

        {/* Requirement / Message */}
        <div>
          <label
            htmlFor="enquiry-message"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#171717]"
          >
            Requirement / Message <span className="text-[#B91C1C]" aria-hidden="true">*</span>
          </label>
          <textarea
            ref={messageRef}
            id="enquiry-message"
            name="message"
            rows={4}
            required
            value={values.message}
            onChange={(e) => handleFieldChange('message', e.target.value)}
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'error-message' : undefined}
            placeholder="Share brief details regarding your property requirement, preferred Bengaluru locality, or consultation query..."
            className={`${inputBaseClass} resize-y ${
              errors.message ? invalidInputClass : validInputClass
            }`}
          />
          {errors.message ? (
            <p
              id="error-message"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C1C]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.message}</span>
            </p>
          ) : null}
        </div>

        {/* Privacy Notice */}
        <div className="flex items-start gap-3 border border-[#171717]/12 bg-[#F5F0E6] p-4 text-xs leading-relaxed text-[#777777]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
          <p>{contact.backendNotice}</p>
        </div>

        {/* Conditional Action Buttons */}
        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
          {showWhatsAppButton ? (
            <button
              type="button"
              onClick={() => handleChannelAction('whatsapp')}
              className="inline-flex items-center justify-center gap-2.5 border border-[#1F6F4A]/50 bg-[#171717] px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#F5F0E6] transition-colors duration-200 hover:border-[#25D366] hover:bg-[#163022]"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
              <span>Enquire via WhatsApp</span>
            </button>
          ) : null}

          {showEmailButton ? (
            <button
              type="button"
              onClick={() => handleChannelAction('email')}
              className="inline-flex items-center justify-center gap-2.5 border border-[#D4AF37] bg-[#D4AF37] px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#171717] transition-colors duration-200 hover:border-[#C29B27] hover:bg-[#C29B27]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Enquire via Email</span>
            </button>
          ) : null}
        </div>
      </form>

      {/* Prepared Draft Confirmation & Fallback Panel */}
      {activeDraft ? (
        <div
          role="region"
          aria-label="Prepared enquiry confirmation"
          aria-live="polite"
          className="mt-7 border border-[#D4AF37] bg-[#171717] p-6 text-[#F5F0E6]"
        >
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            <div>
              <h4 className="font-serif text-lg font-semibold text-[#F5F0E6]">
                {activeDraft.channel === 'whatsapp'
                  ? 'WhatsApp Enquiry Prepared — Press Send in WhatsApp'
                  : 'Email Draft Prepared — Press Send in Your Email App'}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F5F0E6]/80">
                {activeDraft.channel === 'whatsapp'
                  ? 'WhatsApp has been opened with your pre-filled enquiry. Your message is not sent automatically—please review and press Send in WhatsApp to complete your enquiry.'
                  : 'Your default email application has been opened with a pre-filled draft. Your email is not sent automatically—please review and press Send in your email application.'}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            {activeDraft.channel === 'whatsapp' && draftWhatsAppUrl ? (
              <a
                href={draftWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#25D366]/60 bg-[#202020] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F0E6] transition-colors hover:border-[#25D366] hover:text-[#25D366]"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                <span>Open WhatsApp Again</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}

            {activeDraft.channel === 'email' && draftMailtoUrl ? (
              <a
                href={draftMailtoUrl}
                className="inline-flex items-center gap-2 bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#171717] transition-colors hover:bg-[#C29B27]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Open Email Draft Again</span>
              </a>
            ) : null}

            <button
              type="button"
              onClick={handleCopyEnquiry}
              className="inline-flex items-center gap-2 border border-[#F5F0E6]/30 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#F5F0E6] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              {copiedMessage ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                  <span>Copied Enquiry Details</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Enquiry Details</span>
                </>
              )}
            </button>
          </div>

          {copyFallbackVisible ? (
            <div className="mt-4 border-t border-[#F5F0E6]/15 pt-4">
              <p className="mb-2 text-xs text-[#F5F0E6]/75">
                Clipboard access was blocked by your browser. Copy your formatted enquiry below:
              </p>
              <textarea
                readOnly
                rows={9}
                value={formatEnquiryMessage(activeDraft.enquiry)}
                onFocus={(e) => e.currentTarget.select()}
                className="w-full border border-[#D4AF37]/40 bg-[#202020] p-3 text-xs text-[#F5F0E6]"
              />
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
