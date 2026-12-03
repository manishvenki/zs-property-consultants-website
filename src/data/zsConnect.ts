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
  configNote: string;
}

export const zsConnectData: ZSConnectConfig = {
  eyebrow: 'Official Initiative • ZS Property Consultants',
  title: 'ZS Connect',
  subtitle: 'A Dedicated Digital Initiative by ZS Property Consultants',
  status: 'In Development',
  introduction:
    'ZS Connect is an official project under ZS Property Consultants, created to bring greater structure, clarity, and continuity to how property consultancy interactions and business workflows are coordinated.',
  purposeTitle: 'Project Purpose',
  purposeText:
    'Designed around real operational needs observed in Bengaluru property advisory—organizing enquiries, aligning stakeholders, and supporting disciplined communication without unnecessary complexity.',
  visionTitle: 'Long-Term Vision',
  visionText:
    'To evolve responsibly alongside ZS Property Consultants’ core advisory practice as a dependable digital companion for transparent property coordination.',
  highlights: [
    {
      label: 'Identity',
      title: 'Built Under ZS Property Consultants',
      description:
        'Governed by the same principles of discretion, accuracy, and client-first accountability that define our consultancy practice.',
    },
    {
      label: 'Focus',
      title: 'Structured Operational Alignment',
      description:
        'Conceived to organize property-related information flows, follow-ups, and consultation touchpoints cleanly.',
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
      title: 'Structured Enquiry & Request Handling',
      description:
        'A clean framework intended to keep property enquiries and consultation follow-ups well organized.',
    },
    {
      title: 'Clear Property Information Presentation',
      description:
        'Focused on structured, readable property briefs and milestone visibility rather than cluttered marketplace noise.',
    },
    {
      title: 'Consultancy-Aligned Coordination',
      description:
        'Tailored specifically to support ZS Property Consultants’ advisory workflows and client communication standards.',
    },
  ],
  image: '/images/zs-connect-architecture.jpg',
  imageAlt:
    'Contemporary stone and bronze-tinted glass Bengaluru architecture representing ZS Connect',
  externalProjectUrl: '',
  ctaLabel: 'Enquire About ZS Connect',
  configNote:
    'Confirmed capabilities, public URL, and release milestones can be updated centrally in src/data/zsConnect.ts once finalized by leadership.',
};
