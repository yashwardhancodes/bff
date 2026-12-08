import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { OG_IMAGE } from '@/lib/productData'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import { blogPosts, formatDate } from '@/lib/blogData'
import { productImages } from '@/lib/productImages'

const BASE_URL = 'https://bfffrozencorns.com'

export const metadata: Metadata = {
  title: 'Frozen Vegetables Export Blog — Guides for Importers',
  description:
    'Guides for importers buying frozen vegetables from India: IQF sweet corn, frozen okra, bitter gourd, cauliflower, green peas, certifications, documentation and cold-chain shipping.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Frozen Vegetables Export Blog | Baliraja Farm Fresh',
    description: 'Practical guides for importers sourcing IQF frozen vegetables from India.',
    url: `${BASE_URL}/blog`,
    type: 'website',
    images: [OG_IMAGE],
  },
}

export default function BlogIndexPage() {
  const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div className="min-h-screen bg-white">
      <SiteNav />

      <div className="bg-amber-50 border-b border-amber-100 pt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="text-sm text-gray-500 mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-amber-600 transition-colors">Home</Link>
            <span className="mx-2">›</span>
            <span className="text-gray-800 font-medium">Blog</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Frozen Vegetables Export Guides</h1>
          <p className="text-lg text-gray-600 max-w-3xl">
            Practical guides for importers, distributors and food manufacturers sourcing IQF frozen vegetables from
            India.
          </p>
        </div>
      </div>

      <div className="py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-lg transition-shadow flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={productImages[post.coverProductId]}
                  alt={post.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <p className="text-xs text-gray-400 mb-2">
                  {formatDate(post.date)} · {post.readMinutes} min read
                </p>
                <h2 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-amber-700 leading-snug">{post.title}</h2>
                <p className="text-sm text-gray-600 mb-4">{post.description}</p>
                <span className="mt-auto text-amber-600 font-semibold text-sm">Read guide →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <SiteFooter />
    </div>
  )
}
