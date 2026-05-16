import SectionLabel from '@/components/ui/SectionLabel'
import CategoryCard from '@/components/ui/CategoryCard'
import { PRODUCT_CATEGORIES } from '@/lib/constants'

export default function ProductCategoriesSection() {
  return (
    <section id="products" className="section-padding bg-brand-navy">
      <div className="content-container">
        <div className="text-center mb-12">
          <SectionLabel>What We Make</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-4 leading-tight">
            Every Electrical Touch Point, Covered
          </h2>
          <p className="text-gray-300 max-w-xl mx-auto leading-relaxed">
            From the first switch by the entrance to the last socket in the bedroom — reTOUCH
            covers every connection in your home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRODUCT_CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}
