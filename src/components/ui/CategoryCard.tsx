import {
  ToggleLeft,
  Plug,
  Bell,
  Wifi,
  Zap,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react'
import type { ProductCategory } from '@/types'

const ICONS: Record<string, LucideIcon> = {
  ToggleLeft,
  Plug,
  Bell,
  Wifi,
  Zap,
}

export default function CategoryCard({ category }: { category: ProductCategory }) {
  const Icon = ICONS[category.icon] ?? ToggleLeft

  return (
    <div className="group flex flex-col gap-4 p-8 bg-[#1e3357] border border-white/10 rounded-sm hover:border-brand-gold hover:shadow-lg hover:shadow-black/20 transition-all duration-200">
      <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center">
        <Icon size={22} className="text-brand-gold" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-white mb-2">{category.name}</h3>
        <p className="text-sm text-gray-300 leading-relaxed">{category.description}</p>
      </div>
      <a
        href="#contact"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-gold hover:gap-2.5 transition-all duration-150 mt-auto"
      >
        Enquire now <ArrowRight size={14} />
      </a>
    </div>
  )
}
