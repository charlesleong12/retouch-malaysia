import {
  MessageCircle,
  Layers,
  Store,
  BadgeCheck,
  type LucideIcon,
} from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import { DEALER_REASONS } from '@/lib/constants'
import type { DealerReason } from '@/types'

const ICONS: Record<string, LucideIcon> = {
  MessageCircle,
  Layers,
  Store,
  BadgeCheck,
}

function DealerReasonCard({ reason }: { reason: DealerReason }) {
  const Icon = ICONS[reason.icon] ?? BadgeCheck
  return (
    <div className="bg-[#1e3357] border border-white/10 rounded-sm p-7 flex flex-col gap-4 hover:border-brand-gold/40 transition-colors duration-200">
      <div className="w-11 h-11 rounded-full bg-brand-gold/10 flex items-center justify-center shrink-0">
        <Icon size={20} className="text-brand-gold" />
      </div>
      <div>
        <h3 className="text-base font-semibold text-white mb-2">{reason.title}</h3>
        <p className="text-sm text-gray-300 leading-relaxed">{reason.description}</p>
      </div>
    </div>
  )
}

export default function TestimonialsSection() {
  return (
    <section className="section-padding bg-brand-navy">
      <div className="content-container">
        <div className="text-center mb-12">
          <SectionLabel>For Dealers &amp; Contractors</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-4 leading-tight">
            Why Dealers &amp; Contractors Choose reTOUCH
          </h2>
          <p className="text-gray-300 max-w-lg mx-auto leading-relaxed">
            reTOUCH is built with the trade in mind — products that are easy to stock, easy to
            sell, and easy to install.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {DEALER_REASONS.map((reason) => (
            <DealerReasonCard key={reason.id} reason={reason} />
          ))}
        </div>
      </div>
    </section>
  )
}
