'use client'

import { FormEvent } from 'react'
import { Mail } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { productSeoData } from '@/lib/productData'
import { trackEvent } from '@/components/Analytics'

const WHATSAPP_NUMBER = '917559258750'
const EXPORT_EMAIL = 'exports@bfffrozencorns.com'

const inputClass =
  'w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200'

export default function EnquiryForm({ defaultProduct }: { defaultProduct?: string }) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const field = (name: string) => String(data.get(name) ?? '').trim()
    const product = field('product')

    const lines = [
      `Name: ${field('name')}`,
      field('company') && `Company: ${field('company')}`,
      `Email: ${field('email')}`,
      `Phone / WhatsApp: ${field('phone')}`,
      `Country: ${field('country')}`,
      `Product: ${product}`,
      field('quantity') && `Quantity: ${field('quantity')}`,
      field('message') && `Message: ${field('message')}`,
    ].filter(Boolean) as string[]

    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    trackEvent('generate_lead', {
      method: submitter?.value === 'email' ? 'enquiry_form_email' : 'enquiry_form_whatsapp',
      product,
      country: field('country'),
      page: window.location.pathname,
    })
    if (submitter?.value === 'email') {
      const subject = `Export Enquiry — ${product}`
      window.location.href = `mailto:${EXPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
    } else {
      const text = ['Hello Baliraja Farm Fresh, I have an export enquiry.', '', ...lines].join('\n')
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <label className="block">
        <span className="block text-xs font-semibold text-gray-600 mb-1">Your name *</span>
        <input name="name" required autoComplete="name" className={inputClass} />
      </label>
      <label className="block">
        <span className="block text-xs font-semibold text-gray-600 mb-1">Company</span>
        <input name="company" autoComplete="organization" className={inputClass} />
      </label>
      <label className="block">
        <span className="block text-xs font-semibold text-gray-600 mb-1">Email *</span>
        <input name="email" type="email" required autoComplete="email" className={inputClass} />
      </label>
      <label className="block">
        <span className="block text-xs font-semibold text-gray-600 mb-1">Phone / WhatsApp *</span>
        <input name="phone" type="tel" required autoComplete="tel" className={inputClass} />
      </label>
      <label className="block">
        <span className="block text-xs font-semibold text-gray-600 mb-1">Destination country *</span>
        <input name="country" required autoComplete="country-name" placeholder="e.g. UAE" className={inputClass} />
      </label>
      <label className="block">
        <span className="block text-xs font-semibold text-gray-600 mb-1">Product *</span>
        <select name="product" required defaultValue={defaultProduct ?? ''} className={inputClass}>
          <option value="" disabled>
            Select a product
          </option>
          {productSeoData.map((p) => (
            <option key={p.id} value={p.name}>
              {p.name}
            </option>
          ))}
          <option value="Multiple products">Multiple products</option>
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className="block text-xs font-semibold text-gray-600 mb-1">Quantity</span>
        <input name="quantity" placeholder="e.g. 1 x 40ft reefer container, or 5 MT" className={inputClass} />
      </label>
      <label className="block sm:col-span-2">
        <span className="block text-xs font-semibold text-gray-600 mb-1">Message</span>
        <textarea
          name="message"
          rows={4}
          placeholder="Pack size, private label, destination port, delivery timeline…"
          className={inputClass}
        />
      </label>
      <div className="sm:col-span-2 flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          value="whatsapp"
          className="flex-1 inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-5 rounded-xl transition-colors"
        >
          <FaWhatsapp size={18} /> Send via WhatsApp
        </button>
        <button
          type="submit"
          value="email"
          className="flex-1 inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-5 rounded-xl transition-colors"
        >
          <Mail className="h-4 w-4" /> Send via Email
        </button>
      </div>
      <p className="sm:col-span-2 text-xs text-gray-400 text-center">
        Typical response within 24 hours · Samples and custom packaging available
      </p>
    </form>
  )
}
