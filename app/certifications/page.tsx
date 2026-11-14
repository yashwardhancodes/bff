import fs from 'fs'
import path from 'path'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { OG_IMAGE } from '@/lib/productData'
import { BadgeCheck, Download, ExternalLink, FileText } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import { certifications } from '@/lib/certifications'

const BASE_URL = 'https://bfffrozencorns.com'

export const metadata: Metadata = {
  title: 'Certifications — HACCP, ISO 22000, FSSAI, APEDA & IEC',
  description:
    'Baliraja Farm Fresh is a HACCP and ISO 22000 certified, FSSAI licensed, APEDA registered and IEC holding frozen vegetables exporter from India. View our HACCP and ISO 22000:2018 certificates and request copies of our licences.',
  keywords: [
    'HACCP certified frozen vegetables exporter India',
    'ISO 22000 certified frozen food exporter India',
    'FSSAI licensed frozen vegetables exporter',
    'APEDA registered exporter India',
    'frozen vegetables exporter certifications',
  ],
  alternates: { canonical: '/certifications' },
  openGraph: {
    title: 'Certifications | Baliraja Farm Fresh — Frozen Vegetables Exporter from India',
    description: 'HACCP and ISO 22000:2018 certified, FSSAI licensed, APEDA and IEC registered frozen vegetables exporter from India.',
    url: `${BASE_URL}/certifications`,
    type: 'website',
    images: [OG_IMAGE],
  },
}

// Certificate files are only linked once they have been added to /public
function fileExists(publicPath: string) {
  return fs.existsSync(path.join(process.cwd(), 'public', publicPath))
}

function requestLink(certName: string) {
  const text = `Hello Baliraja Farm Fresh, please share a copy of your ${certName} certificate for our supplier approval.`
  return `https://wa.me/917559258750?text=${encodeURIComponent(text)}`
}

export default function CertificationsPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Certifications', item: `${BASE_URL}/certifications` },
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
            <span className="text-gray-800 font-medium">Certifications</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Certified Frozen Vegetables Exporter from India
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl leading-relaxed">
            Baliraja Farm Fresh is HACCP certified, ISO 22000:2018 certified, FSSAI licensed, APEDA registered and holds an Importer Exporter Code (IEC). Every
            shipment of IQF sweet corn, okra, bitter gourd, French fries, broccoli and other frozen vegetables is
            produced under these food safety systems at our facility in Ahilyanagar, Maharashtra.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            {certifications.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="bg-white border border-amber-200 text-gray-800 text-sm px-4 py-1.5 rounded-full font-semibold hover:border-amber-400 transition-colors"
              >
                ✓ {c.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Certificates */}
      <div className="py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((c) => {
            const file = c.file && fileExists(c.file) ? c.file : undefined
            const preview = file && c.fileIsImage
            const verifyUrl = c.details?.verifyUrl
            const rows = c.details
              ? ([
                  ['Issued by', c.details.issuer],
                  [c.details.numberLabel ?? 'Certificate no.', c.details.certificateNo],
                  ['Issued', c.details.issued],
                  ['Valid until', c.details.validUntil],
                  ['Scope', c.details.scope],
                ].filter(([, v]) => v) as [string, string][])
              : []

            return (
              <section
                key={c.id}
                id={c.id}
                className={`scroll-mt-20 bg-white border border-gray-100 rounded-2xl shadow-sm p-6 ${
                  preview ? 'md:col-span-2 grid grid-cols-1 md:grid-cols-[1fr_260px] gap-8' : 'flex flex-col'
                }`}
              >
                <div className="flex flex-col">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                      <BadgeCheck className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">{c.title ?? `${c.name} Certified`}</h2>
                      <p className="text-sm text-gray-500">{c.fullName}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">{c.summary}</p>
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">What it means for buyers</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{c.buyerBenefit}</p>
                  {rows.length > 0 && (
                    <dl className="bg-gray-50 border border-gray-100 rounded-xl divide-y divide-gray-100 text-sm mb-6">
                      {rows.map(([k, v]) => (
                        <div key={k} className="flex flex-col sm:flex-row gap-1 sm:gap-4 px-4 py-2.5">
                          <dt className="text-gray-500 font-medium sm:w-32 flex-shrink-0">{k}</dt>
                          <dd className="text-gray-800">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <div className="mt-auto flex flex-wrap gap-3">
                    {file ? (
                      <a
                        href={file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors"
                      >
                        <Download className="h-4 w-4" /> {c.fileIsImage ? 'View' : 'Download'} {c.name} Certificate
                      </a>
                    ) : (
                      <a
                        href={requestLink(c.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border-2 border-amber-500 text-amber-700 hover:bg-amber-50 font-semibold text-sm px-4 py-2 rounded-lg transition-colors"
                      >
                        <FileText className="h-4 w-4" /> Request a copy
                      </a>
                    )}
                    {verifyUrl && (
                      <a
                        href={verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border-2 border-gray-200 hover:border-amber-400 text-gray-700 font-semibold text-sm px-4 py-2 rounded-lg transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" /> Verify
                      </a>
                    )}
                  </div>
                </div>
                {preview && (
                  <a
                    href={file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block relative rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-shadow self-start"
                    style={{ aspectRatio: c.imageSize ? `${c.imageSize.width} / ${c.imageSize.height}` : '1 / 1.41' }}
                    aria-label={`View ${c.name} certificate`}
                  >
                    <Image
                      src={file}
                      alt={`${c.name} certificate — Baliraja Farm Fresh${c.details?.certificateNo ? `, ${c.details.certificateNo}` : ''}`}
                      fill
                      sizes="260px"
                      className="object-cover"
                    />
                  </a>
                )}
              </section>
            )
          })}
        </div>
      </div>

      {/* Documentation */}
      <div className="py-14 bg-gray-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Export Documentation With Every Shipment</h2>
          <p className="text-gray-600 mb-6 max-w-3xl">
            Alongside our certifications, we prepare the standard documents importers need for customs clearance.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              'Phytosanitary Certificate',
              'Certificate of Origin',
              'Certificate of Analysis (COA)',
              'Commercial Invoice & Packing List',
              'Bill of Lading',
              'HACCP batch records on request',
            ].map((doc) => (
              <div key={doc} className="flex items-center gap-2 bg-white border border-gray-100 rounded-xl px-4 py-3 text-sm text-gray-700">
                <span className="text-amber-500 font-bold">✓</span> {doc}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-14 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Need Certificates for Supplier Approval?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Our export team can share certificate copies, product specifications and sample reports for your
            approval process.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={requestLink('HACCP, ISO 22000, FSSAI, APEDA and IEC')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-4 rounded-xl transition-colors"
            >
              <FaWhatsapp size={20} /> Request All Certificates
            </a>
            <Link
              href="/frozen-vegetables"
              className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-4 rounded-xl transition-colors"
            >
              View Our Products
            </Link>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  )
}
