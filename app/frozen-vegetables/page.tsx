import type { Metadata } from 'next'
import ProductPhoto from '@/components/ProductPhoto'
import Link from 'next/link'
import { OG_IMAGE } from '@/lib/productData'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import EnquiryForm from '@/components/EnquiryForm'
import { frozenProducts, MADE_TO_ORDER_VEGETABLES } from '@/lib/productData'
import { productImages } from '@/lib/productImages'

const BASE_URL = 'https://bfffrozencorns.com'
const SHOW_MADE_TO_ORDER = false

export const metadata: Metadata = {
  title: 'Frozen Vegetables Exporter from India | IQF Bulk Supplier',
  description:
    'Frozen vegetables exporter from India — IQF sweet corn, okra (cut, whole & baby), bitter gourd, cauliflower, green peas & mixed vegetables. HACCP & ISO 22000 certified. 50 MT/day plant, bulk export to Saudi Arabia, Qatar & the GCC.',
  keywords: [
    'frozen vegetables exporter from India',
    'IQF frozen vegetables supplier India',
    'frozen vegetables bulk supplier India',
    'frozen vegetables manufacturer Maharashtra',
    'frozen sweet corn exporter India',
    'frozen okra exporter India',
    'frozen bitter gourd exporter India',
    'frozen cauliflower exporter India',
    'frozen green peas exporter India',
    'frozen vegetables supplier in Saudi Arabia',
    'frozen vegetables supplier in Qatar',
  ],
  alternates: { canonical: '/frozen-vegetables' },
  openGraph: {
    title: 'Frozen Vegetables Exporter from India | Baliraja Farm Fresh',
    description:
      'IQF sweet corn, okra, bitter gourd, cauliflower, green peas and mixed vegetables. HACCP & ISO 22000 certified exporter.',
    url: `${BASE_URL}/frozen-vegetables`,
    type: 'website',
    images: [OG_IMAGE],
  },
}

const FAQS = [
  {
    q: 'Which frozen vegetables do you export from India?',
    a: `We export ${frozenProducts.map((p) => p.name).join(', ')}. All are IQF-frozen at our HACCP and ISO 22000 certified facility in Ahilyanagar, Maharashtra.`,
  },
  {
    q: 'What is the minimum order quantity?',
    a: 'Our minimum order is one full 40 ft reefer container of a single product, for example a full container of IQF sweet corn or of green peas. We pack any pack size to your requirement, with custom labelling for your market.',
  },
  {
    q: 'Do you offer private label packaging?',
    a: 'Yes. We pack retail and bulk cartons under your brand, with labelling prepared for your destination market.',
  },
  {
    q: 'What is the shelf life of your frozen vegetables?',
    a: 'Our IQF frozen vegetables have a shelf life of 18 months when stored at -18°C or below.',
  },
  {
    q: 'Which export documents do you provide?',
    a: 'Every shipment includes a phytosanitary certificate, certificate of origin, certificate of analysis, commercial invoice, packing list and bill of lading.',
  },
]

