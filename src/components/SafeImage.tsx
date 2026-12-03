import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackLabel?: string;
}

/**
 * Renders an image using WebP with automatic fallback to the original source and graceful error state.
 */
export function SafeImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  loading = 'lazy',
  fetchPriority = 'auto',
  fallbackLabel = 'ZS Property Consultants',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center border border-[#D4AF37]/20 bg-[#202020] p-6 text-center text-[#F5F0E6]/70"
      >
        <Building2 className="mb-3 h-8 w-8 text-[#D4AF37]/70" strokeWidth={1.3} />
        <span className="font-serif text-sm tracking-wide text-[#F5F0E6]/85">{fallbackLabel}</span>
      </div>
    );
  }

  const webpSrc = src.endsWith('.jpg') ? `${src.slice(0, -4)}.webp` : null;

  if (webpSrc) {
    return (
      <picture className="block h-full w-full">
        <source srcSet={webpSrc} type="image/webp" />
        <img
          src={src}
          alt={alt}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding="async"
          onError={() => setHasError(true)}
          className={className}
        />
      </picture>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
