import type { Metadata } from 'next'
import Link from 'next/link'
import ProductPhoto from '@/components/ProductPhoto'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import EnquiryForm from '@/components/EnquiryForm'
import { getProductSeo } from '@/lib/productData'
import { productImages } from '@/lib/productImages'

const BASE_URL = 'https://bfffrozencorns.com'
const PATH = '/frozen-sweet-corn-russia'
const PRODUCT_NAME = 'Frozen Sweet Corn Kernels'

export const metadata: Metadata = {
  title: 'Frozen Sweet Corn Supplier for Russia | IQF Corn from India',
  description:
    'IQF frozen sweet corn kernels from India for importers, distributors and wholesalers in Russia. Non-GMO, 18-month shelf life, full 40 ft reefer containers to St Petersburg, Novorossiysk and Vladivostok.',
  keywords: [
    'frozen sweet corn supplier Russia',
    'frozen sweet corn exporter to Russia',
    'IQF sweet corn import Russia',
    'frozen corn kernels supplier Russia',
    'frozen sweet corn wholesale Russia',
    'Indian frozen sweet corn Russia',
    'frozen vegetables supplier Russia from India',
    'sweet corn exporter India Russia',
  ],
  alternates: {
    canonical: PATH,
    languages: {
      en: PATH,
      ru: '/ru/frozen-sweet-corn',
    },
  },
  openGraph: {
    title: 'Frozen Sweet Corn Supplier for Russia | Baliraja Farm Fresh, India',
    description:
      'IQF frozen sweet corn kernels from India in full 40 ft reefer containers for Russian importers and distributors.',
    url: `${BASE_URL}${PATH}`,
    type: 'website',
    images: productImages[1]
      ? [{ url: productImages[1].src, width: productImages[1].width, height: productImages[1].height, alt: 'IQF frozen sweet corn kernels from India' }]
      : undefined,
  },
}

const FAQS = [
  {
    q: 'Do you supply frozen sweet corn to Russia?',
    a: 'Yes. We are now taking enquiries from importers, distributors and wholesalers in Russia for IQF frozen sweet corn kernels. Send us your destination port and quantity, and we will quote.',
  },
  {
    q: 'What is the minimum order for Russia?',
    a: 'One full 40 ft reefer container of sweet corn, about 23 MT (2,300 cartons × 10 kg). One product per container keeps each shipment to a single production lot.',
  },
  {
    q: 'Which Russian ports can you ship to?',
    a: 'We quote to the port you prefer. Common options are St Petersburg (Baltic), Novorossiysk (Black Sea) and Vladivostok (Far East). Transit time and freight depend on the route and the shipping line.',
  },
  {
    q: 'Can you print Russian-language labels?',
    a: 'Yes. We pack under your brand and print Russian-language labels with the text you provide. Your importer or customs broker should confirm EAEU labelling and conformity requirements before the first shipment.',
  },
  {
    q: 'Which documents come with each shipment?',
    a: 'Phytosanitary certificate, certificate of origin, certificate of analysis, commercial invoice, packing list and bill of lading. Other documents your importer needs can be arranged on request.',
  },
]

