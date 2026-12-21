import { MetadataRoute } from 'next';
import { productSeoData } from '@/lib/productData';
import { blogPosts } from '@/lib/blogData';

const BASE_URL = 'https://bfffrozencorns.com';
const LAST_UPDATED = '2026-12-21';

export default function sitemap(): MetadataRoute.Sitemap {
  const productRoutes: MetadataRoute.Sitemap = productSeoData.map((product) => ({
    url: `${BASE_URL}/products/${product.id}`,
    lastModified: LAST_UPDATED,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: LAST_UPDATED,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/frozen-vegetables`,
      lastModified: LAST_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/certifications`,
      lastModified: LAST_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: LAST_UPDATED,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/frozen-sweet-corn-russia`,
      lastModified: LAST_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: { languages: { en: `${BASE_URL}/frozen-sweet-corn-russia`, ru: `${BASE_URL}/ru/frozen-sweet-corn` } },
    },
    {
      url: `${BASE_URL}/ru/frozen-sweet-corn`,
      lastModified: LAST_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: { languages: { ru: `${BASE_URL}/ru/frozen-sweet-corn`, en: `${BASE_URL}/frozen-sweet-corn-russia` } },
    },
    ...productRoutes,
    ...blogRoutes,
  ];
}
