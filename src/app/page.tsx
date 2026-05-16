import HeroSection from '@/components/sections/HeroSection'
import BrandIntroSection from '@/components/sections/BrandIntroSection'
import ProductCategoriesSection from '@/components/sections/ProductCategoriesSection'
import ProductHighlightsSection from '@/components/sections/ProductHighlightsSection'
import KeyBenefitsSection from '@/components/sections/KeyBenefitsSection'
import ServicesSupportSection from '@/components/sections/ServicesSupportSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import DealerEnquirySection from '@/components/sections/DealerEnquirySection'
import ContactFormSection from '@/components/sections/ContactFormSection'

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <BrandIntroSection />
      <ProductCategoriesSection />
      <ProductHighlightsSection />
      <KeyBenefitsSection />
      <ServicesSupportSection />
      <TestimonialsSection />
      <DealerEnquirySection />
      <ContactFormSection />
    </main>
  )
}
