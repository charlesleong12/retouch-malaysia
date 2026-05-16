import {
  Store,
  ClipboardList,
  PackageCheck,
  Headphones,
  type LucideIcon,
} from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import { SERVICES } from '@/lib/constants'

const ICONS: Record<string, LucideIcon> = {
  Store,
  ClipboardList,
  PackageCheck,
  Headphones,
}

export default function ServicesSupportSection() {
  return (
    <section id="services" className="section-padding bg-[#14213a] border-t-2 border-brand-gold">
      <div className="content-container">
        <div className="text-center mb-12">
          <SectionLabel>How We Support You</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-4 leading-tight">
            More Than Just a Product
          </h2>
          <p className="text-gray-300 max-w-lg mx-auto leading-relaxed">
            We are with you from product selection through installation and beyond.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.icon] ?? Store
            return (
              <div key={service.title} className="flex gap-5 items-start">
                <div className="flex-shrink-0 w-11 h-11 rounded-full bg-brand-gold/10 flex items-center justify-center">
                  <Icon size={20} className="text-brand-gold" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white mb-1.5">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">{service.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
