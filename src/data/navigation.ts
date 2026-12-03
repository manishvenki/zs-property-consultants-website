export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const navigationItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'management', label: 'What We Manage', href: '#management' },
  { id: 'products', label: 'Our Products', href: '#products' },
  { id: 'zs-connect', label: 'ZS Connect', href: '#zs-connect' },
  { id: 'contact', label: 'Contact Us', href: '#contact' },
];
