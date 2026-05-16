export interface NavLink {
  label: string
  href: string
}

export interface ProductCategory {
  id: string
  name: string
  description: string
  icon: string
  bgClass: string
}

export interface ProductHighlight {
  id: string
  name: string
  model?: string
  category: string
  shortDesc: string
  bgClass: string
}

export interface Benefit {
  id: string
  icon: string
  title: string
  description: string
}

export interface DealerReason {
  id: string
  icon: string
  title: string
  description: string
}

export interface Service {
  title: string
  description: string
  icon: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  location: string
  quote: string
  rating: number
}
