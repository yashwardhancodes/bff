'use client'

import { useState } from 'react'
import { Leaf, Phone, Mail, MapPin, Star, Globe, ShieldCheck, Truck, Award, BadgeCheck, FileCheck2 } from 'lucide-react'
import SiteNav from '@/components/SiteNav'
import ProductPhoto from '@/components/ProductPhoto'
import { productSeoData, isProductVisible } from '@/lib/productData'
import { productImages } from '@/lib/productImages'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Image, { StaticImageData } from 'next/image'
import Link from 'next/link'
import { FaWhatsapp, FaLinkedin, FaInstagram, FaFacebook } from 'react-icons/fa';

 
// Import image files with proper TypeScript typing
import brandIcon from '@/app/icon.png'
import frozen from '@/public/frozen.jpg'
import cob from '@/public/cob.jpg'
import mixed from '@/public/mixed.jpg'
import babycorn from '@/public/babycorn.jpg'
import maize from '@/public/maize.jpg'
import onion from '@/public/onion.jpg'
import onionPowder from '@/public/onionPowder.jpg'
import peas from '@/public/peas.jpg'
import okraCut from '@/public/okra-cut.jpg'
import okraWhole from '@/public/okra-whole.jpg'
import bitterGourd from '@/public/bitter-gourd.jpg'
import frenchFries from '@/public/french-fries.jpg'
import broccoli from '@/public/broccoli.jpg'

// Define TypeScript interface for product data
interface Product {
  id: number
  name: string
  description: string
  image: StaticImageData
  details: string
  highlights: string[]
  nutrition: {
    servingSize: string
    calories: number
    totalFat: string
    sodium: string
    totalCarbs: string
    protein: string
  }
  storage: {
    instructions: string
    shelfLife: string
    usageTips: string[]
  }
}

