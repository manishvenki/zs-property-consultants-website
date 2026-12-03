import officialBadgeLogo from '../logo/ZS Property Consultants Badge.png';

export interface LogoConfig {
  /** Official company logo imported directly from src/logo/. */
  src: string;
  alt: string;
}

export interface ContactConfig {
  /** Business phone number for display (leave empty string until confirmed). */
  phoneDisplay: string;
  /** E.164 phone number for tel: links, e.g. '+919800000000' (leave empty until confirmed). */
  phoneHref: string;
  /** Official business email address (leave empty until confirmed). */
  email: string;
  /** Official Bengaluru office street address (configurable). */
  addressLine1: string;
  addressLine2: string;
  cityRegion: string;
  /**
   * WhatsApp number in international format without '+' or spaces (e.g. '919800000000').
   * Leave empty until the official business WhatsApp number is configured.
   */
  whatsappNumber: string;
  businessHours: string;
  /** Exact Google Maps share link for Get Directions. */
  googleMapsUrl: string;
  /** Standard public Google Maps embed URL resolved from the official location. */
  googleMapsEmbedUrl: string;
  /** Complete formatted single-string office address. */
  fullAddress: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    shortMark: string;
    tagline: string;
    locationLabel: string;
    logo: LogoConfig;
  };
  hero: {
    eyebrow: string;
    headline: string;
    supportingText: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    backgroundImage: string;
    backgroundImageAlt: string;
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    paragraphs: string[];
    image: string;
    imageAlt: string;
    pillars: {
      title: string;
      description: string;
    }[];
    vision: {
      title: string;
      statement: string;
    };
    mission: {
      title: string;
      statement: string;
    };
    configurableNote: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    details: ContactConfig;
    backendNotice: string;
  };
  footer: {
    summary: string;
    legalNote: string;
    copyrightOwner: string;
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    name: 'ZS Property Consultants',
    shortMark: 'ZS',
    tagline: 'Property Consultancy & Business Solutions',
    locationLabel: 'Bengaluru, Karnataka, India',
    logo: {
      src: officialBadgeLogo,
      alt: 'ZS Property Consultants Logo',
    },
  },
  hero: {
    eyebrow: 'Bengaluru, Karnataka • Real Estate Consultancy',
    headline: 'Building Trust. Creating Property Opportunities.',
    supportingText:
      'Professional property consultancy, trusted guidance and business solutions designed around your needs.',
    primaryCtaLabel: 'Explore Our Services',
    secondaryCtaLabel: 'Contact Us',
    backgroundImage: '/images/hero-bengaluru-residence.jpg',
    backgroundImageAlt:
      'Contemporary South Indian luxury residence in Bengaluru featuring natural stone and warm timber architecture at dusk',
  },
  about: {
    eyebrow: 'About ZS Property Consultants',
    title: 'Disciplined Counsel Rooted in Bengaluru Real Estate',
    lead: 'ZS Property Consultants is a Bengaluru-based property consultancy committed to structured guidance, clear communication, and reliable coordination across residential and commercial property journeys.',
    paragraphs: [
      'Navigating property decisions requires clarity, patience, and dependable coordination. We work alongside buyers, sellers, property owners, and prospective investors to bring structure to every stage of a real-estate engagement—from initial requirement discovery to documentation and registration coordination.',
      'Our approach is built on transparent dialogue rather than pressure. We focus on understanding each client’s specific objectives, presenting verified information clearly, and coordinating thoughtfully with relevant stakeholders so decisions can be made with confidence.',
    ],
    image: '/images/about-courtyard-stone.jpg',
    imageAlt:
      'Modern Bengaluru architectural courtyard with honed natural stone flooring and vertical teak timber screens',
    pillars: [
      {
        title: 'Who We Are',
        description:
          'An independent property consultancy operating in Bengaluru, Karnataka, dedicated to ethical real-estate advisory and organized client support.',
      },
      {
        title: 'Business Approach',
        description:
          'We combine local market familiarity with disciplined workflow coordination, ensuring enquiries, visits, and paperwork progress smoothly.',
      },
      {
        title: 'Commitment to Transparency',
        description:
          'Clear expectations, straightforward communication, and honest representation of property information at every step.',
      },
      {
        title: 'Service Philosophy',
        description:
          'Long-term credibility matters more than quick transactions. Every client mandate is handled with discretion and diligence.',
      },
    ],
    vision: {
      title: 'Our Vision',
      statement:
        'To be a trusted name in Bengaluru property consultancy, recognized for integrity, structured operations, and modern client-focused business solutions.',
    },
    mission: {
      title: 'Our Mission',
      statement:
        'To deliver attentive property advisory, dependable coordination, and purposeful digital initiatives that simplify how clients evaluate and complete property transactions.',
    },
    configurableNote:
      'Company registration details, leadership profiles, and specific corporate credentials can be updated centrally in siteConfig.ts as finalized.',
  },
  contact: {
    eyebrow: 'Contact Us',
    title: 'Begin a Conversation With Our Consultancy',
    description:
      'Reach out regarding residential or commercial property buying, selling, resale, documentation coordination, or our digital initiatives.',
    details: {
      // Configure official business details below before production launch.
      phoneDisplay: '+91 76768 96491',
      phoneHref: '+917676896491',
      email: 'zspropertyconsultants76@gmail.com',
      addressLine1: '#162, Seppings Road, Bharathinagar',
      addressLine2: 'Bengaluru, Karnataka – 560001, India',
      cityRegion: 'Bengaluru, Karnataka, India',
      fullAddress: '#162, Seppings Road, Bharathinagar, Bengaluru, Karnataka – 560001, India.',
      whatsappNumber: '917676896491',
      businessHours: 'Monday – Saturday | Hours to be confirmed',
      googleMapsUrl: 'https://maps.app.goo.gl/zP6ai9B2p2BdtfiFA',
      googleMapsEmbedUrl:
        'https://maps.google.com/maps?q=12.9916397,77.6096267&z=17&output=embed',
    },
    backendNotice:
      'Your enquiry details are not stored or submitted to a website server. Choosing WhatsApp or Email prepares your enquiry so you can review and complete sending directly in your own application.',
  },
  footer: {
    summary:
      'ZS Property Consultants provides structured real-estate consultancy, coordination, and emerging digital solutions from Bengaluru, Karnataka.',
    legalNote:
      'Consultancy services do not constitute formal legal representation or guaranteed investment returns. Clients are encouraged to obtain independent legal verification where required.',
    copyrightOwner: 'ZS Property Consultants',
  },
};
