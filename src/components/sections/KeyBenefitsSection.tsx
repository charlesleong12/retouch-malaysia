import SectionLabel from '@/components/ui/SectionLabel'
import BenefitCard from '@/components/ui/BenefitCard'
import { BENEFITS } from '@/lib/constants'

export default function KeyBenefitsSection() {
  return (
    <section id="benefits" className="section-padding bg-brand-navy">
      <div className="content-container">
        <div className="text-center mb-12">
          <SectionLabel>Why reTOUCH</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-4 leading-tight">
            The Standard Every Home Deserves
          </h2>
          <p className="text-gray-300 max-w-lg mx-auto leading-relaxed">
            We built reTOUCH around four principles that matter most to Malaysian homeowners,
            designers, and contractors.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {BENEFITS.map((benefit) => (
            <BenefitCard key={benefit.id} benefit={benefit} />
          ))}
        </div>
      </div>
    </section>
  )
}
