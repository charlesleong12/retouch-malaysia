import type { ProductHighlight } from '@/types'

export default function ProductCard({ product }: { product: ProductHighlight }) {
  return (
    <div className="group bg-[#1e3357] border border-white/10 rounded-sm overflow-hidden hover:border-brand-gold/40 hover:shadow-lg hover:shadow-black/30 transition-all duration-200">
      {/* Image placeholder — replace div with next/image when product photos are ready */}
      <div className="aspect-[4/3] bg-[#162840] flex items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
          <div className="w-8 h-8 rounded-sm bg-brand-gold/30" />
        </div>
      </div>

      <div className="p-6">
        <span className="text-xs text-brand-gold font-semibold uppercase tracking-widest">
          {product.category}
        </span>
        <h3 className="text-base font-semibold text-white mt-1.5 mb-2">{product.name}</h3>
        <p className="text-sm text-gray-300 leading-relaxed">{product.shortDesc}</p>
        <a
          href="#contact"
          className="inline-block mt-4 text-sm font-medium text-gray-300 border-b border-brand-gold pb-0.5 hover:text-brand-gold transition-colors duration-150"
        >
          Request info
        </a>
      </div>
    </div>
  )
}
