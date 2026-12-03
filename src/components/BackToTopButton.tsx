import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface BackToTopButtonProps {
  /** Scroll distance in pixels before the button becomes visible. Defaults to 300. */
  threshold?: number;
}

/**
 * Floating circular Back-to-Top button styled with Theme 03 Charcoal, Royal Gold, and Ivory.
 * Placed at z-30 so it stays above page content without overlapping the mobile navigation drawer (z-40/z-50).
 */
export function BackToTopButton({ threshold = 300 }: BackToTopButtonProps) {
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          key="back-to-top-wrapper"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 z-30 sm:bottom-8 sm:right-8"
        >
          <div className="group relative flex items-center">
            {/* Desktop Hover / Keyboard Focus Tooltip */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap border border-[#D4AF37]/40 bg-[#171717] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F5F0E6] opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100 md:block"
            >
              Back to Top
            </span>

            <button
              type="button"
              onClick={handleScrollToTop}
              aria-label="Back to top"
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/70 bg-[#171717] text-[#D4AF37] shadow-lg shadow-black/30 transition-all duration-200 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#171717] active:scale-95 active:bg-[#D4AF37] active:text-[#171717] motion-safe:md:hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#D4AF37] focus-visible:outline-offset-3"
            >
              <ArrowUp className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
