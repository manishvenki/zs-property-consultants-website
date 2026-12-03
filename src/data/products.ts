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
  eyebrow: 'Products & Digital Initiatives',
  title: 'Purpose-Built Initiatives Beyond Advisory',
  description:
    'Alongside property consultancy, ZS Property Consultants is building practical digital initiatives designed to strengthen coordination and service clarity. Statuses below reflect current development progress.',
};

/**
 * Extend this array as new confirmed products or digital initiatives are introduced.
 * Keep status strictly accurate ('In Development' | 'Under Maintenance' | 'Coming Soon' | 'Available').
 */
export const productsData: ProductItem[] = [
  {
    id: 'zs-connect-platform',
    name: 'ZS Connect',
    category: 'Official Digital Initiative',
    description:
      'An official digital project under ZS Property Consultants, structured to support organized property communication and consultancy workflows.',
    status: 'In Development',
    image: '/images/zs-connect-architecture.jpg',
    imageAlt: 'Modern architectural geometry representing the ZS Connect initiative',
    externalUrl: '#zs-connect',
    externalUrlLabel: 'View Project Overview',
    highlights: ['Flagship ZS initiative', 'Structured architecture'],
  },
];