export default function FrozenVegetablesPage() {
  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Frozen Vegetables Exported by Baliraja Farm Fresh',
    itemListElement: frozenProducts.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.name,
      url: `${BASE_URL}/products/${p.id}`,
    })),
  }
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Frozen Vegetables', item: `${BASE_URL}/frozen-vegetables` },
    ],
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <SiteNav />

      {/* Header + intro */}
      <div className="bg-amber-50 border-b border-amber-100 pt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="text-sm text-gray-500 mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-amber-600 transition-colors">Home</Link>
            <span className="mx-2">›</span>
            <span className="text-gray-800 font-medium">Frozen Vegetables</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frozen Vegetables Exporter from India</h1>
          <div className="space-y-3 text-gray-600 leading-relaxed max-w-3xl">
            <p>
              Baliraja Farm Fresh is a frozen vegetables exporter from Maharashtra, India, supplying importers,
              distributors, supermarket chains and food manufacturers since 2020. Our range covers IQF sweet corn,
              corn cobs, okra (cut, whole and baby), green peas, bitter gourd, cauliflower florets and mixed vegetable blends.
            </p>
            <p>
              Our minimum order is one full 40 ft reefer container of a single product, which keeps every lot consistent.
              We pack in any pack size to your requirement, with private label available.
            </p>
            <p>
              Vegetables are sourced from a network of 2000+ farmers, processed and IQF-frozen within hours of harvest
              at our 50 MT/day plant in Ahilyanagar, and held in 2000 MT of cold storage until shipment. Production runs
              under HACCP and ISO 22000 certified food safety systems, and we are APEDA registered.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 mt-6">
            {['HACCP Certified', 'ISO 22000 Certified', 'APEDA Registered', 'IEC Registered', 'Any Pack Size', 'Full 40 ft Containers'].map((tag) => (
              <span key={tag} className="bg-white border border-amber-200 text-gray-700 text-sm px-3 py-1.5 rounded-full font-medium">
                ✓ {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Product grid */}
      <section className="py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Frozen Vegetable Range ({frozenProducts.length} products)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {frozenProducts.map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.id}`}
                className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-shadow flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <ProductPhoto
                    src={productImages[p.id]}
                    alt={p.name}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-xs font-semibold text-amber-700 uppercase tracking-wide mb-1">{p.category}</span>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-amber-700">{p.name}</h3>
                  <ul className="space-y-1 text-sm text-gray-600 mb-4">
                    {p.highlights.slice(0, 3).map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="text-amber-500 font-bold flex-shrink-0">✓</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto text-amber-600 font-semibold text-sm">View specifications →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Made to order — hidden for now; set SHOW_MADE_TO_ORDER to true to show again */}
      {SHOW_MADE_TO_ORDER && (
      <section className="pb-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">More Vegetables, Processed to Order</h2>
            <p className="text-gray-600 mb-5 max-w-3xl">
              We also IQF-process the following vegetables to your requirements. Cut size, grade and packing are agreed
              per order.
            </p>
            <div className="flex flex-wrap gap-2">
              {MADE_TO_ORDER_VEGETABLES.map((v) => (
                <span key={v} className="bg-white border border-amber-200 text-gray-800 text-sm px-3 py-1.5 rounded-full">
                  {v}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Why BFF */}
      <section className="py-14 bg-gray-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Why Importers Choose Baliraja Farm Fresh</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              ['50 MT', 'Daily IQF capacity'],
              ['2000 MT', 'Cold storage'],
              ['2000+', 'Farmer network'],
              ['GCC', 'Focus market'],
            ].map(([n, l]) => (
              <div key={l} className="bg-white border border-gray-100 rounded-2xl p-5 text-center">
                <div className="text-3xl font-bold text-amber-600">{n}</div>
                <div className="text-sm text-gray-600 mt-1">{l}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              'HACCP and ISO 22000 certified production',
              'IQF-frozen within hours of harvest for colour, texture and nutrition',
              'Private label and custom packaging for your market',
              'Cold chain from our plant to port in 20 ft and 40 ft reefer containers',
              'Full export documentation with every shipment',
              'One supplier for sweet corn, okra, bitter gourd, cauliflower, green peas and mixed vegetables',
            ].map((point) => (
              <div key={point} className="flex items-start gap-2 text-gray-700 text-sm">
                <span className="text-amber-500 font-bold mt-0.5 flex-shrink-0">✓</span>
                {point}
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Link href="/certifications" className="text-amber-600 font-semibold hover:text-amber-700 text-sm">
              View our certifications →
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ (visible only — FAQPage schema is already in the site layout) */}
      <section className="py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Frozen Vegetables Export — FAQs</h2>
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
      <section id="enquiry" className="py-14 bg-gray-50 border-t border-gray-100 scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Request a Quote</h2>
          <p className="text-gray-600 mb-6">
            Tell us which vegetables you need, the quantity and destination. Our export team will reply within 24
            hours.
          </p>
          <EnquiryForm />
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
