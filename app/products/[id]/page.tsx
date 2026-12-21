import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import {
  getProductSeo,
  buildProductJsonLd,
  buildBreadcrumbJsonLd,
  productSeoData,
  isFrozenProduct,
  EXPORT_MARKETS,
  FROZEN_PACKAGING_POINTS,
  CERTIFICATIONS_SHORT,
  OG_IMAGE,
} from '@/lib/productData'
import { productImages } from '@/lib/productImages'
import EnquiryForm from '@/components/EnquiryForm'
import ProductClient from './ProductClient'

const BASE_URL = 'https://bfffrozencorns.com'

// Only visible products get a page; hidden product URLs return 404
export const dynamicParams = false

export function generateStaticParams() {
  return productSeoData.map((p) => ({ id: String(p.id) }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const product = getProductSeo(parseInt(id))

  if (!product) {
    return {
      title: 'Product Not Found',
      robots: { index: false, follow: false },
    }
  }

  // Product photo as the link preview, falling back to the site-wide banner
  const photo = productImages[product.id]
  const previewImage = photo
    ? { url: photo.src, width: photo.width, height: photo.height, alt: `${product.name} — Baliraja Farm Fresh, India` }
    : OG_IMAGE

  return {
    title: product.seoTitle,
    description: product.seoDescription,
    keywords: product.keywords,
    alternates: {
      canonical: `/products/${product.id}`,
    },
    openGraph: {
      title: product.seoTitle,
      description: product.seoDescription,
      url: `${BASE_URL}/products/${product.id}`,
      type: 'website',
      siteName: 'BFF Frozen Corns — Baliraja Farm Fresh',
      images: [previewImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: product.seoTitle,
      description: product.seoDescription,
      images: [previewImage.url],
    },
  }
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = getProductSeo(parseInt(id))
  if (!product) notFound()

  return (
    <>
      {product && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(buildProductJsonLd(product)),
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(buildBreadcrumbJsonLd(product)),
            }}
          />
          {/* Server-rendered SEO header — Google indexes this immediately */}
          <div className="bg-amber-50 border-b border-amber-100 pt-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <nav className="text-sm text-gray-500 mb-4" aria-label="Breadcrumb">
                <a href="/" className="hover:text-amber-600 transition-colors">Home</a>
                <span className="mx-2">›</span>
                {isFrozenProduct(product) ? (
                  <a href="/frozen-vegetables" className="hover:text-amber-600 transition-colors">Frozen Vegetables</a>
                ) : (
                  <a href="/#products" className="hover:text-amber-600 transition-colors">Products</a>
                )}
                <span className="mx-2">›</span>
                <span className="text-gray-800 font-medium">{product.name}</span>
              </nav>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                {product.name} — {isFrozenProduct(product) && !product.name.startsWith('IQF') ? 'Export-Quality IQF from India' : 'Export Quality from India'}
              </h1>
              <p className="text-lg text-gray-600 mb-5 max-w-3xl leading-relaxed">
                {product.seoDescription}
              </p>
              <div className="flex flex-wrap gap-3 mb-5">
                {[
                  `🌿 ${product.category}`,
                  `📦 Shelf Life: ${product.shelfLife}`,
                  '✓ HACCP Certified',
                  '✓ ISO 22000 Certified',
                  '✓ FSSAI Certified',
                  '✓ APEDA Registered',
                  isFrozenProduct(product) ? '🚢 Min Order: 1 × 40 ft reefer (single product)' : '🚢 Min Order: Full container load',
                  '🇮🇳 Origin: Maharashtra, India',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="bg-white border border-amber-200 text-gray-700 text-sm px-3 py-1.5 rounded-full font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-2xl">
                {product.highlights.map((h) => (
                  <div key={h} className="flex items-start gap-2 text-gray-700 text-sm">
                    <span className="text-amber-500 font-bold mt-0.5 flex-shrink-0">✓</span>
                    {h}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
      <ProductClient>
        {product && (
          <>
            {product.specs && (
              <div className="py-12 bg-white border-t border-gray-100">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">{product.name} — Technical Specifications</h2>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-gray-50 border border-gray-100 rounded-2xl divide-y divide-gray-100">
                      {product.specs.map(([k, v]) => (
                        <div key={k} className="flex flex-col sm:flex-row gap-1 sm:gap-4 px-6 py-3 text-sm">
                          <span className="text-gray-500 font-medium sm:w-40 flex-shrink-0">{k}</span>
                          <span className="text-gray-800">{v}</span>
                        </div>
                      ))}
                    </div>
                    {product.microLimits && (
                      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden self-start">
                        <div className="bg-gray-900 px-6 py-4">
                          <h3 className="text-base font-bold text-white">Microbiological Limits</h3>
                        </div>
                        <div className="divide-y divide-gray-50">
                          {product.microLimits.map(([k, v]) => (
                            <div key={k} className="flex justify-between items-center gap-4 px-6 py-3 text-sm">
                              <span className="text-gray-600">{k}</span>
                              <span className="font-semibold text-gray-900 text-right">{v}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {isFrozenProduct(product) && (
              <div className="py-12 bg-white border-t border-gray-100">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Packaging &amp; Shipping</h2>
                  <div className="bg-gray-50 border border-gray-100 rounded-2xl divide-y divide-gray-100">
                    {FROZEN_PACKAGING_POINTS.map(([k, v]) => (
                      <div key={k} className="flex flex-col sm:flex-row gap-1 sm:gap-4 px-6 py-3 text-sm">
                        <span className="text-gray-500 font-medium sm:w-36 flex-shrink-0">{k}</span>
                        <span className="text-gray-800">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="py-12 bg-gray-50 border-t border-gray-100">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{product.name} Export Markets</h2>
                <p className="text-gray-600 mb-8 max-w-3xl">
                  We export {product.name.toLowerCase()} from India to importers, distributors and food-service
                  companies across the Middle East, produced under {CERTIFICATIONS_SHORT} certified systems. Buyers
                  from other countries are welcome to enquire.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {EXPORT_MARKETS.map((market) => (
                    <div key={market.region} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                      <h3 className="text-lg font-bold text-gray-900 mb-1">
                        {product.name} Exporter to {market.region}
                      </h3>
                      <p className="text-xs text-amber-700 font-semibold mb-3">{market.countries}</p>
                      <p className="text-gray-600 text-sm leading-relaxed">{market.copy(product.name)}</p>
                    </div>
                  ))}
                </div>
                {product.id === 1 && (
                  <p className="mt-6 text-sm text-gray-700">
                    Importing sweet corn into Russia?{' '}
                    <a href="/frozen-sweet-corn-russia" className="text-amber-600 font-semibold hover:text-amber-700">
                      Frozen sweet corn supplier for Russia →
                    </a>
                    <span className="mx-2 text-gray-300">|</span>
                    <a href="/ru/frozen-sweet-corn" hrefLang="ru" className="text-amber-600 font-semibold hover:text-amber-700">
                      На русском →
                    </a>
                  </p>
                )}
              </div>
            </div>

            {product.faqs && (
              <div className="py-12 bg-white border-t border-gray-100">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">{product.name} — FAQs</h2>
                  <div className="space-y-4">
                    {product.faqs.map(({ q, a }) => (
                      <div key={q} className="bg-gray-50 rounded-xl border border-gray-100 p-6">
                        <h3 className="font-semibold text-gray-900 mb-2">{q}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div id="enquiry" className="py-12 bg-gray-50 border-t border-gray-100 scroll-mt-20">
              <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Request a Quote for {product.name}</h2>
                <p className="text-gray-600 mb-6">
                  Tell us your quantity, destination and packing needs. Our export team will reply with pricing and
                  availability.
                </p>
                <EnquiryForm defaultProduct={product.name} />
              </div>
            </div>
          </>
        )}
      </ProductClient>
    </>
  )
}
