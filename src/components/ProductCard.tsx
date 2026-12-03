import { ArrowUpRight } from 'lucide-react';
import type { ProductItem, ProductStatus } from '../data/products';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: ProductItem;
  layout?: 'vertical' | 'horizontal';
}

const STATUS_BADGE_STYLES: Record<ProductStatus, string> = {
  'In Development': 'border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#D4AF37]',
  'Under Maintenance': 'border-[#F5F0E6]/35 bg-[#F5F0E6]/10 text-[#F5F0E6]',
  'Coming Soon': 'border-[#F5F0E6]/25 bg-[#171717] text-[#F5F0E6]/80',
  Available: 'border-[#D4AF37] bg-[#D4AF37] text-[#171717]',
};

export function ProductCard({ product, layout = 'vertical' }: ProductCardProps) {
  const isInternalAnchor = Boolean(product.externalUrl?.startsWith('#'));
  const isHorizontal = layout === 'horizontal';

  return (
    <article
      className={`group flex h-full overflow-hidden border border-[#D4AF37]/25 bg-[#202020] transition-colors duration-300 hover:border-[#D4AF37]/60 ${
        isHorizontal ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      {/* Product Visual */}
      <div
        className={`relative overflow-hidden bg-[#171717] ${
          isHorizontal
            ? 'aspect-[16/10] w-full md:aspect-auto md:w-5/12 md:shrink-0'
            : 'aspect-[16/10] w-full'
        }`}
      >
        <SafeImage
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          fallbackLabel={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-transparent to-transparent"
        />
        <span
          className={`absolute left-4 top-4 border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] backdrop-blur-xs ${
            STATUS_BADGE_STYLES[product.status]
          }`}
        >
          {product.status}
        </span>
      </div>

      {/* Product Body */}
      <div
        className={`flex flex-1 flex-col justify-between ${
          isHorizontal ? 'p-7 sm:p-9' : 'p-6 sm:p-7'
        }`}
      >
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#D4AF37]">
            {product.category}
          </p>
          <h3 className="mt-2 font-serif text-xl font-semibold text-[#F5F0E6] sm:text-2xl">
            {product.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#F5F0E6]/75 sm:text-base">
            {product.description}
          </p>

          {product.highlights && product.highlights.length > 0 ? (
            <ul className="mt-5 flex flex-wrap gap-2">
              {product.highlights.map((tag) => (
                <li
                  key={tag}
                  className="border border-[#F5F0E6]/12 bg-[#171717]/70 px-2.5 py-1 text-[11px] text-[#F5F0E6]/75"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {product.externalUrl ? (
          <div className="mt-6 border-t border-[#F5F0E6]/10 pt-5">
            <a
              href={product.externalUrl}
              target={isInternalAnchor ? undefined : '_blank'}
              rel={isInternalAnchor ? undefined : 'noopener noreferrer'}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#D4AF37] transition-colors hover:text-[#F5F0E6]"
            >
              <span>{product.externalUrlLabel ?? 'Explore Initiative'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        ) : null}
      </div>
    </article>
  );
}
