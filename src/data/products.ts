export type ProductStatus =
  | 'In Development'
  | 'Under Maintenance'
  | 'Coming Soon'
  | 'Available';

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  description: string;
  status: ProductStatus;
  image: string;
  imageAlt: string;
  externalUrl?: string;
  externalUrlLabel?: string;
  highlights?: string[];
}

export const productsSectionMeta = {
  eyebrow: 'Property Initiatives',
  title: 'Focused Initiatives Supporting Property Guidance',
  description:
    'Alongside direct real estate advisory, ZS Property Consultants is developing ZS Connect to strengthen property enquiry communication and client coordination. Statuses below reflect current progress.',
};

/**
 * Extend this array only as new confirmed property-related initiatives are introduced.
 * Keep status strictly accurate ('In Development' | 'Under Maintenance' | 'Coming Soon' | 'Available').
 */
export const productsData: ProductItem[] = [
  {
    id: 'zs-connect-platform',
    name: 'ZS Connect',
    category: 'Official Property Initiative',
    description:
      'An official property coordination initiative under ZS Property Consultants, structured to organize property enquiries, client communication, and real-estate consultation workflows.',
    status: 'In Development',
    image: '/images/zs-connect-architecture.jpg',
    imageAlt: 'Modern architectural geometry representing the ZS Connect initiative',
    externalUrl: '#zs-connect',
    externalUrlLabel: 'View Project Overview',
    highlights: ['Flagship ZS property initiative', 'Organized enquiry coordination'],
  },
];
