import type { NavLink, ProductCategory, ProductHighlight, Benefit, DealerReason, Service } from '@/types'

export const NAV_LINKS: NavLink[] = [
  { label: 'Products', href: '#products' },
  { label: 'About', href: '#about' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'switches-sockets',
    name: 'Switches & Sockets',
    description:
      'Minimalist switch and socket plates designed for modern Malaysian homes — available in surface and flush mount configurations.',
    icon: 'ToggleLeft',
    bgClass: 'bg-slate-50',
  },
  {
    id: 'power-track',
    name: 'Power Track Systems',
    description:
      'Flexible, modular power track solutions for kitchens, islands, workstations, and open-plan living spaces.',
    icon: 'Plug',
    bgClass: 'bg-stone-50',
  },
  {
    id: 'door-chimes',
    name: 'Door Chimes',
    description:
      'Wireless door chimes with a clean, unobtrusive design that fits naturally into any home interior.',
    icon: 'Bell',
    bgClass: 'bg-amber-50',
  },
  {
    id: 'usb-chargers',
    name: 'USB Chargers & Adaptors',
    description:
      'Built-in USB-A and USB-C charging sockets that replace standard outlets — no adaptor plug required.',
    icon: 'Zap',
    bgClass: 'bg-lime-50',
  },
  {
    id: 'smart-accessories',
    name: 'Smart Electrical Accessories',
    description:
      'App-enabled switches and smart accessories designed to work with modern connected home setups.',
    icon: 'Wifi',
    bgClass: 'bg-sky-50',
  },
]

export const PRODUCT_HIGHLIGHTS: ProductHighlight[] = [
  {
    id: 'thin5',
    name: 'THIN5 Series',
    category: 'Switches & Sockets',
    shortDesc:
      'A slim, flat-panel switch and socket series with a refined matte finish. Designed to sit flush against the wall for a seamless look.',
    bgClass: 'bg-slate-100',
  },
  {
    id: 'thin5-plus',
    name: 'THIN5+ Series',
    category: 'Switches & Sockets',
    shortDesc:
      'An elevated take on the THIN5 — featuring premium material options and a brushed finish suited to upscale residential and commercial interiors.',
    bgClass: 'bg-stone-100',
  },
  {
    id: 'power-track-surface',
    name: 'Power Track Surface Series',
    category: 'Power Track Systems',
    shortDesc:
      'A surface-mounted modular power track for kitchens, islands, and workstations. Snap-in outlets can be repositioned without tools.',
    bgClass: 'bg-stone-50',
  },
  {
    id: 'power-track-conceal',
    name: 'Power Track Conceal Series',
    category: 'Power Track Systems',
    shortDesc:
      'A concealed power track system for built-in cabinetry and custom joinery, keeping cables clean and outlets accessible where needed.',
    bgClass: 'bg-slate-50',
  },
  {
    id: 'door-chime',
    name: 'Door Chime Series',
    category: 'Door Chimes',
    shortDesc:
      'A wireless door chime with a minimal transmitter design. Multiple melody options. Suitable for homes, offices, and retail spaces.',
    bgClass: 'bg-amber-50',
  },
  {
    id: 'usb-charging',
    name: 'USB A+C Charging Socket',
    category: 'USB Chargers & Adaptors',
    shortDesc:
      'A dual USB-A and USB-C charging socket built into a standard wall plate. Replaces a conventional socket with no additional wiring required.',
    bgClass: 'bg-lime-50',
  },
]

export const BENEFITS: Benefit[] = [
  {
    id: 'design',
    icon: 'Sparkles',
    title: 'Premium-Looking Design',
    description:
      'Clean lines, flat profiles, and considered finishes — reTOUCH products are designed to look at home in modern Malaysian interiors without standing out for the wrong reasons.',
  },
  {
    id: 'safety',
    icon: 'ShieldCheck',
    title: 'Safety-First Product Direction',
    description:
      'Our products are developed with safety in mind — including child-resistant shutters and flame-retardant materials where applicable. Always install using a qualified electrician.',
  },
  {
    id: 'value',
    icon: 'Tag',
    title: 'Affordable for Malaysian Homes',
    description:
      'A premium-looking product at a price point that works for homeowners, renovation packages, and bulk contractor orders across Malaysia.',
  },
  {
    id: 'support',
    icon: 'Headphones',
    title: 'Local Dealer & After-Sales Support',
    description:
      'reTOUCH is supported by a growing dealer network across Malaysia. Our team is reachable for product queries, stock availability, and after-sales assistance.',
  },
]

export const SERVICES: Service[] = [
  {
    title: 'Dealer Network',
    description:
      'Find authorised reTOUCH dealers across Malaysia. Stock available at major electrical wholesalers and hardware retailers nationwide.',
    icon: 'Store',
  },
  {
    title: 'Project Consultation',
    description:
      'Planning a renovation or new development? Our team advises on product selection, quantities, and installation requirements.',
    icon: 'ClipboardList',
  },
  {
    title: 'Bulk & Contractor Orders',
    description:
      'Special pricing for contractors, developers, and interior designers. Contact us with your project scope for a custom quotation.',
    icon: 'PackageCheck',
  },
  {
    title: 'After-Sales Support',
    description:
      'All products carry a manufacturer warranty. Our support team is reachable via WhatsApp, email, or phone on business days.',
    icon: 'Headphones',
  },
]

export const DEALER_REASONS: DealerReason[] = [
  {
    id: '1',
    icon: 'MessageCircle',
    title: 'Easy to Explain to Customers',
    description:
      'A clear, focused product range with clean design language that is straightforward to present in-store, in a showroom, or on-site.',
  },
  {
    id: '2',
    icon: 'Layers',
    title: 'Suitable for Modern Renovation Projects',
    description:
      'Minimalist profiles and neutral finishes that fit naturally into contemporary interior design specs — from mid-range to upscale residential projects.',
  },
  {
    id: '3',
    icon: 'Store',
    title: 'Good Display Appeal in Shops',
    description:
      'Products are packaged and presented to hold their own on a shop floor. Clean display presence that works for both electrical shops and home improvement retailers.',
  },
  {
    id: '4',
    icon: 'BadgeCheck',
    title: 'Practical Pricing for the Malaysian Market',
    description:
      'A price point that gives dealers a workable margin while staying accessible to Malaysian homeowners, contractors, and renovation budgets.',
  },
]

export const WHATSAPP_NUMBER = '60123456789'
export const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi reTOUCH! I'd like to enquire about your products."
)

export const CONTACT_INFO = {
  phone: '+60 X-XXXX XXXX',       // TODO: replace with real number
  email: 'enquiry@retouch.my',    // TODO: confirm real email
  website: 'www.retouch.my',
  location: 'Malaysia',
  hours: 'Monday – Friday, 9am – 6pm',
}

export const FOOTER_QUICK_LINKS: NavLink[] = [
  { label: 'Products', href: '#products' },
  { label: 'Dealer Enquiry', href: '#contact' },
  { label: 'Project Enquiry', href: '#contact' },
  { label: 'Catalogue', href: '#contact' },
  { label: 'Contact', href: '#contact' },
]

export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com/retouchmalaysia',
  instagram: 'https://instagram.com/retouchmalaysia',
  linkedin: 'https://linkedin.com/company/retouchmalaysia',
}
