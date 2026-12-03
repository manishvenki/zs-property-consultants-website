export interface EnquiryFormValues {
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export interface EnquiryValidationErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  subject?: string;
  message?: string;
  contactMethod?: string;
}

export const ENQUIRY_EMAIL_SUBJECT = 'New Business Enquiry | ZS Property Consultants';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Checks whether a phone string contains 10 to 15 numeric digits.
 */
export function isValidPhoneNumber(phone: string): boolean {
  const digits = phone.replace(/[\s\-()+.]/g, '');
  return /^\d{10,15}$/.test(digits);
}

/**
 * Checks whether an email string matches a standard email format.
 */
export function isValidEmailAddress(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

/**
 * Normalizes a WhatsApp number to international digits only (no '+', spaces, or hyphens).
 */
export function normalizeWhatsAppNumber(whatsappNumber: string): string {
  return whatsappNumber.replace(/\D/g, '');
}

/**
 * Validates contact enquiry fields strictly on the frontend.
 * Requires Full Name, Enquiry Area, Requirement/Message, and at least one valid contact method (Phone or Email).
 */
export function validateEnquiryForm(values: EnquiryFormValues): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};

  const trimmedName = values.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please select an enquiry area.';
  }

  const trimmedPhone = values.phone.trim();
  const trimmedEmail = values.email.trim();

  const hasPhone = trimmedPhone.length > 0;
  const hasEmail = trimmedEmail.length > 0;

  if (!hasPhone && !hasEmail) {
    const missingContactMsg = 'Please provide at least a valid phone number or email address.';
    errors.contactMethod = missingContactMsg;
    errors.phone = 'Enter a phone number or email address.';
    errors.email = 'Enter an email address or phone number.';
  } else {
    if (hasPhone && !isValidPhoneNumber(trimmedPhone)) {
      errors.phone = 'Please enter a valid 10 to 15 digit phone number.';
    }
    if (hasEmail && !isValidEmailAddress(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }
  }

  const trimmedMessage = values.message.trim();
  if (!trimmedMessage) {
    errors.message = 'Please enter your requirement or message.';
  } else if (trimmedMessage.length < 15) {
    errors.message = 'Please provide at least 15 characters describing your requirement.';
  }

  return errors;
}

/**
 * Formats enquiry details into the official structured plain-text message for WhatsApp, Email, and Copy fallback.
 */
export function formatEnquiryMessage(values: EnquiryFormValues): string {
  const phoneText = values.phone.trim() || 'Not provided';
  const emailText = values.email.trim() || 'Not provided';

  return [
    'Hello ZS Property Consultants,',
    '',
    'I would like to make a business enquiry.',
    '',
    `Full Name: ${values.fullName.trim()}`,
    `Enquiry Area: ${values.subject.trim()}`,
    `Phone Number: ${phoneText}`,
    `Email Address: ${emailText}`,
    '',
    'Requirement:',
    values.message.trim(),
    '',
    'Please contact me regarding this enquiry.',
    'Thank you.',
  ].join('\n');
}

/**
 * Builds a wa.me click-to-chat URL (compatible with WhatsApp mobile app & WhatsApp Web)
 * using digits-only international formatting and encodeURIComponent().
 */
export function buildWhatsAppUrl(whatsappNumber: string, text?: string): string | null {
  const digitsOnly = normalizeWhatsAppNumber(whatsappNumber);
  if (!digitsOnly) {
    return null;
  }
  const base = `https://wa.me/${digitsOnly}`;
  if (!text) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(text)}`;
}

/**
 * Builds a mailto URL with properly encoded subject and body for the configured business email.
 */
export function buildMailtoUrl(email: string, values?: EnquiryFormValues): string | null {
  const trimmed = email.trim();
  if (!trimmed) {
    return null;
  }
  if (!values) {
    return `mailto:${trimmed}`;
  }
  const body = formatEnquiryMessage(values);
  return `mailto:${trimmed}?subject=${encodeURIComponent(ENQUIRY_EMAIL_SUBJECT)}&body=${encodeURIComponent(body)}`;
}
