import { Store, BookOpen, ClipboardList, MessageCircle } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '@/lib/constants'

const ACTIONS = [
  {
    icon: Store,
    label: 'Become a Dealer',
    description: 'Join the reTOUCH dealer network',
    href: '#contact',
    variant: 'gold',
  },
  {
    icon: BookOpen,
    label: 'Request Product Catalogue',
    description: 'Get our full product listing',
    href: '#contact',
    variant: 'outline',
  },
  {
    icon: ClipboardList,
    label: 'Submit Project Enquiry',
    description: 'Spec reTOUCH for your renovation',
    href: '#contact',
    variant: 'outline',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp Our Team',
    description: 'Quick replies on business days',
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`,
    variant: 'whatsapp',
    external: true,
  },
]

export default function DealerEnquirySection() {
  return (
    <section className="py-24 px-4 bg-[#0f1a2e]">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-12">
          <SectionLabel>Work With Us</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-4 leading-tight">
            Let&apos;s Build Something Great Together
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed max-w-xl mx-auto">
            Whether you are a dealer, contractor, interior designer, or developer — tell us what
            you need and we will find the best way to support your project.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {ACTIONS.map((action) => {
            const Icon = action.icon
            const isWhatsApp = action.variant === 'whatsapp'
            const isGold = action.variant === 'gold'

            const base =
              'flex flex-col items-center text-center gap-3 px-5 py-6 rounded-sm border transition-colors duration-150'
            const styles = isWhatsApp
              ? `${base} bg-[#25D366] border-[#25D366] text-white hover:bg-[#1ebe5d] hover:border-[#1ebe5d]`
              : isGold
              ? `${base} bg-brand-gold border-brand-gold text-brand-black hover:bg-brand-gold-lt hover:border-brand-gold-lt`
              : `${base} bg-transparent border-white/30 text-white hover:border-white hover:bg-white/5`

            return (
              <a
                key={action.label}
                href={action.href}
                {...(action.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={styles}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    isGold ? 'bg-brand-black/10' : 'bg-white/10'
                  }`}
                >
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold leading-snug">{action.label}</p>
                  <p
                    className={`text-xs mt-1 ${
                      isGold ? 'text-brand-black/60' : 'text-white/60'
                    }`}
                  >
                    {action.description}
                  </p>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