export default function Home() {
  const [showMore, setShowMore] = useState<boolean>(true)

    const generateWhatsAppLink = (productName: string) => {
        const phoneNumber = '+917559258750'
        const message = encodeURIComponent(`Hello, I'm interested in enquiring about ${productName}. Can you provide more details?`)
        return `https://wa.me/${phoneNumber}?text=${message}`
    }

  // Product data with farm-sourced emphasis
  const products: Product[] = [
    {
      id: 1,
      name: 'Frozen Sweet Corn Kernels',
      description: 'Farm-sourced sweet corn kernels, flash-frozen to preserve their natural sweetness.',
      image: frozen,
      details: 'Sourced from selected farms, our Frozen Sweet Corn Kernels are harvested at peak ripeness and flash-frozen to lock in farm-fresh flavor and nutrition. Perfect for soups, salads, and side dishes.',
      highlights: [
        'Non-GMO sweet corn',
        'Sourced from selected farms',
        'Rich in fiber and vitamins',
        'Available in 1lb and 5lb packages',
      ],
      nutrition: {
        servingSize: '1 cup (134g)',
        calories: 80,
        totalFat: '1g',
        sodium: '15mg',
        totalCarbs: '17g',
        protein: '3g',
      },
      storage: {
        instructions: 'Store in freezer at 0°F (-18°C) or below. Use within recommended timeframe.',
        shelfLife: '18 months from production date',
        usageTips: [
          'Add to casseroles or stir-fries',
          'Steam for 3-5 minutes as a farm-fresh side dish',
          'Perfect for wholesome corn chowder',
        ],
      },
    },
    {
      id: 2,
      name: 'Farm-Fresh Frozen Corn Cobs',
      description: 'Sustainably grown whole corn cobs, flash-frozen to retain their farm-fresh taste.',
      image: cob,
      details: 'Our Farm-Fresh Frozen Corn Cobs are sourced from farms in Maharashtra and carefully selected for maximum flavor and tenderness. Flash-frozen to preserve their natural sweetness, they’re ideal for grilling, boiling, or roasting.',
      highlights: [
        'Sourced from selected farms',
        'Graded for size and tenderness',
        'Perfect for BBQs and family meals',
        'Available in packs of 4, 8, or 12',
      ],
      nutrition: {
        servingSize: '1 cob (125g)',
        calories: 90,
        totalFat: '1g',
        sodium: '10mg',
        totalCarbs: '19g',
        protein: '3g',
      },
      storage: {
        instructions: 'Store in freezer at 0°F (-18°C) or below. Use within recommended timeframe.',
        shelfLife: '18 months from production date',
        usageTips: [
          'Grill for 10-12 minutes with butter',
          'Boil for 5-7 minutes for a farm-fresh taste',
          'Great for sustainable summer barbecues',
        ],
      },
    },
    {
      id: 3,
      name: 'IQF Mixed Vegetables',
      description: 'IQF 4-way (peas, sweet corn, carrot, French beans) and 3-way (peas, sweet corn, carrot) blends.',
      image: mixed,
      details: 'Our IQF Mixed Vegetables combine the best of nature’s bounty, sourced from selected farms. This carefully crafted blend of tender carrots, sweet peas, crisp corn kernels, and fresh green beans is flash-frozen at peak ripeness. Perfect for busy families seeking organic, farm-fresh nutrition without the prep work.',
      highlights: [
        'Four premium vegetables',
        'Flash-frozen for maximum nutrition',
        'Sourced from sustainable farms',
        'No washing or chopping required',
      ],
      nutrition: {
        servingSize: '1 cup (134g)',
        calories: 54,
        totalFat: '0.1g',
        sodium: '38mg',
        totalCarbs: '12g',
        protein: '2.8g',
      },
      storage: {
        instructions: 'Store in freezer at 0°F (-18°C) or below. Use within recommended timeframe.',
        shelfLife: '18 months from production date',
        usageTips: [
          'Add directly to soups and stews',
          'Steam for 4-6 minutes as a wholesome side dish',
          'Great for farm-fresh fried rice and pasta dishes',
          'Perfect for sustainable meal prep',
        ],
      },
    },
    {
      id: 4,
      name: 'Frozen Baby Corns',
      description: 'Tender baby corns, sustainably sourced and frozen for gourmet dishes.',
      image: babycorn,
      details: 'Sourced from selected farms, our Frozen Baby Corns are hand-picked at peak freshness and flash-frozen to maintain their crisp texture. Ideal for gourmet stir-fries, salads, and appetizers with a farm-fresh taste.',
      highlights: [
        'Tender and rich in antioxidants',
        'Sourced from selected farms',
        'Perfect for Asian-inspired cuisine',
        'Available in 12oz and 2lb bags',
      ],
      nutrition: {
        servingSize: '1/2 cup (85g)',
        calories: 25,
        totalFat: '0g',
        sodium: '0mg',
        totalCarbs: '5g',
        protein: '1g',
      },
      storage: {
        instructions: 'Store in freezer at 0°F (-18°C) or below. Use within recommended timeframe.',
        shelfLife: '18 months from production date',
        usageTips: [
          'Stir-fry with soy sauce and garlic',
          'Add to farm-fresh salads for crunch',
          'Perfect for gourmet appetizers',
        ],
      },
    },
    {
      id: 5,
      name: 'IQF Green Peas',
      description: 'Uniform, tender IQF green peas — free-flowing, packed in 10 kg cartons, private label available.',
      image: peas,
      details: 'Our IQF green peas are uniform and tender, free from hard fibrous material, and individually quick frozen so every pea stays separate. Packed in 10 kg food-grade LDPE bags inside 5-ply cartons.',
      highlights: [
        'Uniform, tender peas, free from hard fibrous material',
        'IQF-frozen: free-flowing, no clumping',
        '18-month shelf life at -18°C or below',
        '10 kg master cartons; private label available',
      ],
      nutrition: {
        servingSize: '1 cup (134g)',
        calories: 79,
        totalFat: '0.4g',
        sodium: '7mg',
        totalCarbs: '14g',
        protein: '5g',
      },
      storage: {
        instructions: 'Store in freezer at 0°F (-18°C) or below. Use within recommended timeframe.',
        shelfLife: '18 months from production date',
        usageTips: [
          'Add to curries and stir-fries',
          'Steam for 3-5 minutes as a side dish',
          'Perfect for wholesome pea soup or pulao',
        ],
      },
    },
    {
      id: 9,
      name: 'Frozen Okra Cut',
      description: 'Tender okra (bhindi) cut into uniform pieces and IQF-frozen — free-flowing and ready to cook.',
      image: okraCut,
      details: 'Tender okra sourced from farms across Maharashtra, washed, trimmed, cut into uniform pieces and IQF-frozen within hours of harvest. Each piece stays separate and free-flowing — cook straight from frozen for curries, stews and ready meals.',
      highlights: [
        'Tender, young okra — uniform cut pieces',
        'IQF-frozen, free-flowing, no clumping',
        'Bright green colour, no added preservatives',
        'Available in retail packs and bulk export cartons',
      ],
      nutrition: {
        servingSize: '100g',
        calories: 33,
        totalFat: '0.2g',
        sodium: '7mg',
        totalCarbs: '7g',
        protein: '1.9g',
      },
      storage: {
        instructions: 'Store in freezer at -18°C or below. Do not refreeze once thawed.',
        shelfLife: '18 months from production date',
        usageTips: [
          'Cook straight from frozen — no thawing needed',
          'Perfect for bhindi masala and okra curry',
          'Add to stews, gumbo and ready meals',
        ],
      },
    },
    {
      id: 10,
      name: 'Frozen Okra Whole',
      description: 'Young, tender whole okra pods, stem-trimmed and IQF-frozen to keep their shape and texture.',
      image: okraWhole,
      details: 'Young, tender okra pods selected for size and colour, stem-trimmed and IQF-frozen whole to keep their shape and texture. Ideal for bhindi masala, stuffed okra, bamia and Middle Eastern and South Asian dishes.',
      highlights: [
        'Hand-selected tender pods, stem trimmed',
        'IQF-frozen whole — shape and texture retained',
        'Popular with Middle East and South Asian buyers',
        'Available in retail packs and bulk export cartons',
      ],
      nutrition: {
        servingSize: '100g',
        calories: 33,
        totalFat: '0.2g',
        sodium: '7mg',
        totalCarbs: '7g',
        protein: '1.9g',
      },
      storage: {
        instructions: 'Store in freezer at -18°C or below. Do not refreeze once thawed.',
        shelfLife: '18 months from production date',
        usageTips: [
          'Ideal for stuffed bhindi and bamia',
          'Shallow-fry or roast straight from frozen',
          'Great for tempura and grilled sides',
        ],
      },
    },
    {
      id: 11,
      name: 'Frozen Bitter Gourd Slices',
      description: 'Fresh green bitter gourd (karela) sliced to a uniform thickness and IQF-frozen.',
      image: bitterGourd,
      details: 'Fresh green bitter gourd (karela) from Maharashtra farms, washed, sliced to a uniform thickness and IQF-frozen within hours. Slice thickness is checked with digital calipers on every batch, so the slices cook evenly in curries, stir-fries and fried dishes.',
      highlights: [
        'Uniform slices, approx. 4–5 mm, caliper-checked',
        'IQF-frozen, deep green colour retained',
        'High demand with South Asian diaspora markets',
        'Available in retail packs and bulk export cartons',
      ],
      nutrition: {
        servingSize: '100g',
        calories: 17,
        totalFat: '0.2g',
        sodium: '5mg',
        totalCarbs: '3.7g',
        protein: '1g',
      },
      storage: {
        instructions: 'Store in freezer at -18°C or below. Do not refreeze once thawed.',
        shelfLife: '18 months from production date',
        usageTips: [
          'Fry straight from frozen for crispy karela',
          'Perfect for karela sabzi and stir-fries',
          'Use in curries, stuffed dishes and juices',
        ],
      },
    },
    {
      id: 12,
      name: 'Frozen French Fries (Finger Chips)',
      description: 'Straight-cut potato finger chips, IQF-frozen — fry straight from frozen for golden, crisp fries.',
      image: frenchFries,
      details: 'Straight-cut potato fries (finger chips) made from selected potatoes, IQF-frozen to keep each strip separate. Fry straight from frozen for a golden, crisp outside and soft inside — built for quick-service restaurants, hotels, caterers and retail.',
      highlights: [
        'Straight-cut, consistent length and thickness',
        'IQF-frozen — fry straight from the freezer',
        'Ideal for QSR, HoReCa and retail',
        'Available in retail packs and bulk export cartons',
      ],
      nutrition: {
        servingSize: '100g (frozen)',
        calories: 150,
        totalFat: '5g',
        sodium: '30mg',
        totalCarbs: '24g',
        protein: '2.3g',
      },
      storage: {
        instructions: 'Store in freezer at -18°C or below. Do not thaw before frying.',
        shelfLife: '18 months from production date',
        usageTips: [
          'Deep-fry at 175°C for 3–4 minutes',
          'Air-fry or oven-bake for a lighter option',
          'Season with salt, peri-peri or masala',
        ],
      },
    },
    {
      id: 13,
      name: 'Frozen Broccoli Florets',
      description: 'Bright green broccoli florets, uniformly cut and IQF-frozen to lock in colour and nutrients.',
      image: broccoli,
      details: 'Fresh broccoli heads cut into florets, blanched and IQF-frozen to keep their bright green colour, firm bite and nutrients. Ready for stir-fries, pasta, soups, salads and ready-meal production.',
      highlights: [
        'Uniformly cut florets, bright green colour',
        'IQF-frozen — free-flowing, no clumping',
        'Rich in vitamin C and dietary fibre',
        'Available in retail packs and bulk export cartons',
      ],
      nutrition: {
        servingSize: '100g',
        calories: 28,
        totalFat: '0.3g',
        sodium: '24mg',
        totalCarbs: '5.4g',
        protein: '3g',
      },
      storage: {
        instructions: 'Store in freezer at -18°C or below. Do not refreeze once thawed.',
        shelfLife: '18 months from production date',
        usageTips: [
          'Steam for 3–4 minutes straight from frozen',
          'Add to stir-fries, pasta and soups',
          'Roast with olive oil and garlic',
        ],
      },
    },
    {
      id: 6,
      name: 'Fresh Onions',
      description: 'Farm-fresh onions, harvested from sustainable fields for everyday cooking.',
      image: onion,
      details: 'Our Fresh Onions are grown in Maharashtra using sustainable practices. These firm, flavorful onions are perfect for daily Indian cooking, curries, salads, and as a base for many dishes. Not frozen — kept fresh for maximum versatility.',
      highlights: [
        'Freshly harvested from Maharashtra farms',
        'Sustainably grown',
        'Essential for everyday cooking',
        'Available in 2kg and 5kg mesh bags',
      ],
      nutrition: {
        servingSize: '1 medium onion (110g)',
        calories: 44,
        totalFat: '0.1g',
        sodium: '4mg',
        totalCarbs: '10g',
        protein: '1.2g',
      },
      storage: {
        instructions: 'Store in a cool, dry, well-ventilated place. Keep away from direct sunlight.',
        shelfLife: '4-6 weeks when stored properly',
        usageTips: [
          'Use as a base for curries and gravies',
          'Add raw to salads and raita',
          'Perfect for sautéing with spices',
        ],
      },
    },
    {
      id: 7,
      name: 'Dry Mature Maize',
      description: 'Full matured and dry maize cobs, sustainably sourced from Maharashtra farms.',
      image: maize,
      details: 'Our Dry Mature Maize is harvested at full maturity and naturally dried on selected farms. These hard, golden cobs are ideal for grinding into maize flour, making popcorn, or traditional uses. Delivered dry, not frozen or fresh sweet corn.',
      highlights: [
        'Fully matured and naturally dried',
        'Sourced from selected farms',
        'Perfect for flour, popcorn and traditional recipes',
        'Available in packs of 5kg and 10kg',
      ],
      nutrition: {
        servingSize: '100g (dry kernels)',
        calories: 365,
        totalFat: '4.7g',
        sodium: '35mg',
        totalCarbs: '74g',
        protein: '9g',
      },
      storage: {
        instructions: 'Store in a cool, dry place in an airtight container. Keep away from moisture.',
        shelfLife: '12 months from production date',
        usageTips: [
          'Grind into fresh maize flour (makka atta)',
          'Use for making popcorn or roasted snacks',
          'Ideal for traditional Indian recipes and animal feed',
        ],
      },
    },
    {
      id: 8,
      name: 'Onion Powder',
      description: 'Premium dehydrated onion powder, processed from farm-fresh onions with no additives.',
      image: onionPowder,
      details: 'Our Onion Powder is carefully processed from premium farm-fresh onions grown across Maharashtra. The onions are hygienically cleaned, sliced, dehydrated at controlled temperatures, and finely ground to deliver a consistent flavour and aroma. Free from artificial additives and preservatives, it is ideal for food manufacturers, spice blenders, restaurants, and export markets worldwide.',
      highlights: [
        'Made from 100% farm-fresh onions',
        'No artificial additives or preservatives',
        'Fine texture with consistent flavour',
        'Available in bulk export packaging (25 kg bags)',
      ],
      nutrition: {
        servingSize: '1 tsp (3g)',
        calories: 9,
        totalFat: '0g',
        sodium: '1mg',
        totalCarbs: '2g',
        protein: '0.3g',
      },
      storage: {
        instructions: 'Store in a cool, dry place in an airtight container. Keep away from moisture, heat, and direct sunlight.',
        shelfLife: '18 months from production date',
        usageTips: [
          'Use as a seasoning in soups, gravies, and marinades',
          'Ideal for spice blends, ready-to-cook mixes, and snack coatings',
          'Perfect for food processing and industrial use',
        ],
      },
    },
  ];

  // Products added from the spec catalogue have no hand-written card above; list them after the frozen range
  const nonFrozenIds = [6, 7, 8]
  const extraProducts = productSeoData
    .filter((seo) => !products.some((p) => p.id === seo.id))
    .map((seo) => ({
      id: seo.id,
      name: seo.name,
      description: seo.details.split('. ')[0] + '.',
      image: productImages[seo.id] as StaticImageData | undefined,
    }))
  const productCards = [
    ...products.filter((p) => !nonFrozenIds.includes(p.id)),
    ...extraProducts,
    ...products.filter((p) => nonFrozenIds.includes(p.id)),
  ].filter((p) => isProductVisible(p.id))

  return (
    <div className="min-h-screen bg-white">
      <SiteNav />

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center">
        {/* Background — mosaic of the frozen vegetable range, gradient darker on left for readability */}
        <div className="absolute inset-0 z-0 grid grid-cols-2 grid-rows-4 md:grid-cols-4 md:grid-rows-2">
          {[
            { src: mixed, alt: 'Frozen mixed vegetables' },
            { src: okraWhole, alt: 'Frozen whole okra' },
            { src: frozen, alt: 'IQF frozen sweet corn kernels' },
            { src: bitterGourd, alt: 'Frozen bitter gourd slices' },
            { src: peas, alt: 'Frozen green peas' },
            { src: okraCut, alt: 'Frozen cut okra' },
            { src: cob, alt: 'Frozen sweet corn cobs' },
            { src: productImages[14], alt: 'IQF frozen cauliflower florets' },
          ].map(({ src, alt }, i) => (
            <div key={alt} className="relative overflow-hidden">
              <Image
                src={src}
                alt={alt}
                fill
                priority={i < 4}
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/40" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* LEFT */}
            <div>
              <span className="inline-block bg-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded uppercase tracking-widest mb-7">
                Est. 2020 · India
              </span>

              <h1 className="font-extrabold text-white leading-tight mb-5">
                <span className="block text-4xl md:text-6xl">Frozen Vegetables</span>
                <span className="block text-4xl md:text-6xl text-amber-400">Exporter from India</span>
              </h1>

              <p className="text-lg text-white/75 mb-10">
                IQF sweet corn, okra, green peas, bitter gourd, cauliflower &amp; mixed vegetables.
                Full 40 ft reefer containers, single-product shipments, any pack size. HACCP &amp; ISO 22000 certified.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="#products">
                  <Button size="lg" className="bg-amber-500 hover:bg-amber-600 font-semibold px-8 h-12 w-full sm:w-auto">
                    View Products
                  </Button>
                </Link>
                <a
                  href="mailto:exports@bfffrozencorns.com?subject=Export%20Inquiry%20-%20IQF%20Frozen%20Vegetables"
                  className="inline-flex items-center justify-center gap-2 border-2 border-white/60 text-white hover:border-amber-400 hover:text-amber-400 font-semibold px-8 h-12 rounded-md transition-colors"
                >
                  <Globe className="h-5 w-5" />
                  Export Inquiry
                </a>
              </div>
            </div>

            {/* RIGHT — stats card */}
            <div className="hidden lg:flex justify-end">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 w-full max-w-xs">
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { number: '50 MT', label: 'Daily Capacity' },
                    { number: '10+',  label: 'Countries' },
                    { number: String(productSeoData.length), label: 'Products' },
                    { number: '18mo', label: 'Shelf Life' },
                  ].map(({ number, label }) => (
                    <div key={label} className="bg-white/10 rounded-xl p-4 text-center">
                      <div className="text-3xl font-extrabold text-amber-400">{number}</div>
                      <div className="text-xs text-white/70 mt-1">{label}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-white/15 space-y-1.5">
                  {['HACCP Certified', 'ISO 22000 Certified', 'FSSAI Certified', 'APEDA Registered'].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-white/75 text-sm">
                      <span className="text-amber-400">✓</span> {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              India&apos;s Trusted Frozen Vegetables Exporter
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Baliraja Farm Fresh is a HACCP and ISO 22000 certified, FSSAI licensed and APEDA registered frozen vegetables exporter
              from Maharashtra, India. Since 2020 we have supplied global buyers with IQF frozen
              sweet corn, okra, bitter gourd, cauliflower, green peas and mixed vegetables.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                    <Star className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      IQF Frozen Vegetables — 50 MT/Day
                    </h3>
                    <p className="text-gray-600">
                      Advanced IQF processing plant with 50 MT daily capacity. Frozen sweet corn, okra,
                      bitter gourd, cauliflower, green peas and mixed vegetables are
                      processed and packed to international food safety standards.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Leaf className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      2000+ Farmer Network — Maharashtra
                    </h3>
                    <p className="text-gray-600">
                      Sourcing from 2000+ farmers across Maharashtra ensures year-round
                      supply of fresh raw material with full traceability — from farm to
                      export-ready frozen food packaging.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Globe className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      2000 MT Cold Storage — Export Ready
                    </h3>
                    <p className="text-gray-600">
                      Temperature-controlled cold storage of 2000 MT capacity with 5 blast
                      freezers ensures product quality from our facility in Ahilyanagar,
                      Maharashtra to any global destination.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Sweet corn harvest"
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Export Section */}
      <section id="export" className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Heading */}
          <div className="text-center mb-16">
            <span className="inline-block bg-amber-100 text-amber-700 text-sm font-semibold px-4 py-1 rounded-full mb-4 uppercase tracking-wide">
              Global Export
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frozen Vegetables Exporter from India — Bulk Supply Worldwide
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We export IQF frozen sweet corn, okra, bitter gourd,
              green peas and mixed vegetables to importers, distributors and food-service
              chains across the Middle East, Europe, North America and Southeast Asia.
            </p>
          </div>

          {/* Certifications */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-6">
            {[
              { Icon: BadgeCheck, color: 'text-red-600', bg: 'bg-red-100', label: 'HACCP Certified', desc: 'Hazard Analysis & Critical Control Points' },
              { Icon: FileCheck2, color: 'text-indigo-600', bg: 'bg-indigo-100', label: 'ISO 22000 Certified', desc: 'Food Safety Management System' },
              { Icon: ShieldCheck, color: 'text-green-600', bg: 'bg-green-100', label: 'FSSAI Certified', desc: 'Indian Food Safety Compliant' },
              { Icon: Award, color: 'text-amber-600', bg: 'bg-amber-100', label: 'APEDA Registered', desc: 'Agri Export Approved' },
              { Icon: Leaf, color: 'text-emerald-600', bg: 'bg-emerald-100', label: 'Non-GMO Produce', desc: 'Indian-grown, farm-sourced' },
              { Icon: Truck, color: 'text-blue-600', bg: 'bg-blue-100', label: 'Cold Chain Logistics', desc: 'Farm to Port — Integrity Assured' },
            ].map(({ Icon, color, bg, label, desc }) => (
              <div key={label} className="bg-white rounded-xl p-6 text-center shadow-sm border border-amber-100">
                <div className={`w-12 h-12 ${bg} rounded-lg flex items-center justify-center mx-auto mb-3`}>
                  <Icon className={`h-6 w-6 ${color}`} />
                </div>
                <h3 className="font-bold text-gray-900 mb-1 text-sm">{label}</h3>
                <p className="text-xs text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mb-16">
            <Link href="/certifications" className="inline-flex items-center gap-1 text-amber-600 font-semibold hover:text-amber-700 text-sm">
              View all certifications →
            </Link>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 bg-white rounded-2xl p-8 shadow-sm border border-amber-100">
            {[
              { number: '50 MT', label: 'Daily Production' },
              { number: '2000+', label: 'Farmer Network' },
              { number: '2000 MT', label: 'Cold Storage' },
              { number: '10+', label: 'Countries Exported' },
            ].map(({ number, label }) => (
              <div key={label} className="text-center">
                <div className="text-4xl font-bold text-amber-600 mb-2">{number}</div>
                <div className="text-gray-600 text-sm">{label}</div>
              </div>
            ))}
          </div>

          {/* Export Markets */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-amber-100 mb-10">
            <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">We Export To</h3>
            <p className="text-gray-500 text-sm text-center mb-8">Supplying importers &amp; food manufacturers across 10+ countries</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {[
                { code: 'ae', name: 'UAE', region: 'Middle East' },
                { code: 'sa', name: 'Saudi Arabia', region: 'Middle East' },
                { code: 'qa', name: 'Qatar', region: 'Middle East' },
                { code: 'gb', name: 'United Kingdom', region: 'Europe' },
                { code: 'us', name: 'USA', region: 'North America' },
                { code: 'de', name: 'Germany', region: 'Europe' },
                { code: 'ca', name: 'Canada', region: 'North America' },
                { code: 'sg', name: 'Singapore', region: 'Asia' },
                { code: 'au', name: 'Australia', region: 'Asia Pacific' },
                { code: 'jp', name: 'Japan', region: 'Asia' },
              ].map(({ code, name, region }) => (
                <div
                  key={name}
                  className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-amber-300 hover:bg-amber-50 hover:shadow-sm transition-all duration-200"
                >
                  <img
                    src={`https://flagcdn.com/w80/${code}.png`}
                    alt={`${name} flag`}
                    width={52}
                    height={35}
                    className="rounded-md shadow-sm object-cover w-13 h-9"
                  />
                  <span className="text-gray-800 font-semibold text-sm text-center leading-tight">{name}</span>
                  <span className="text-gray-400 text-xs text-center">{region}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="bg-gray-900 rounded-2xl p-8 mb-10 text-white">
            <h3 className="text-xl font-bold mb-6 text-center">Why Global Buyers Choose BFF</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Consistent quality across seasons — farm-controlled harvest',
                'Customisable packaging and labelling for international markets',
                'Full-container, single-product shipments for consistent lots',
                'Cold chain logistics from farm gate to port of origin',
                'Full documentation: Phytosanitary, COA, HACCP &amp; more',
                'Strict quality checks from sourcing to shipment',
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <span className="text-amber-400 font-bold mt-0.5">✓</span>
                  <p className="text-gray-300 text-sm" dangerouslySetInnerHTML={{ __html: point }} />
                </div>
              ))}
            </div>
          </div>

          {/* Export CTA */}
          <div className="text-center flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:exports@bfffrozencorns.com?subject=Export%20Inquiry%20-%20IQF%20Frozen%20Vegetables"
              className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              <Mail className="h-5 w-5" />
              Send Export Inquiry
            </a>
            <a
              href="https://wa.me/917559258750?text=Hello%20BFF%20Frozen%20Corns%2C%20I%20am%20interested%20in%20bulk%20export%20of%20your%20frozen%20vegetables.%20Please%20share%20your%20product%20catalogue%20and%20pricing."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border-2 border-amber-500 text-amber-600 hover:bg-amber-50 font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              <Phone className="h-5 w-5" />
              WhatsApp for Bulk Orders
            </a>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frozen Vegetables for Export — Our Product Range
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              IQF frozen sweet corn, okra (cut, whole &amp; baby), bitter gourd,
              green peas and mixed vegetables, all export-ready from our certified processing facility in Maharashtra, India.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productCards.filter((_, index) => showMore || index < 3).map((product) => (
              <Card
                key={product.id}
                className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <ProductPhoto
                    src={product.image}
                    alt={product.name}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <Button asChild variant="outline" className="w-full">
                    <Link href={`/products/${product.id}`}>Learn More</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Explore More Button */}
          <div className="text-center mt-10">
            <Button
              variant="default"
              onClick={() => setShowMore(!showMore)}
              className="bg-amber-500 hover:bg-amber-600 text-white"
            >
              {showMore ? 'Show Less' : 'Explore All Products'}
            </Button>
            <div className="mt-4 flex flex-col sm:flex-row gap-3 justify-center text-sm">
              <Link href="/frozen-vegetables" className="text-amber-600 font-semibold hover:text-amber-700">
                View our full frozen vegetables range →
              </Link>
              <span className="hidden sm:inline text-gray-300">|</span>
              <Link href="/blog" className="text-amber-600 font-semibold hover:text-amber-700">
                Read our export guides for importers →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product Spotlight Section — keyword-rich content for Google */}
      <section id="product-categories" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              India&apos;s Premier Frozen Vegetable Exporter — Product Details
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Detailed export specifications for international importers, food manufacturers and distributors.
            </p>
          </div>

          <div className="space-y-16">

            {/* Sweet Corn */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start pb-16 border-b border-gray-100">
              <div className="lg:col-span-3">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Sweet Corn Exporter from India — IQF Frozen Corn Kernels &amp; Cobs
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Baliraja Farm Fresh is one of India&apos;s top exporters of IQF frozen sweet corn kernels and whole corn cobs.
                  Our sweet corn is harvested from 2000+ contracted farmers across Maharashtra and frozen within hours of harvest
                  using Individual Quick Freezing (IQF) technology — locking in natural sweetness, bright yellow colour and full
                  nutritional value. We supply frozen sweet corn in bulk to food manufacturers, supermarket chains and importers in
                  UAE, Saudi Arabia, UK, USA, Germany and across Asia-Pacific.
                </p>
                <ul className="space-y-2 text-sm text-gray-600 mb-4">
                  {[
                    'Non-GMO sweet corn from Maharashtra',
                    'IQF-frozen within hours of harvest at our Ahilyanagar facility',
                    '50 MT daily processing capacity — consistent bulk supply guaranteed',
                    'Available in 1 kg, 5 kg consumer packs and bulk export bags',
                    'Custom labelling and private label for international markets',
                  ].map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="text-amber-500 font-bold mt-0.5 flex-shrink-0">✓</span>{p}
                    </li>
                  ))}
                </ul>
                <Link href="/products/1" className="inline-flex items-center gap-1 text-amber-600 font-semibold hover:text-amber-700 text-sm">
                  View Frozen Sweet Corn Details →
                </Link>
              </div>
              <div className="lg:col-span-2 bg-amber-50 rounded-xl p-6 border border-amber-100">
                <h4 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wide">Export Specifications</h4>
                <div className="space-y-3 text-sm">
                  {[
                    ['Product', 'IQF Frozen Sweet Corn Kernels / Cobs'],
                    ['Origin', 'Maharashtra, India'],
                    ['Processing', 'Individual Quick Freezing (IQF)'],
                    ['Shelf Life', '18 months at -18°C'],
                    ['Certifications', 'FSSAI, APEDA, HACCP, ISO 22000'],
                    ['Min Order', '1 × 40 ft reefer container (single product)'],
                    ['Packing', '1 kg, 5 kg, bulk export bags'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-2">
                      <span className="text-gray-500 font-medium w-28 flex-shrink-0">{k}:</span>
                      <span className="text-gray-800">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Baby Corn */}
            {isProductVisible(4) && (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start pb-16 border-b border-gray-100">
              <div className="lg:col-span-3">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Baby Corn Exporter from India — Frozen Baby Corn Bulk Supplier
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Our frozen baby corn is hand-picked at the ideal stage of maturity and IQF-frozen at our
                  Ahilyanagar facility within hours of harvest. One of the highest-demand export products for Asian
                  cuisine, our baby corn is sourced directly from farmer networks across Maharashtra and processed
                  under strict FSSAI and APEDA guidelines. We supply frozen baby corn to importers in UAE, UK, USA,
                  Singapore, Japan and Australia — perfect for food service, retail and food manufacturing.
                </p>
                <ul className="space-y-2 text-sm text-gray-600 mb-4">
                  {[
                    'Hand-picked baby corn from Maharashtra farms',
                    'Tender, crisp texture — ideal for stir-fries, salads, Asian cuisine',
                    'IQF-frozen at peak freshness — no browning or sogginess',
                    'Available in 500 g, 1 kg consumer packs and bulk export bags',
                    'Phytosanitary certificate and full export documentation provided',
                  ].map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="text-amber-500 font-bold mt-0.5 flex-shrink-0">✓</span>{p}
                    </li>
                  ))}
                </ul>
                <Link href="/products/4" className="inline-flex items-center gap-1 text-amber-600 font-semibold hover:text-amber-700 text-sm">
                  View Baby Corn Details →
                </Link>
              </div>
              <div className="lg:col-span-2 bg-amber-50 rounded-xl p-6 border border-amber-100">
                <h4 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wide">Export Specifications</h4>
                <div className="space-y-3 text-sm">
                  {[
                    ['Product', 'IQF Frozen Baby Corn'],
                    ['Origin', 'Maharashtra, India'],
                    ['Processing', 'Individual Quick Freezing (IQF)'],
                    ['Shelf Life', '18 months at -18°C'],
                    ['Certifications', 'FSSAI, APEDA, HACCP, ISO 22000'],
                    ['Min Order', '1 × 40 ft reefer container (single product)'],
                    ['Packing', '500 g, 1 kg, bulk export bags'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-2">
                      <span className="text-gray-500 font-medium w-28 flex-shrink-0">{k}:</span>
                      <span className="text-gray-800">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            )}

            {/* Okra */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start pb-16 border-b border-gray-100">
              <div className="lg:col-span-3">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Frozen Okra Exporter from India — IQF Okra Cut &amp; Whole (Bhindi)
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  We export IQF frozen okra in two formats: uniform cut pieces and whole stem-trimmed pods. Tender okra
                  is sourced from farms across Maharashtra, washed, graded and IQF-frozen within hours of harvest, so
                  every piece stays separate, bright green and free-flowing. Frozen okra is one of the most requested
                  Indian vegetables in the Middle East, UK, USA and Canada, and our bulk supply serves importers,
                  ethnic retail chains, ready-meal makers and restaurants.
                </p>
                <ul className="space-y-2 text-sm text-gray-600 mb-4">
                  {[
                    'Frozen okra cut: uniform pieces, ready for curries and stews',
                    'Frozen okra whole: tender pods, stem trimmed, for bhindi masala and bamia',
                    'IQF-frozen: free-flowing, no clumping, no added preservatives',
                    'Retail packs and bulk export cartons, private label available',
                    'Phytosanitary certificate and full export documentation provided',
                  ].map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="text-amber-500 font-bold mt-0.5 flex-shrink-0">✓</span>{p}
                    </li>
                  ))}
                </ul>
                <div className="flex gap-4">
                  <Link href="/products/9" className="inline-flex items-center gap-1 text-amber-600 font-semibold hover:text-amber-700 text-sm">
                    View Okra Cut →
                  </Link>
                  <Link href="/products/10" className="inline-flex items-center gap-1 text-amber-600 font-semibold hover:text-amber-700 text-sm">
                    View Okra Whole →
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-2 bg-amber-50 rounded-xl p-6 border border-amber-100">
                <h4 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wide">Export Specifications</h4>
                <div className="space-y-3 text-sm">
                  {[
                    ['Products', 'IQF Frozen Okra Cut / Okra Whole'],
                    ['Origin', 'Maharashtra, India'],
                    ['Processing', 'Individual Quick Freezing (IQF)'],
                    ['Shelf Life', '18 months at -18°C'],
                    ['Certifications', 'FSSAI, APEDA, HACCP, ISO 22000'],
                    ['Min Order', '1 × 40 ft reefer container (single product)'],
                    ['Packing', 'Retail packs, bulk export cartons'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-2">
                      <span className="text-gray-500 font-medium w-28 flex-shrink-0">{k}:</span>
                      <span className="text-gray-800">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bitter Gourd */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start pb-16 border-b border-gray-100">
              <div className="lg:col-span-3">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Frozen Bitter Gourd Exporter from India — IQF Karela Slices
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Our frozen bitter gourd (karela) is sliced from fresh green gourds grown in Maharashtra and IQF-frozen
                  within hours. We check slice thickness with digital calipers on every batch, so the slices are uniform
                  and cook evenly. Frozen karela is in steady demand with South Asian communities in the UAE, UK, USA,
                  Canada and Australia, and we supply it in bulk to importers, ethnic grocers and food service.
                </p>
                <ul className="space-y-2 text-sm text-gray-600 mb-4">
                  {[
                    'Uniform slices, approx. 4–5 mm, caliper-checked on every batch',
                    'Deep green colour retained by IQF freezing',
                    'Cook straight from frozen: fry, stir-fry or curry',
                    'Retail packs and bulk export cartons, private label available',
                    'Full export documentation: COA, Phytosanitary, HACCP',
                  ].map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="text-amber-500 font-bold mt-0.5 flex-shrink-0">✓</span>{p}
                    </li>
                  ))}
                </ul>
                <Link href="/products/11" className="inline-flex items-center gap-1 text-amber-600 font-semibold hover:text-amber-700 text-sm">
                  View Bitter Gourd Details →
                </Link>
              </div>
              <div className="lg:col-span-2 bg-amber-50 rounded-xl p-6 border border-amber-100">
                <h4 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wide">Export Specifications</h4>
                <div className="space-y-3 text-sm">
                  {[
                    ['Product', 'IQF Frozen Bitter Gourd Slices'],
                    ['Origin', 'Maharashtra, India'],
                    ['Processing', 'Individual Quick Freezing (IQF)'],
                    ['Slice', 'Approx. 4–5 mm, caliper-checked'],
                    ['Shelf Life', '18 months at -18°C'],
                    ['Certifications', 'FSSAI, APEDA, HACCP, ISO 22000'],
                    ['Min Order', '1 × 40 ft reefer container (single product)'],
                    ['Packing', 'Retail packs, bulk export cartons'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-2">
                      <span className="text-gray-500 font-medium w-28 flex-shrink-0">{k}:</span>
                      <span className="text-gray-800">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* French Fries */}
            {isProductVisible(12) && (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start pb-16 border-b border-gray-100">
              <div className="lg:col-span-3">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Frozen French Fries Exporter from India — Potato Finger Chips
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Our frozen French fries (finger chips) are straight-cut from selected potatoes and IQF-frozen so each
                  strip stays separate. They fry straight from frozen to a golden, crisp finish, which makes them a
                  dependable choice for quick-service restaurants, hotels, caterers, cloud kitchens and supermarket
                  freezer aisles. We supply bulk cartons for HoReCa and distributors, and retail packs for private label.
                </p>
                <ul className="space-y-2 text-sm text-gray-600 mb-4">
                  {[
                    'Straight-cut fries with consistent length and thickness',
                    'IQF-frozen: fry, air-fry or oven-bake straight from frozen',
                    'Built for QSR, HoReCa, cloud kitchens and retail',
                    'Bulk export cartons and private-label retail packs',
                    'Cold chain logistics from our facility to port',
                  ].map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="text-amber-500 font-bold mt-0.5 flex-shrink-0">✓</span>{p}
                    </li>
                  ))}
                </ul>
                <Link href="/products/12" className="inline-flex items-center gap-1 text-amber-600 font-semibold hover:text-amber-700 text-sm">
                  View French Fries Details →
                </Link>
              </div>
              <div className="lg:col-span-2 bg-amber-50 rounded-xl p-6 border border-amber-100">
                <h4 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wide">Export Specifications</h4>
                <div className="space-y-3 text-sm">
                  {[
                    ['Product', 'Frozen French Fries (Finger Chips)'],
                    ['Origin', 'India'],
                    ['Processing', 'Straight-cut, IQF-frozen'],
                    ['Shelf Life', '18 months at -18°C'],
                    ['Certifications', 'FSSAI, APEDA, HACCP, ISO 22000'],
                    ['Min Order', '1 × 40 ft reefer container (single product)'],
                    ['Packing', 'Retail packs, bulk export cartons'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-2">
                      <span className="text-gray-500 font-medium w-28 flex-shrink-0">{k}:</span>
                      <span className="text-gray-800">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            )}

            {/* Cauliflower */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start pb-16 border-b border-gray-100">
              <div className="lg:col-span-3">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Frozen Cauliflower Exporter from India — IQF Cauliflower Florets
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  We export IQF frozen cauliflower florets cut from white cauliflower heads grown in Maharashtra during
                  the November–February season. Florets are graded, blanched and individually quick frozen, so they stay
                  separate, white and firm. Frozen cauliflower is a steady seller for hotel and catering kitchens,
                  ready-meal makers and supermarkets, and we supply it in bulk to importers, distributors and wholesalers
                  in Saudi Arabia, Qatar and across the GCC.
                </p>
                <ul className="space-y-2 text-sm text-gray-600 mb-4">
                  {[
                    'Three floret grades: 2–4 cm, 3–5 cm and 4–6 cm',
                    'Blanched and IQF-frozen: free-flowing, no clumping',
                    'Cook straight from frozen for curries, soups, stir-fries and buffets',
                    '10 kg export cartons, any pack size, private label available',
                    'Full 40 ft reefer containers, about 2,300 cartons per container',
                  ].map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="text-amber-500 font-bold mt-0.5 flex-shrink-0">✓</span>{p}
                    </li>
                  ))}
                </ul>
                <Link href="/products/14" className="inline-flex items-center gap-1 text-amber-600 font-semibold hover:text-amber-700 text-sm">
                  View Frozen Cauliflower Details →
                </Link>
              </div>
              <div className="lg:col-span-2 bg-amber-50 rounded-xl p-6 border border-amber-100">
                <h4 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wide">Export Specifications</h4>
                <div className="space-y-3 text-sm">
                  {[
                    ['Product', 'IQF Frozen Cauliflower Florets'],
                    ['Origin', 'Maharashtra, India'],
                    ['Processing', 'Blanched, Individual Quick Freezing (IQF)'],
                    ['Grades', '2–4 cm · 3–5 cm · 4–6 cm'],
                    ['Certifications', 'FSSAI, APEDA, HACCP, ISO 22000'],
                    ['Min Order', '1 × 40 ft reefer container (single product)'],
                    ['Packing', '10 kg cartons, any pack size'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-2">
                      <span className="text-gray-500 font-medium w-28 flex-shrink-0">{k}:</span>
                      <span className="text-gray-800">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Mixed Veg & Green Peas */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
              <div className="lg:col-span-3">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Frozen Mixed Vegetables &amp; Green Peas Exporter from India
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Our IQF frozen mixed vegetables — a blend of green peas, sweet corn, carrot and French beans — and
                  standalone IQF green peas are processed from produce sourced across Maharashtra.
                  Both products are IQF-frozen at peak ripeness with no preservatives or additives. Ideal for ready-meal
                  manufacturers, food service companies, and retail chains in the Middle East, Europe and North America,
                  our frozen mixed vegetables and green peas are export-ready with full certification and cold chain logistics
                  from our facility in Ahilyanagar to any global destination.
                </p>
                <ul className="space-y-2 text-sm text-gray-600 mb-4">
                  {[
                    '4-way blend (peas, sweet corn, carrot, French beans in equal parts); 3-way blend also available',
                    'IQF green peas — uniform, tender, 18-month shelf life',
                    'Consistent grading and sizing for retail and food service',
                    'No washing or prep required — cook straight from frozen',
                    'Available in 1 kg consumer packs and bulk export bags',
                  ].map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="text-amber-500 font-bold mt-0.5 flex-shrink-0">✓</span>{p}
                    </li>
                  ))}
                </ul>
                <div className="flex gap-4">
                  <Link href="/products/3" className="inline-flex items-center gap-1 text-amber-600 font-semibold hover:text-amber-700 text-sm">
                    View Mixed Vegetables →
                  </Link>
                  <Link href="/products/5" className="inline-flex items-center gap-1 text-amber-600 font-semibold hover:text-amber-700 text-sm">
                    View Green Peas →
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-2 bg-amber-50 rounded-xl p-6 border border-amber-100">
                <h4 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wide">Export Specifications</h4>
                <div className="space-y-3 text-sm">
                  {[
                    ['Products', 'Mixed Veg Blend / Green Peas'],
                    ['Origin', 'Maharashtra, India'],
                    ['Processing', 'Individual Quick Freezing (IQF)'],
                    ['Shelf Life', '18 months at -18°C'],
                    ['Certifications', 'FSSAI, APEDA, HACCP, ISO 22000'],
                    ['Min Order', '1 × 40 ft reefer container (single product)'],
                    ['Packing', '1 kg, 5 kg, bulk export bags'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-2">
                      <span className="text-gray-500 font-medium w-28 flex-shrink-0">{k}:</span>
                      <span className="text-gray-800">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Onion Powder */}
            {isProductVisible(8) && (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start pt-16 border-t border-gray-100">
              <div className="lg:col-span-3">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Onion Exporter from India — Fresh Onions &amp; Dehydrated Onion Powder
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Baliraja Farm Fresh also exports premium dehydrated onion powder processed from farm-fresh onions
                  grown across Maharashtra. Our onion powder is hygienically cleaned, sliced, dehydrated at controlled
                  temperatures and finely ground to deliver a consistent flavour, aroma and fine texture.
                  Free from artificial additives, it is ideal for food manufacturers, spice blenders, restaurant chains
                  and FMCG brands worldwide. We also export fresh onions and dry mature maize in bulk.
                  All export shipments come with full documentation including COA, Phytosanitary Certificate and HACCP records.
                </p>
                <ul className="space-y-2 text-sm text-gray-600 mb-4">
                  {[
                    'Made from 100% farm-fresh Maharashtra onions — no additives',
                    'Fine, uniform texture with consistent pungency and aroma',
                    'Available in 25 kg bulk export bags for food manufacturers',
                    'Also available: fresh onions (5 kg mesh bags) and dry maize (bulk sacks)',
                    'APEDA registered — full export documentation provided',
                  ].map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="text-amber-500 font-bold mt-0.5 flex-shrink-0">✓</span>{p}
                    </li>
                  ))}
                </ul>
                <Link href="/products/8" className="inline-flex items-center gap-1 text-amber-600 font-semibold hover:text-amber-700 text-sm">
                  View Onion Powder Details →
                </Link>
              </div>
              <div className="lg:col-span-2 bg-amber-50 rounded-xl p-6 border border-amber-100">
                <h4 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wide">Export Specifications</h4>
                <div className="space-y-3 text-sm">
                  {[
                    ['Product', 'Dehydrated Onion Powder'],
                    ['Origin', 'Maharashtra, India'],
                    ['Processing', 'Dehydration & Fine Grinding'],
                    ['Shelf Life', '18 months (sealed)'],
                    ['Certifications', 'FSSAI, APEDA, HACCP, ISO 22000'],
                    ['Min Order', 'Full container load'],
                    ['Packing', '25 kg bulk export bags'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-2">
                      <span className="text-gray-500 font-medium w-28 flex-shrink-0">{k}:</span>
                      <span className="text-gray-800">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            )}

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Everything importers and distributors ask about our frozen vegetables export from India.
            </p>
          </div>
          <div className="space-y-4">
            {[
              {
                q: 'Are you a sweet corn exporter from India?',
                a: 'Yes. Baliraja Farm Fresh (BFF) is a leading sweet corn exporter from India. We export IQF frozen sweet corn kernels and whole corn cobs processed at our Ahilyanagar, Maharashtra facility. Our sweet corn is non-GMO and supplied to importers in UAE, UK, USA, Germany and across Asia.',
              },
              {
                q: 'Are you a green peas exporter from India?',
                a: 'Yes. Baliraja Farm Fresh is an IQF green peas supplier and exporter from India. Our peas are uniform and tender, individually quick frozen, and packed in 10 kg cartons, with private label available. Shelf life is 18 months at -18°C or below. We supply importers, food processors and distributors worldwide.',
              },
              {
                q: 'Are you a frozen okra exporter from India?',
                a: 'Yes. We export IQF frozen okra (bhindi) from India in two formats: frozen okra cut and frozen okra whole. Tender okra is washed, graded and IQF-frozen within hours of harvest, so it stays free-flowing and bright green. Available in retail packs and bulk export cartons for importers in the Middle East, UK, USA and Canada.',
              },
              {
                q: 'Do you export frozen bitter gourd (karela)?',
                a: 'Yes. Baliraja Farm Fresh exports IQF frozen bitter gourd slices from India. Slices are cut to a uniform thickness of approx. 4–5 mm, checked with digital calipers on every batch, and IQF-frozen to keep their green colour. Supplied in bulk to importers and ethnic grocers worldwide.',
              },
              {
                q: 'Which frozen vegetables do you export from India?',
                a: 'We are a frozen vegetables exporter from India supplying IQF sweet corn kernels, frozen corn cobs, frozen okra (cut, whole and baby), frozen bitter gourd, cauliflower, green peas and mixed vegetables from our certified facility in Ahilyanagar, Maharashtra, India.',
              },
              {
                q: 'Are you a HACCP and ISO 22000 certified frozen food exporter?',
                a: 'Yes. Baliraja Farm Fresh is HACCP certified and ISO 22000 certified, FSSAI licensed and APEDA registered. All our frozen vegetables are processed under strict quality control and international food safety standards, making them export-ready for the Middle East, Europe, USA and other markets.',
              },
              {
                q: 'What is the minimum order quantity for frozen vegetables export?',
                a: 'Our minimum order is one full 40 ft reefer container of a single product, for example a full container of IQF sweet corn or of green peas. We pack any pack size to your requirement, with custom labelling for your market.',
              },
              {
                q: 'Which countries do you export frozen sweet corn and vegetables to?',
                a: 'We export frozen vegetables to UAE, Saudi Arabia, Qatar, United Kingdom, USA, Germany, Canada, Singapore, Australia and Japan, among others. We supply importers, distributors, supermarket chains and food processors worldwide.',
              },
              {
                q: 'Do you supply frozen vegetables to Saudi Arabia and Qatar?',
                a: 'Yes. We are an Indian supplier of IQF frozen sweet corn, green peas, mixed vegetables, okra, bitter gourd and cauliflower for B2B importers, frozen food distributors and wholesalers in Saudi Arabia and Qatar. We ship full 40 ft reefer containers, one product per container, to Jeddah, Dammam and Hamad Port, with Arabic/English labelling available.',
              },
              {
                q: 'What is your production capacity for frozen vegetables?',
                a: 'Our processing facility has a daily capacity of 50 MT with 5 blast freezers (10 MT each), IQF processing at 2 MT per hour, and cold storage capacity of 2000 MT — ensuring consistent bulk supply throughout the year.',
              },
              {
                q: 'What export documentation do you provide?',
                a: 'We provide all standard export documentation including Phytosanitary Certificate, Certificate of Analysis (COA), HACCP records, packing list, invoice and bill of lading. Our team handles complete documentation support for hassle-free import clearance.',
              },
            ].map(({ q, a }, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-3 text-base">{q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
   <section id="contact" className="py-20 bg-gray-900">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <div className="text-center mb-16">

      {/* ✅ Image Added Here */}
      <div className="flex justify-center mb-6">
        <Image
          src="/logo2.png"
          alt="Baliraja Farm Fresh — contact our export team"
          width={208}
          height={208}
          className="w-52 h-52 object-cover"
        />
      </div>

      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
        Get In Touch
      </h2>

      <p className="text-xl text-gray-300 max-w-3xl mx-auto">
        Ready to partner with us? Contact our team for export pricing, product catalogue,
        MOQ details, and custom packaging for your market.
      </p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <Card className="bg-gray-800 border-gray-700">
        <CardContent className="p-6 text-center">
          <div className="w-12 h-12 bg-amber-500 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Phone className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Call Us</h3>
          <p className="text-gray-300">
            <a href="tel:+917559258750" className="hover:text-amber-400 transition-colors">+91 75592 58750</a>
          </p>
        </CardContent>
      </Card>

      <Card className="bg-gray-800 border-gray-700">
        <CardContent className="p-6 text-center">
          <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Mail className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Email Us</h3>
          <p className="text-gray-300">
            <a href="mailto:exports@bfffrozencorns.com" className="hover:text-amber-400 transition-colors">
              exports@bfffrozencorns.com
            </a>
          </p>
        </CardContent>
      </Card>

      <Card className="bg-gray-800 border-gray-700">
        <CardContent className="p-6 text-center">
          <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-4">
            <MapPin className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Visit Us</h3>
          <p className="text-gray-300 text-sm leading-relaxed">
            Sakharwadi, Talegaon Male,<br />
            Ahilyanagar, Maharashtra – 413708<br />
            India
          </p>
        </CardContent>
      </Card>
    </div>
  </div>
</section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Image
              src={brandIcon}
              alt="Baliraja Farm Fresh Logo"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="text-lg font-bold text-white">Baliraja Farm Fresh</span>
          </div>
          <div className="flex space-x-4 mb-4 md:mb-0">
            <a
              href="https://wa.me/917559258750?text=Hello%20BFF%20Frozen%20Corns%2C%20I%20have%20an%20export%20inquiry."
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={24} />
            </a>
            <a
              href="https://www.linkedin.com/company/baliraja-farm-fresh"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={24} />
            </a>
            <a href="https://www.instagram.com/balirajafarmfresh/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram">
              <FaInstagram size={24} />
            </a>
            <a href="https://www.facebook.com/profile.php?id=61597138179367" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook">
              <FaFacebook size={24} />
            </a>
          </div>
          <p className="text-gray-400">© 2026 BFF Frozen Corns — Baliraja Farm Fresh. All rights reserved.</p>
        </div>
      </div>
    </footer>
    </div>
  )
}