import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigationItems } from '../data/navigation';
import { useActiveSection } from '../hooks/useActiveSection';
import { BrandMark } from './BrandMark';

const SECTION_IDS = navigationItems.map((item) => item.id);

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  const headerRef = useRef<HTMLElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock background scrolling when mobile overlay menu is open & handle Escape / desktop resize
  useEffect(() => {
    if (!isMobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          isScrolled || isMobileMenuOpen
            ? 'border-b border-[#D4AF37]/30 bg-[#171717]/95 backdrop-blur-md'
            : 'border-b border-[#D4AF37]/15 bg-[#171717]/80 backdrop-blur-sm'
        }`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#D4AF37] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#171717]"
        >
          Skip to main content
        </a>

        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Company Brand / Logo */}
          <div className="flex shrink-0 items-center">
            <a
              href="#home"
              aria-label="ZS Property Consultants — Home"
              onClick={closeMobileMenu}
              className="rounded-none focus-visible:outline-offset-4"
            >
              <BrandMark variant="dark" size="sm" />
            </a>
          </div>

          {/* Center: Desktop Horizontal Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center justify-center lg:flex lg:gap-4 xl:gap-6 2xl:gap-7"
          >
            {navigationItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative whitespace-nowrap py-2 text-[12px] xl:text-[13px] font-medium tracking-wide transition-colors duration-200 ${
                    isActive
                      ? 'text-[#D4AF37]'
                      : 'text-[#F5F0E6]/85 hover:text-[#D4AF37]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-[#D4AF37] transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Business Enquiry CTA (Desktop) */}
          <div className="hidden shrink-0 items-center lg:flex">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 whitespace-nowrap border border-[#D4AF37] bg-[#D4AF37] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171717] transition-colors duration-200 hover:border-[#C29B27] hover:bg-[#C29B27] xl:px-5 xl:py-2.5"
            >
              <span>Business Enquiry</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#D4AF37]/40 text-[#F5F0E6] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] lg:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Overlay Navigation Panel */}
        {isMobileMenuOpen ? (
          <nav
            id="mobile-navigation-panel"
            aria-label="Mobile navigation"
            className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-[#D4AF37]/25 bg-[#171717] px-4 pb-6 pt-3 sm:px-6 lg:hidden"
          >
            <ul className="flex flex-col divide-y divide-[#F5F0E6]/8">
              {navigationItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={closeMobileMenu}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex items-center justify-between border-l-2 px-3 py-3.5 text-sm font-medium tracking-wide transition-colors ${
                        isActive
                          ? 'border-[#D4AF37] bg-[#202020] text-[#D4AF37]'
                          : 'border-transparent text-[#F5F0E6]/85 hover:border-[#D4AF37]/50 hover:text-[#D4AF37]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span className="text-[10px] uppercase tracking-[0.18em] text-[#D4AF37]">
                          Active
                        </span>
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 border-t border-[#D4AF37]/20 pt-5">
              <a
                href="#contact"
                onClick={closeMobileMenu}
                className="flex w-full items-center justify-center gap-2 border border-[#D4AF37] bg-[#D4AF37] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171717] transition-colors hover:bg-[#C29B27]"
              >
                <span>Business Enquiry</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        ) : null}
      </header>

      {/* Backdrop overlay when mobile menu is open (click outside closes menu) */}
      {isMobileMenuOpen ? (
        <div
          aria-hidden="true"
          onClick={closeMobileMenu}
          className="fixed inset-0 top-[4.5rem] z-40 bg-[#171717]/70 backdrop-blur-xs lg:hidden"
        />
      ) : null}
    </>
  );
}
