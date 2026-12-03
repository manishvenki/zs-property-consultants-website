import { siteConfig } from '../data/siteConfig';

interface BrandMarkProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md';
}

/**
 * Displays the official ZS Property Consultants Badge alongside the readable brand wordmark.
 * Preserves natural aspect ratio with object-contain and wraps cleanly on narrow mobile screens.
 */
export function BrandMark({ variant = 'dark', size = 'md' }: BrandMarkProps) {
  const { logo, name, tagline } = siteConfig.brand;

  const textColor = variant === 'dark' ? 'text-[#F5F0E6]' : 'text-[#171717]';
  const subTextColor = variant === 'dark' ? 'text-[#F5F0E6]/65' : 'text-[#777777]';
  const isCompact = size === 'sm';

  return (
    <div className="inline-flex max-w-full min-w-0 items-center gap-2.5 sm:gap-3 select-none">
      <img
        src={logo.src}
        alt={logo.alt}
        width={isCompact ? 44 : 64}
        height={isCompact ? 44 : 64}
        decoding="async"
        className={`w-auto shrink-0 object-contain ${
          isCompact ? 'h-9 sm:h-11' : 'h-12 sm:h-16'
        }`}
      />
      <div className="flex min-w-0 flex-col leading-tight">
        <span
          className={`font-serif font-semibold tracking-wide sm:whitespace-nowrap ${
            isCompact ? 'text-sm sm:text-base xl:text-[1.0625rem]' : 'text-base sm:text-lg'
          } ${textColor}`}
        >
          {name}
        </span>
        <span
          className={`uppercase sm:whitespace-nowrap ${
            isCompact
              ? 'hidden text-[9px] tracking-[0.14em] sm:block xl:text-[10px]'
              : 'text-[10px] tracking-[0.14em] sm:text-[11px] sm:tracking-[0.18em]'
          } ${subTextColor}`}
        >
          {tagline}
        </span>
      </div>
    </div>
  );
}
