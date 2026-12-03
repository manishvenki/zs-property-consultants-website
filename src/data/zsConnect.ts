import type { ProductStatus } from './products';

export interface ZSConnectConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  status: ProductStatus;
  introduction: string;
  purposeTitle: string;
  purposeText: string;
  visionTitle: string;
  visionText: string;
  highlights: {
    label: string;
    title: string;
    description: string;
  }[];
  featureFramework: {
    title: string;
    description: string;
  }[];
  image: string;
  imageAlt: string;
  /**
   * Optional official external project URL once available.
   * Leave empty string '' when no public URL is active yet.
   */
  externalProjectUrl: string;
  ctaLabel: string;
}

export const zsConnectData: ZSConnectConfig = {
  eyebrow: 'Official Initiative • ZS Property Consultants',
  title: 'ZS Connect',
  subtitle: 'An Official Property Initiative by ZS Property Consultants',
  status: 'In Development',
  introduction:
    'ZS Connect is an official project under ZS Property Consultants, created to bring greater structure, clarity, and continuity to property enquiries, client coordination, and real-estate consultation workflows.',
  purposeTitle: 'Project Purpose',
  purposeText:
    'Designed around real operational needs observed in Bengaluru property consultancy—organizing property enquiries, aligning buyers and sellers, and supporting disciplined communication without unnecessary complexity.',
  visionTitle: 'Long-Term Vision',
  visionText:
    'To evolve alongside ZS Property Consultants’ real estate advisory practice as a dependable companion for transparent property coordination and client communication.',
  highlights: [
    {
      label: 'Identity',
      title: 'Built Under ZS Property Consultants',
      description:
        'Governed by the same principles of discretion, accuracy, and client-first accountability that define our property consultancy.',
    },
    {
      label: 'Focus',
      title: 'Property Enquiry & Visit Alignment',
      description:
        'Conceived to organize property-related information, follow-ups, and consultation touchpoints cleanly.',
    },
    {
      label: 'Progress',
      title: 'Measured, Transparent Rollout',
      description:
        'Currently progressing through structured planning and development; verified capabilities will be published upon confirmation.',
    },
  ],
  featureFramework: [
    {
      title: 'Structured Property Enquiry Handling',
      description:
        'A clean framework intended to keep buying, selling, resale, and consultation enquiries well organized.',
    },
    {
      title: 'Clear Property Information Presentation',
      description:
        'Focused on structured, readable property briefs and milestone visibility rather than cluttered marketplace noise.',
    },
    {
      title: 'Consultancy-Aligned Client Coordination',
      description:
        'Tailored specifically to support ZS Property Consultants’ real-estate advisory workflows and client communication standards.',
    },
  ],
  image: '/images/zs-connect-architecture.jpg',
  imageAlt:
    'Contemporary stone and bronze-tinted glass Bengaluru architecture representing ZS Connect',
  externalProjectUrl: '',
  ctaLabel: 'Enquire About ZS Connect',
};
