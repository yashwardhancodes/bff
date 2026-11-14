import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import EnquiryForm from '@/components/EnquiryForm'
import { blogPosts, getBlogPost, formatDate } from '@/lib/blogData'
import { getProductSeo, type ProductSeoData } from '@/lib/productData'
import { productImages } from '@/lib/productImages'

const BASE_URL = 'https://bfffrozencorns.com'

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return { title: 'Article Not Found', robots: { index: false, follow: false } }
  const cover = productImages[post.coverProductId]

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `${BASE_URL}/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.date,
      siteName: 'BFF Frozen Corns — Baliraja Farm Fresh',
      images: [{ url: cover.src, width: cover.width, height: cover.height, alt: post.title }],
    },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()

  const relatedProducts = post.relatedProductIds
    .map(getProductSeo)
    .filter((p): p is ProductSeoData => p !== undefined)
  const morePosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2)

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    keywords: post.keywords.join(', '),
    image: `${BASE_URL}${productImages[post.coverProductId].src}`,
    mainEntityOfPage: `${BASE_URL}/blog/${post.slug}`,
    author: { '@type': 'Organization', name: 'Baliraja Farm Fresh', url: BASE_URL },
    publisher: { '@id': `${BASE_URL}/#organization` },
  }
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: `${BASE_URL}/blog/${post.slug}` },
    ],
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <SiteNav />

      <article>
        <header className="bg-amber-50 border-b border-amber-100 pt-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <nav className="text-sm text-gray-500 mb-4" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-amber-600 transition-colors">Home</Link>
              <span className="mx-2">›</span>
              <Link href="/blog" className="hover:text-amber-600 transition-colors">Blog</Link>
            </nav>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 leading-tight">{post.title}</h1>
            <p className="text-sm text-gray-500">
              Baliraja Farm Fresh · {formatDate(post.date)} · {post.readMinutes} min read
            </p>
          </div>
        </header>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="relative h-56 sm:h-72 rounded-2xl overflow-hidden mb-8">
            <Image
              src={productImages[post.coverProductId]}
              alt={post.title}
              fill
              priority
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </div>

          <p className="text-lg text-gray-700 leading-relaxed mb-8">{post.intro}</p>

          {post.sections.map((section) => (
            <section key={section.heading} className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{section.heading}</h2>
              {section.paragraphs.map((para) => (
                <p key={para} className="text-gray-700 leading-relaxed mb-3">
                  {para}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2 mt-3">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-gray-700 leading-relaxed">
                      <span className="text-amber-500 font-bold mt-0.5 flex-shrink-0">✓</span>
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </article>

      {/* Related products */}
      <section className="py-12 bg-gray-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Products Mentioned in This Guide</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedProducts.slice(0, 4).map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.id}`}
                className="group bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative h-32 sm:h-40 overflow-hidden">
                  <Image
                    src={productImages[p.id]}
                    alt={p.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-3">
                  <h3 className="text-sm font-semibold text-gray-900 group-hover:text-amber-700 leading-snug">{p.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquiry" className="py-12 bg-white border-t border-gray-100 scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Talk to Our Export Team</h2>
          <p className="text-gray-600 mb-6">Get pricing, samples and specifications for your market.</p>
          <EnquiryForm defaultProduct={relatedProducts[0]?.name} />
        </div>
      </section>

      {/* More posts */}
      {morePosts.length > 0 && (
        <section className="py-12 bg-gray-50 border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">More Guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {morePosts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="bg-white border border-gray-100 rounded-xl p-5 hover:shadow-md transition-shadow"
                >
                  <h3 className="font-bold text-gray-900 mb-1 hover:text-amber-700">{p.title}</h3>
                  <p className="text-sm text-gray-600">{p.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <SiteFooter />
    </div>
  )
}
