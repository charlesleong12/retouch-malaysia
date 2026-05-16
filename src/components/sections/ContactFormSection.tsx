'use client'

import { useState } from 'react'
import { Phone, Mail, Globe, Clock, CheckCircle } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import { CONTACT_INFO, WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '@/lib/constants'

type FormData = {
  name: string
  email: string
  phone: string
  enquiryType: string
  message: string
}

const ENQUIRY_TYPES = [
  'General Enquiry',
  'Product Information',
  'Dealer / Distribution',
  'Project Quotation',
  'After-Sales Support',
]

const inputClass =
  'w-full border border-white/15 rounded-sm px-4 py-3 text-sm text-white bg-[#1e3357] focus:outline-none focus:border-brand-gold transition-colors duration-150 placeholder:text-gray-500'

const labelClass = 'block text-sm font-medium text-gray-200 mb-1.5'

export default function ContactFormSection() {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    enquiryType: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: wire to API route or EmailJS
    console.log('Form submitted:', form)
    setSubmitted(true)
  }

  return (
    <section id="contact" className="section-padding bg-[#14213a]">
      <div className="content-container">
        <div className="text-center mb-12">
          <SectionLabel>Get in Touch</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-4 leading-tight">
            We&apos;d Love to Hear from You
          </h2>
          <p className="text-gray-300 max-w-lg mx-auto leading-relaxed">
            Have a product question, dealer enquiry, or renovation project? Fill in the form and
            our team will respond within one business day.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          {/* Contact info */}
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="text-xl font-semibold text-white mb-6">Contact Details</h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-brand-gold/10 flex items-center justify-center shrink-0">
                    <Phone size={16} className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                      Phone / WhatsApp
                    </p>
                    <p className="text-sm text-gray-200">{CONTACT_INFO.phone}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-brand-gold/10 flex items-center justify-center shrink-0">
                    <Mail size={16} className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                      Email
                    </p>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="text-sm text-gray-200 hover:text-brand-gold transition-colors"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-brand-gold/10 flex items-center justify-center shrink-0">
                    <Globe size={16} className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                      Website
                    </p>
                    <a
                      href={`https://${CONTACT_INFO.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-gray-200 hover:text-brand-gold transition-colors"
                    >
                      {CONTACT_INFO.website}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full bg-brand-gold/10 flex items-center justify-center shrink-0">
                    <Clock size={16} className="text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                      Business Hours
                    </p>
                    <p className="text-sm text-gray-200">{CONTACT_INFO.hours}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* WhatsApp quick contact */}
            <div className="bg-[#1e3357] border border-white/10 rounded-sm p-6">
              <p className="text-sm font-semibold text-white mb-1">
                Prefer to chat instantly?
              </p>
              <p className="text-sm text-gray-300 mb-4">
                Message us directly on WhatsApp for quick product or order enquiries.
              </p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white text-sm font-semibold px-5 py-2.5 rounded-sm hover:bg-[#1ebe5d] transition-colors duration-150"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Form */}
          <div>
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 gap-4">
                <CheckCircle size={48} className="text-brand-gold" strokeWidth={1.5} />
                <h3 className="text-xl font-semibold text-brand-black">Enquiry Sent!</h3>
                <p className="text-gray-300 text-sm max-w-xs leading-relaxed">
                  Thank you for reaching out. Our team will get back to you within one business day.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    setForm({ name: '', email: '', phone: '', enquiryType: '', message: '' })
                  }}
                  className="mt-2 text-sm text-brand-gold underline underline-offset-2 hover:text-brand-gold-lt transition-colors"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      Full Name <span className="text-brand-gold">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Ahmad Razif"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelClass}>
                      Phone Number <span className="text-brand-gold">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+60 12-345 6789"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email Address <span className="text-brand-gold">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="enquiryType" className={labelClass}>
                    Type of Enquiry <span className="text-brand-gold">*</span>
                  </label>
                  <select
                    id="enquiryType"
                    name="enquiryType"
                    required
                    value={form.enquiryType}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Select enquiry type
                    </option>
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className={labelClass}>
                    Message <span className="text-brand-gold">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project, product needs, or any questions..."
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-gold text-brand-black font-semibold py-3.5 rounded-sm text-sm hover:bg-brand-gold-lt transition-colors duration-150 mt-2"
                >
                  Send Enquiry
                </button>

                <p className="text-xs text-gray-400 text-center">
                  We respect your privacy. Your information will not be shared with third parties.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
