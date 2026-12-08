import './globals.css';
import './whatsapp-icon.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Image from 'next/image';
import Analytics from '@/components/Analytics';
import { productSeoData, OG_IMAGE } from '@/lib/productData';

const inter = Inter({ subsets: ['latin'] });

const BASE_URL = 'https://bfffrozencorns.com';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'IQF Frozen Vegetables Exporter from India | BFF Frozen Corns',
    template: '%s | BFF',
  },
  description:
    'Indian supplier of IQF frozen sweet corn, green peas, mixed vegetables, okra, bitter gourd and cauliflower for B2B importers, distributors and wholesalers in Saudi Arabia, Qatar and the GCC. Full-container, single-product shipments. HACCP & ISO 22000 certified.',
  keywords: [
    'frozen vegetables exporter from India',
    'sweet corn exporter from India',
    'frozen sweet corn exporter from India',
    'frozen okra exporter from India',
    'frozen okra cut exporter India',
    'frozen whole okra exporter India',
    'frozen bitter gourd exporter from India',
    'frozen karela exporter India',
    'green peas exporter from India',
    'IQF frozen sweet corn exporter',
    'frozen cauliflower exporter from India',
    'IQF cauliflower florets supplier',
    'frozen cauliflower supplier Saudi Arabia',
    'frozen cauliflower supplier Qatar',
    'frozen sweet corn supplier Saudi Arabia',
    'frozen sweet corn supplier Qatar',
    'frozen vegetables supplier in Saudi Arabia',
    'frozen vegetables supplier in Qatar',
    'frozen green peas exporter to Saudi Arabia',
    'frozen green peas exporter to Qatar',
    'Indian frozen vegetables exporter Saudi Arabia',
    'Indian frozen vegetables exporter Qatar',
    'frozen food wholesale supplier Saudi Arabia',
    'frozen food wholesale supplier Qatar',
    'IQF green peas supplier India',
    'frozen mixed vegetables exporter from India',
    'frozen vegetables exporter India',
    'IQF frozen vegetables manufacturer India',
    'APEDA registered frozen food exporter',
    'bulk frozen vegetables supplier India',
    'IQF frozen corn exporter India',
    'Baliraja Farm Fresh',
    'BFF frozen corns',
    'frozen vegetables bulk export Maharashtra',
    'FSSAI certified frozen food India',
    'HACCP certified frozen vegetables exporter India',
    'ISO 22000 certified frozen food exporter India',
    'cold chain frozen food supplier India',
    'frozen vegetable manufacturer Maharashtra',
  ],
  authors: [{ name: 'Baliraja Farm Fresh', url: BASE_URL }],
  creator: 'Baliraja Farm Fresh',
  publisher: 'Baliraja Farm Fresh',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: BASE_URL,
    title: 'BFF Frozen Corns | Frozen Vegetables Exporter from India',
    description:
      'Indian exporter of IQF frozen sweet corn, okra, green peas, bitter gourd, cauliflower & mixed vegetables. Full-container, single-product shipments to Saudi Arabia, Qatar & the GCC. HACCP & ISO 22000 certified.',
    siteName: 'BFF Frozen Corns — Baliraja Farm Fresh',
    images: [OG_IMAGE],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BFF Frozen Corns | Frozen Vegetables Exporter India',
    description:
      'IQF frozen sweet corn, okra, green peas, bitter gourd, cauliflower & mixed vegetables from India. Full-container, single-product shipments to Saudi Arabia & Qatar. HACCP & ISO 22000 certified.',
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
  },
  category: 'food & agriculture',
  verification: {
    google: '90jiNIrsFYkMjpjTTv0vSPdKe3wcZwE_lBY_8Kz691g',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'FoodEstablishment'],
        '@id': `${BASE_URL}/#organization`,
        name: 'Baliraja Farm Fresh — BFF Frozen Corns',
        alternateName: 'BFF Frozen Corns',
        url: BASE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${BASE_URL}/logo.png`,
          width: 200,
          height: 200,
        },
        image: `${BASE_URL}/logo.png`,
        description:
          'IQF frozen vegetables exporter from India — frozen sweet corn, okra (cut, whole and baby), bitter gourd, cauliflower, green peas and mixed vegetables. HACCP & ISO 22000 certified, FSSAI licensed, APEDA registered. 50 MT/day processing capacity. Supplying 10+ countries since 2020.',
        foundingDate: '2020',
        numberOfEmployees: { '@type': 'QuantitativeValue', minValue: 50 },
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Sakharwadi, Talegaon Male',
          addressLocality: 'Ahilyanagar',
          addressRegion: 'Maharashtra',
          postalCode: '413708',
          addressCountry: 'IN',
        },
        geo: {
          '@type': 'GeoCoordinates',
          addressCountry: 'IN',
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+91-7559258750',
            contactType: 'sales',
            areaServed: 'Worldwide',
            availableLanguage: ['English', 'Hindi', 'Marathi'],
          },
          {
            '@type': 'ContactPoint',
            email: 'exports@bfffrozencorns.com',
            contactType: 'customer support',
            areaServed: 'Worldwide',
          },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Frozen Vegetables Export Catalogue',
          itemListElement: productSeoData.map(({ id, name }) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Product', name, url: `${BASE_URL}/products/${id}` },
          })),
        },
        sameAs: [
          'https://www.linkedin.com/company/baliraja-farm-fresh',
          'https://www.instagram.com/balirajafarmfresh/',
          'https://www.facebook.com/profile.php?id=61597138179367',
        ],
        knowsAbout: [
          'Frozen Vegetable Export',
          'IQF Processing',
          'Cold Chain Logistics',
          'Food Safety Standards',
          'HACCP',
          'ISO 22000 Food Safety Management',
        ],
        hasCredential: ['HACCP', 'ISO 22000', 'FSSAI License', 'APEDA Registration', 'Importer Exporter Code (IEC)'].map((name) => ({
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'certification',
          name,
        })),
        areaServed: [
          'United Arab Emirates',
          'Saudi Arabia',
          'Qatar',
          'United Kingdom',
          'United States',
          'Germany',
          'Canada',
          'Singapore',
          'Australia',
          'Japan',
          'India',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        url: BASE_URL,
        name: 'BFF Frozen Corns — Baliraja Farm Fresh',
        description:
          'Frozen vegetables exporter from India. Bulk supply of IQF frozen sweet corn, okra, bitter gourd, cauliflower, green peas and mixed vegetables.',
        publisher: { '@id': `${BASE_URL}/#organization` },
        inLanguage: 'en-US',
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${BASE_URL}/#products`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Are you a sweet corn exporter from India?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Baliraja Farm Fresh (BFF) is a leading sweet corn exporter from India. We export IQF frozen sweet corn kernels and whole corn cobs processed at our Ahilyanagar, Maharashtra facility. HACCP & ISO 22000 certified, FSSAI licensed, APEDA registered. Bulk supply to UAE, UK, USA, Germany and Asia.',
            },
          },
          {
            '@type': 'Question',
            name: 'Are you a green peas exporter from India?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Baliraja Farm Fresh is an IQF green peas supplier and exporter from India. Our peas are uniform and tender, individually quick frozen, and packed in 10 kg cartons, with private label available. Shelf life is 18 months at -18°C or below.',
            },
          },
          {
            '@type': 'Question',
            name: 'Are you a frozen okra exporter from India?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. We export IQF frozen okra (bhindi) from India in two formats: frozen okra cut and frozen okra whole. Tender okra is washed, graded and IQF-frozen within hours of harvest, so it stays free-flowing and bright green. Available in retail packs and bulk export cartons for importers in the Middle East, UK, USA and Canada.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you export frozen bitter gourd (karela)?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Baliraja Farm Fresh exports IQF frozen bitter gourd slices from India. Slices are cut to a uniform thickness of approx. 4–5 mm, checked with digital calipers on every batch, and IQF-frozen to keep their green colour. Supplied in bulk to importers and ethnic grocers worldwide.',
            },
          },
          {
            '@type': 'Question',
            name: 'Which frozen vegetables do you export from India?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'We are a frozen vegetables exporter from India supplying IQF sweet corn kernels, frozen corn cobs, frozen okra (cut, whole and baby), frozen bitter gourd, cauliflower, green peas and mixed vegetables from our certified facility in Ahilyanagar, Maharashtra, India.',
            },
          },
          {
            '@type': 'Question',
            name: 'Are you a HACCP and ISO 22000 certified frozen food exporter?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Baliraja Farm Fresh is HACCP certified and ISO 22000 certified, FSSAI licensed and APEDA registered. All our frozen vegetables are processed under strict quality control and international food safety standards, making them export-ready for the Middle East, Europe, USA and other markets.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is the minimum order quantity for export?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Our minimum order is one full 40 ft reefer container of a single product, for example a full container of IQF sweet corn or of green peas. We pack any pack size to your requirement, with custom labelling for your market.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you supply frozen vegetables to Saudi Arabia and Qatar?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. We are an Indian supplier of IQF frozen sweet corn, green peas, mixed vegetables, okra, bitter gourd and cauliflower for B2B importers, frozen food distributors and wholesalers in Saudi Arabia and Qatar. We ship full 40 ft reefer containers, one product per container, to Jeddah, Dammam and Hamad Port, with Arabic/English labelling available.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is your production capacity?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Our facility has a daily production capacity of 50 MT with 5 blast freezers (10 MT each), IQF processing at 2 MT/hour, and cold storage capacity of 2000 MT.',
            },
          },
        ],
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>
        <Analytics />
        {children}
        <a
          href="https://wa.me/917559258750?text=Hello%20Baliraja%20Farm%20Fresh,%20I%20have%20an%20inquiry%20about%20your%20frozen%20corn%20and%20vegetable%20products."
          className="whatsapp-icon"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact us on WhatsApp"
        >
          <Image
            src="/whatsapp.png" // <-- ensure this path is correct
            alt="WhatsApp"
            width={70}   // adjust size as needed
            height={70}  // adjust size as needed
          />
        </a>
      </body>
    </html>
  );
}
