import Button from '@/components/ui/Button'
import SectionLabel from '@/components/ui/SectionLabel'

export default function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-brand-navy pt-16"
    >
      <div className="content-container section-padding w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <div className="flex flex-col gap-6">
            <SectionLabel>Malaysian Electrical Accessories</SectionLabel>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
              Premium Look.{' '}
              <span className="text-brand-gold">Safer Design.</span>{' '}
              Affordable for Every Modern Home.
            </h1>

            <p className="text-lg text-gray-300 leading-relaxed max-w-lg">
              reTOUCH creates modern switch sockets, power track systems, door chimes, and home
              electrical accessories for Malaysian homes — combining style, safety, and affordability.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button href="#products" variant="primary">
                Explore Our Products
              </Button>
              <Button href="#contact" variant="outline-white">
                Talk to Our Team
              </Button>
            </div>

            <p className="text-xs text-gray-400 flex items-center gap-2 pt-2">
              <span className="w-5 h-[1px] bg-brand-gold inline-block" />
              Trusted by homeowners and contractors across Malaysia
            </p>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-sm overflow-hidden bg-stone-100 flex items-end justify-center">
              {/* Decorative placeholder — replace with lifestyle photo */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#1e3357] via-brand-navy to-[#14213a]" />
              <div className="relative z-10 p-10 text-center">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[
                    { label: 'Switches & Sockets', bg: 'bg-white/8' },
                    { label: 'Power Track', bg: 'bg-white/5' },
                    { label: 'Door Chimes', bg: 'bg-brand-gold/10' },
                    { label: 'USB Chargers', bg: 'bg-white/5' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className={`${item.bg} border border-white/10 rounded-sm p-5 flex flex-col items-center justify-center gap-2`}
                    >
                      <div className="w-6 h-6 rounded-sm bg-brand-gold/40" />
                      <span className="text-xs font-medium text-gray-300">{item.label}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-white/8 border border-white/10 rounded-sm px-5 py-3 inline-block">
                  <p className="text-xs font-semibold text-white tracking-wide">
                    reTOUCH Malaysia
                  </p>
                  <p className="text-[10px] text-brand-gold mt-0.5">
                    Premium Look. Safer Design.
                  </p>
                </div>
              </div>
            </div>

            {/* Floating accent badge */}
            <div className="absolute -bottom-4 -left-4 bg-brand-gold rounded-sm px-4 py-3 shadow-lg hidden sm:block">
              <p className="text-xs font-bold text-brand-black leading-none">Since 2021</p>
              <p className="text-[10px] text-brand-black/70 mt-0.5">Made for Malaysia</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
