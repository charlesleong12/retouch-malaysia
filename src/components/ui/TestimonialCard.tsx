import { Star } from 'lucide-react'
import type { Testimonial } from '@/types'

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="bg-white border border-brand-border rounded-sm p-7 flex flex-col gap-4">
      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} size={14} className="text-brand-gold fill-brand-gold" />
        ))}
      </div>

      {/* Quote */}
      <blockquote className="text-sm text-brand-black leading-relaxed italic flex-1">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      {/* Attribution */}
      <div className="pt-2 border-t border-brand-border">
        <p className="text-sm font-semibold text-brand-black">{testimonial.name}</p>
        <p className="text-xs text-brand-muted mt-0.5">
          {testimonial.role} &middot; {testimonial.location}
        </p>
      </div>
    </div>
  )
}
