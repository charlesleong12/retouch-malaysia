import SectionLabel from '@/components/ui/SectionLabel'
import ProductCard from '@/components/ui/ProductCard'
import { PRODUCT_HIGHLIGHTS } from '@/lib/constants'

export default function ProductHighlightsSection() {
  return (
    <section className="section-padding bg-[#14213a]">
      <div className="content-container">
        <div className="text-center mb-12">
          <SectionLabel>Featured Products</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-4 leading-tight">
            Precision in Every Detail
          </h2>
          <p className="text-gray-300 max-w-lg mx-auto leading-relaxed">
            Explore our most popular products — each designed with safety, style, and everyday
            Malaysian living in mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCT_HIGHLIGHTS.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Additional 2 products */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 max-w-2xl mx-auto">
          {PRODUCT_HIGHLIGHTS.slice(3).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-300 border-b-2 border-brand-gold pb-0.5 hover:text-brand-gold transition-colors duration-150"
          >
            Request our full product catalogue
          </a>
        </div>
      </div>
    </section>
  )
}
