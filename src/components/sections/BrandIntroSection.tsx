import SectionLabel from '@/components/ui/SectionLabel'

export default function BrandIntroSection() {
  return (
    <section id="about" className="section-padding bg-[#14213a]">
      <div className="content-container">
        <div className="max-w-2xl mx-auto text-center">
          <SectionLabel>Our Story</SectionLabel>
          <div className="w-12 h-[2px] bg-brand-gold mx-auto mt-4 mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
            Built for the Modern Malaysian Home
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            reTOUCH was founded with one belief: every Malaysian home deserves electrical
            accessories that are safe, beautiful, and built to last — without paying import prices.
            We design our products for the way Malaysians actually live, from high-rise apartments
            to landed homes and commercial developments. Every switch, socket, and accessory carries
            our commitment to craftsmanship you can see and safety you can trust.
          </p>
        </div>
      </div>
    </section>
  )
}
