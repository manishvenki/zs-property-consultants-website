import { productsData, productsSectionMeta } from '../data/products';
import { SectionHeading } from '../components/SectionHeading';
import { ProductCard } from '../components/ProductCard';
import { MotionReveal } from '../components/MotionReveal';

export function ProductsSection() {
  const isSingleProduct = productsData.length === 1;
  const gridClassName =
    productsData.length === 2
      ? 'mt-14 mx-auto grid max-w-5xl grid-cols-1 gap-7 md:grid-cols-2'
      : 'mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section id="products" className="bg-[#171717] py-20 text-[#F5F0E6] sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow={productsSectionMeta.eyebrow}
              title={productsSectionMeta.title}
              description={productsSectionMeta.description}
              theme="dark"
            />
            <div className="shrink-0 border border-[#D4AF37]/30 bg-[#202020] px-4 py-3 text-xs text-[#F5F0E6]/75">
              <span className="font-medium text-[#D4AF37]">Transparency Note:</span> Product
              availability is displayed only upon official confirmation.
            </div>
          </div>
        </MotionReveal>

        {isSingleProduct ? (
          <div className="mt-14">
            <MotionReveal>
              <div className="mx-auto max-w-4xl">
                <ProductCard product={productsData[0]} layout="horizontal" />
              </div>
            </MotionReveal>
          </div>
        ) : (
          <div className={gridClassName}>
            {productsData.map((product, index) => (
              <MotionReveal key={product.id} delay={index * 0.06}>
                <ProductCard product={product} />
              </MotionReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