export default function FrozenSweetCornRussiaPage() {
  const product = getProductSeo(1)

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Frozen Sweet Corn', item: `${BASE_URL}/products/1` },
      { '@type': 'ListItem', position: 3, name: 'Supplier for Russia', item: `${BASE_URL}${PATH}` },
    ],
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <SiteNav />

      {/* Header */}
      <div className="bg-amber-50 border-b border-amber-100 pt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="text-sm text-gray-500 mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-amber-600 transition-colors">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/products/1" className="hover:text-amber-600 transition-colors">Frozen Sweet Corn</Link>
            <span className="mx-2">›</span>
            <span className="text-gray-800 font-medium">Russia</span>
          </nav>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
            <div className="lg:col-span-3">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                IQF Frozen Sweet Corn Supplier for Russia
              </h1>
              <div className="space-y-3 text-gray-600 leading-relaxed">
                <p>
                  Baliraja Farm Fresh produces IQF frozen sweet corn kernels in Maharashtra, India, and supplies
                  importers, frozen food distributors, wholesalers and food manufacturers. We are now taking enquiries
                  from buyers in Russia.
                </p>
                <p>
                  Our sweet corn is non-GMO, harvested at peak sweetness and IQF-frozen within hours at our 50 MT/day
                  plant. Production runs under HACCP and ISO 22000 certified food safety systems, and every container
                  is one product from one production lot.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                {['Non-GMO', 'Brix 12–13', '18-month shelf life', 'HACCP & ISO 22000', 'Russian-language labels', 'Full 40 ft reefer'].map((tag) => (
                  <span key={tag} className="bg-white border border-amber-200 text-gray-700 text-sm px-3 py-1.5 rounded-full font-medium">
                    ✓ {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                <a href="#enquiry" className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-3 rounded-full transition-colors">
                  Request a Quote
                </a>
                <Link href="/ru/frozen-sweet-corn" hrefLang="ru" className="bg-white border border-amber-300 text-gray-800 font-semibold px-6 py-3 rounded-full hover:border-amber-500 transition-colors">
                  Читать на русском
                </Link>
              </div>
            </div>
            <div className="lg:col-span-2 relative h-64 lg:h-80 rounded-2xl overflow-hidden shadow-lg">
              <ProductPhoto src={productImages[1]} alt="IQF frozen sweet corn kernels from India for Russian importers" sizes="(min-width: 1024px) 40vw, 100vw" priority />
            </div>
          </div>
        </div>
      </div>

      {/* Specs */}
      {product?.specs && (
        <section className="py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Sweet Corn Specifications</h2>
            <div className="bg-gray-50 border border-gray-100 rounded-2xl divide-y divide-gray-100 max-w-3xl">
              {product.specs.map(([k, v]) => (
                <div key={k} className="flex flex-col sm:flex-row gap-1 sm:gap-4 px-6 py-3 text-sm">
                  <span className="text-gray-500 font-medium sm:w-48 flex-shrink-0">{k}</span>
                  <span className="text-gray-800">{v}</span>
                </div>
              ))}
              <div className="flex flex-col sm:flex-row gap-1 sm:gap-4 px-6 py-3 text-sm">
                <span className="text-gray-500 font-medium sm:w-48 flex-shrink-0">Shelf life</span>
                <span className="text-gray-800">18 months at -18°C or below</span>
              </div>
            </div>
            <Link href="/products/1" className="inline-block mt-4 text-amber-600 font-semibold hover:text-amber-700 text-sm">
              Full product page and microbiological limits →
            </Link>
          </div>
        </section>
      )}

      {/* Shipping to Russia */}
      <section className="py-14 bg-gray-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Shipping Frozen Sweet Corn from India to Russia</h2>
          <p className="text-gray-600 mb-8 max-w-3xl">
            Sweet corn ships frozen at -18°C in 40 ft reefer containers from Nhava Sheva (JNPT). We quote to the Russian
            port that suits your warehouse.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              ['St Petersburg', 'Baltic Sea', 'For importers and distributors in Moscow, St Petersburg and north-west Russia.'],
              ['Novorossiysk', 'Black Sea', 'For buyers in southern Russia, the Volga region and central Russia.'],
              ['Vladivostok', 'Far East', 'For distributors in Siberia and the Russian Far East.'],
            ].map(([port, sea, copy]) => (
              <div key={port} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{port}</h3>
                <p className="text-xs text-amber-700 font-semibold mb-3">{sea}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">What Russian Buyers Get</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-4xl">
            {[
              'Direct supply from our own IQF plant in Maharashtra, India',
              'One product and one production lot per container',
              '50 MT/day IQF capacity and 2,000 MT of cold storage',
              'Private label with Russian-language labelling to your text',
              'Any pack size: 10 kg bulk cartons, 1 kg and retail packs',
              'Full export documents with every container',
            ].map((point) => (
              <div key={point} className="flex items-start gap-2 text-gray-700 text-sm">
                <span className="text-amber-500 font-bold mt-0.5 flex-shrink-0">✓</span>
                {point}
              </div>
            ))}
          </div>
          <Link href="/certifications" className="inline-block mt-6 text-amber-600 font-semibold hover:text-amber-700 text-sm">
            View our certifications →
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Frozen Sweet Corn for Russia — FAQs</h2>
          <div className="space-y-4">
            {FAQS.map(({ q, a }) => (
              <div key={q} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-2">{q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquiry" className="py-14 border-t border-gray-100 scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Request a Quote for Russia</h2>
          <p className="text-gray-600 mb-6">
            Tell us your quantity, Russian destination port and packing needs. Our export team will reply within 24 hours.
          </p>
          <EnquiryForm defaultProduct={PRODUCT_NAME} />
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
