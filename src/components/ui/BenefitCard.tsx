import {
  ShieldCheck,
  Sparkles,
  Award,
  BadgeCheck,
  Tag,
  Headphones,
  type LucideIcon,
} from 'lucide-react'
import type { Benefit } from '@/types'

const ICONS: Record<string, LucideIcon> = {
  ShieldCheck,
  Sparkles,
  Award,
  BadgeCheck,
  Tag,
  Headphones,
}

export default function BenefitCard({ benefit }: { benefit: Benefit }) {
  const Icon = ICONS[benefit.icon] ?? ShieldCheck

  return (
    <div className="flex flex-col gap-3">
      <div className="w-10 h-10 text-brand-gold">
        <Icon size={36} strokeWidth={1.5} />
      </div>
      <h3 className="text-base font-semibold text-white">{benefit.title}</h3>
      <p className="text-sm text-gray-300 leading-relaxed">{benefit.description}</p>
    </div>
  )
}
