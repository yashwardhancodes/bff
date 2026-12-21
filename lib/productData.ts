const BASE_URL = 'https://bfffrozencorns.com'

/** Default link-preview image (WhatsApp, LinkedIn, Facebook, X) — 1200×630 */
export const OG_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Baliraja Farm Fresh — IQF frozen vegetables exporter from India',
}

export interface ProductSeoData {
  id: number
  name: string
  seoTitle: string
  seoDescription: string
  keywords: string[]
  details: string
  highlights: string[]
  shelfLife: string
  category: string
  /** Technical specification rows from the Baliraja specification catalogue */
  specs?: [string, string][]
  /** Microbiological limits from the specification catalogue */
  microLimits?: [string, string][]
  /** Product-specific FAQs shown on the product page */
  faqs?: { q: string; a: string }[]
}

/** Full catalogue, including products currently hidden from the website */
export const allProductSeoData: ProductSeoData[] = [
  {
    id: 1,
    name: 'Frozen Sweet Corn Kernels',
    seoTitle: 'IQF Frozen Sweet Corn Exporter to Saudi Arabia & Qatar',
    seoDescription:
      'IQF frozen sweet corn exporter and wholesale supplier from India. Non-GMO kernels, 18-month shelf life, full-container shipments to Saudi Arabia, Qatar and the GCC.',
    keywords: [
      'IQF frozen sweet corn exporter',
      'frozen sweet corn supplier',
      'frozen sweet corn wholesale',
      'frozen sweet corn supplier Saudi Arabia',
      'frozen sweet corn supplier Qatar',
      'sweet corn exporter from India',
      'frozen sweet corn exporter from India',
      'IQF sweet corn bulk supplier India',
      'IQF sweet corn kernels exporter India',
      'frozen corn kernels manufacturer India',
      'frozen sweet corn supplier Russia',
      'frozen sweet corn exporter to Russia',
    ],
    details:
      'Sourced from selected farms across Maharashtra, our Frozen Sweet Corn Kernels are harvested at peak ripeness and IQF-frozen to lock in farm-fresh flavour and nutrition.',
    highlights: [
      'Non-GMO sweet corn',
      'IQF frozen at peak ripeness',
      'Rich in fibre and vitamins',
      'Available in 1 kg, 5 kg and bulk export packs',
    ],
    shelfLife: '18 months',
    category: 'Frozen Sweet Corn',
    specs: [
      ['Product', 'IQF frozen sweet corn kernels'],
      ['Harvest season', 'June–August'],
      ['Brix (corrected at 20°C)', '12.0–13.0'],
      ['Colour', 'Characteristic yellow'],
      ['Flavour / aroma', 'Characteristic sweet corn'],
      ['Storage', '-18°C or below'],
      ['Packaging', '10 kg food-grade LDPE bag in 5-ply carton; any pack size on request'],
      ['Cartons per 40 ft reefer', '2,300 × 10 kg'],
    ],
    microLimits: [
      ['E. coli', '<10 cfu/g'],
      ['Total plate count', '<10,000 cfu/g'],
    ],
    faqs: [
      {
        q: 'What is the minimum order for frozen sweet corn?',
        a: 'One full 40 ft reefer container of sweet corn, about 23 MT (2,300 cartons × 10 kg). Each container is one product from one production lot.',
      },
      {
        q: 'Is your sweet corn non-GMO?',
        a: 'Yes. Our IQF sweet corn kernels are non-GMO, harvested at peak sweetness (Brix 12–13) and frozen within hours of harvest.',
      },
      {
        q: 'Which countries do you supply frozen sweet corn to?',
        a: 'We currently supply buyers in Saudi Arabia, Qatar, the UAE and the wider GCC, and we are now taking enquiries from importers in Russia, with shipping to St Petersburg, Novorossiysk or Vladivostok.',
      },
      {
        q: 'Can you pack sweet corn under our brand with Russian or Arabic labels?',
        a: 'Yes. We pack in 10 kg bulk cartons, 1 kg bags or retail packs under your brand, with labels printed in Russian, Arabic or English to your text.',
      },
    ],
  },
  {
    id: 2,
    name: 'Farm-Fresh Frozen Corn Cobs',
    seoTitle: 'Frozen Corn Cobs Exporter from India | IQF Corn Cob Bulk',
    seoDescription:
      'Frozen corn cob exporter from India — IQF-frozen, carefully graded. Bulk export to Saudi Arabia, Qatar & the GCC. FSSAI & APEDA certified.',
    keywords: [
      'frozen corn cobs exporter from India',
      'sweet corn exporter from India',
      'whole corn cob bulk supplier India',
      'IQF corn cob export India',
      'frozen corn cob supplier Maharashtra',
    ],
    details:
      'Our Farm-Fresh Frozen Corn Cobs are sourced from farms in Maharashtra and carefully selected for maximum flavour and tenderness, then IQF-frozen to preserve natural sweetness.',
    highlights: [
      'Sourced from selected farms',
      'Graded for size and tenderness',
      'Ideal for retail and food service',
      'Available in packs of 4, 8, 12 or bulk',
    ],
    shelfLife: '18 months',
    category: 'Frozen Sweet Corn',
  },
  {
    id: 3,
    name: 'IQF Mixed Vegetables',
    seoTitle: 'IQF Frozen Mixed Vegetables Exporter from India',
    seoDescription:
      'IQF frozen mixed vegetables exporter and supplier from India: 4-way and 3-way blends for importers and distributors in Saudi Arabia, Qatar and the GCC. Any pack size, private label.',
    keywords: [
      'IQF frozen mixed vegetables exporter',
      'frozen mixed vegetables supplier',
      'frozen mixed vegetables exporter from India',
      'IQF mixed vegetables supplier India',
      '4 way mixed vegetables frozen',
      'frozen vegetables exporter from India',
      'mixed vegetables manufacturer Maharashtra',
    ],
    details:
      'Two standard IQF blends: a 4-way mix of green peas, sweet corn, carrot and French beans in equal parts by weight, and a 3-way mix of green peas, sweet corn and carrot. Each vegetable follows its own approved cut and grade specification, so the blend cooks evenly. Custom blends can be made to your requirement.',
    highlights: [
      '4-way blend: peas, corn, carrot, French beans (25% each)',
      '3-way blend: peas, corn, carrot (one-third each)',
      'Custom blends to your requirement',
      'Any pack size; private label available',
    ],
    shelfLife: 'As per order specification',
    category: 'Frozen Mixed Vegetables',
    specs: [
      ['4-way blend', 'Green peas 25% · Sweet corn 25% · Carrot 25% · French beans 25% (by weight)'],
      ['3-way blend', 'Green peas 33.33% · Sweet corn 33.33% · Carrot 33.34% (by weight)'],
      ['Presentation', 'Mixed IQF pieces; each vegetable cut and graded to its own specification'],
      ['Colour / flavour', 'Natural colours and flavour of each vegetable, free from off-flavours'],
      ['Storage', '-18°C or below'],
      ['Packaging', 'Food-grade LDPE inner in 5-ply carton; any pack size on request'],
      ['Micro criteria', 'Confirmed per batch by laboratory analysis / COA'],
    ],
  },
  {
    id: 4,
    name: 'Frozen Baby Corns',
    seoTitle: 'Baby Corn Exporter from India | IQF Frozen Baby Corn Bulk',
    seoDescription:
      'Baby corn exporter from India — premium IQF frozen baby corn. Tender and uniformly graded. Bulk export to Saudi Arabia, Qatar, UAE & the GCC. Full 40 ft reefer containers.',
    keywords: [
      'baby corn exporter from India',
      'frozen baby corn exporter from India',
      'IQF baby corn bulk supplier India',
      'frozen baby corn supplier Maharashtra',
      'baby corn wholesale India',
    ],
    details:
      'Hand-picked at peak freshness from selected farms and IQF-frozen to maintain crisp texture. Ideal for stir-fries, salads, appetizers, and Asian cuisine.',
    highlights: [
      'Tender and rich in antioxidants',
      'IQF-frozen within hours of harvest',
      'Perfect for Asian cuisine and food service',
      'Available in 500 g, 1 kg and bulk bags',
    ],
    shelfLife: '18 months',
    category: 'Frozen Baby Corn',
  },
  {
    id: 5,
    name: 'IQF Green Peas',
    seoTitle: 'Frozen Green Peas Supplier for Saudi Arabia & Qatar',
    seoDescription:
      'IQF frozen green peas exporter and wholesale supplier from India for Saudi Arabia, Qatar and the GCC. Tender peas in 10 kg cartons, private label, 18-month shelf life. HACCP & ISO 22000.',
    keywords: [
      'IQF frozen green peas exporter',
      'frozen green peas supplier',
      'frozen peas wholesale',
      'frozen green peas exporter to Saudi Arabia',
      'frozen green peas exporter to Qatar',
      'IQF green peas',
      'IQF peas supplier',
      'IQF green peas supplier India',
      'frozen green peas exporter from India',
      'green peas exporter from India',
      'frozen peas bulk supplier India',
    ],
    details:
      'Our IQF green peas are uniform and tender, free from hard fibrous material, and individually quick frozen so every pea stays separate and free-flowing. Peas are harvested in the December–February season and packed in 10 kg food-grade LDPE bags inside 5-ply cartons, with private label and other pack formats available on request. Ideal for food manufacturers, ready-meal producers, food service and retail.',
    highlights: [
      'Uniform, tender peas, free from hard fibrous material',
      'IQF-frozen: free-flowing, no clumping',
      '18-month shelf life at -18°C or below',
      '10 kg master cartons; private label available',
    ],
    shelfLife: '18 months',
    category: 'Frozen Green Peas',
    specs: [
      ['Product', 'IQF frozen green peas'],
      ['Ingredient', 'Green peas (100%)'],
      ['Harvest season', 'December–February'],
      ['Colour', 'Uniform green, characteristic of tender green peas'],
      ['Flavour / aroma', 'Characteristic of green peas, free from off-flavours'],
      ['Appearance', 'Uniform, tender, free from hard fibrous material'],
      ['Freezing', 'IQF (Individual Quick Freezing)'],
      ['Storage', '-18°C or below'],
      ['Shelf life', '18 months from manufacture at -18°C or below'],
      ['Packaging', '10 kg food-grade LDPE bag in 5-ply carton; other formats on request'],
      ['Private label', 'Available'],
    ],
    microLimits: [
      ['E. coli', 'Absent in 1 g'],
      ['Total plate count', '<40,000 cfu/g'],
      ['Yeast & mould', '<100 count/g'],
      ['Coliforms', 'Absent in 1 g'],
    ],
    faqs: [
      {
        q: 'Are you an IQF green peas supplier from India?',
        a: 'Yes. Baliraja Farm Fresh supplies IQF green peas from Maharashtra, India, to importers, food manufacturers, food-service companies and retailers. Our peas are individually quick frozen, so they stay free-flowing in the pack.',
      },
      {
        q: 'How are your IQF green peas packed?',
        a: 'Our standard pack is a 10 kg food-grade LDPE bag inside a 5-ply carton. Other pack formats, including retail packs and private label, are available on request.',
      },
      {
        q: 'What is the shelf life of your frozen green peas?',
        a: '18 months from the date of manufacture when stored frozen at -18°C or below.',
      },
      {
        q: 'Do you offer private label green peas?',
        a: 'Yes. We can pack IQF green peas under your brand, with your pack design and labelling for your destination market.',
      },
      {
        q: 'What microbiological standards do your green peas meet?',
        a: 'Our specification is E. coli absent in 1 g, coliforms absent in 1 g, total plate count below 40,000 cfu/g and yeast & mould below 100 count/g. A certificate of analysis is provided with shipments.',
      },
      {
        q: 'When are green peas harvested?',
        a: 'Green peas are harvested from December to February. IQF freezing lets us supply frozen peas all year from cold storage.',
      },
      {
        q: 'Which certifications do you hold?',
        a: 'We are HACCP certified and ISO 22000:2018 certified, APEDA registered and hold an Importer Exporter Code. Certificate details are on our certifications page.',
      },
    ],
  },
  {
    id: 6,
    name: 'Fresh Onions',
    seoTitle: 'Onion Exporter from India | Fresh Onions Bulk Supplier',
    seoDescription:
      'Onion exporter from India — farm-fresh Maharashtra onions. Sustainably grown, firm & flavourful. Bulk supply in 2 kg, 5 kg mesh bags. APEDA registered exporter.',
    keywords: [
      'onion exporter from India',
      'fresh onion exporter from India',
      'onion bulk supplier Maharashtra',
      'Indian onion export',
      'farm fresh onion wholesale India',
    ],
    details:
      'Grown in Maharashtra using sustainable practices. Firm, flavourful onions harvested at the right maturity — ideal for daily cooking and export markets.',
    highlights: [
      'Freshly harvested from Maharashtra farms',
      'Sustainably grown in Maharashtra',
      'Firm texture and strong flavour',
      'Available in 2 kg and 5 kg mesh bags',
    ],
    shelfLife: '4–6 weeks',
    category: 'Fresh Vegetables',
  },
  {
    id: 7,
    name: 'Dry Mature Maize',
    seoTitle: 'Dry Maize Exporter India | Dry Corn Bulk Supplier',
    seoDescription:
      'Naturally dried mature maize from Maharashtra, India. Ideal for maize flour, popcorn and starch processing. Bulk export, APEDA registered. Full container loads.',
    keywords: [
      'dry maize exporter India',
      'dry corn bulk supplier India',
      'mature maize export Maharashtra',
      'maize grain wholesale India',
    ],
    details:
      'Harvested at full maturity and naturally sun-dried at source. Hard, golden kernels ideal for grinding into maize flour, popcorn or industrial starch production.',
    highlights: [
      'Fully matured and naturally dried',
      'Sourced from selected farms',
      'Ideal for flour, popcorn and starch',
      'Available in 5 kg, 10 kg and bulk sacks',
    ],
    shelfLife: '12 months',
    category: 'Dry Grains',
  },
  {
    id: 8,
    name: 'Onion Powder',
    seoTitle: 'Onion Powder Exporter from India | Dehydrated Onion Bulk',
    seoDescription:
      'Onion powder exporter from India — premium dehydrated onion powder, no additives, consistent flavour. Bulk export in 25 kg bags. Ideal for food manufacturers & spice blenders.',
    keywords: [
      'onion powder exporter from India',
      'onion exporter from India',
      'dehydrated onion powder bulk supplier India',
      'onion powder manufacturer Maharashtra',
      'dried onion powder export India',
    ],
    details:
      'Processed from premium farm-fresh onions — hygienically cleaned, sliced, dehydrated at controlled temperatures, and finely ground for consistent flavour and aroma.',
    highlights: [
      'Made from 100% farm-fresh onions',
      'No artificial additives or preservatives',
      'Fine texture with consistent flavour',
      'Available in 25 kg bulk export bags',
    ],
    shelfLife: '18 months',
    category: 'Dehydrated Products',
  },
  {
    id: 9,
    name: 'Frozen Okra Cut',
    seoTitle: 'Frozen Okra Exporter from India | IQF Okra Cut (Bhindi) Bulk',
    seoDescription:
      'Frozen okra exporter from India — IQF cut okra (bhindi), uniformly cut, bright green and free-flowing. HACCP & ISO 22000 certified, APEDA registered. Bulk export to Saudi Arabia, Qatar, UAE & the GCC.',
    keywords: [
      'frozen okra exporter from India',
      'IQF okra cut exporter India',
      'frozen bhindi exporter from India',
      'frozen cut okra bulk supplier India',
      'frozen vegetables exporter from India',
    ],
    details:
      'Tender okra (bhindi) sourced from farms across Maharashtra, washed, trimmed, cut into uniform pieces and IQF-frozen within hours of harvest. Each piece stays separate and free-flowing — ready to cook straight from frozen for curries, stews and ready meals.',
    highlights: [
      'Tender, young okra — uniform cut pieces',
      'IQF-frozen, free-flowing, no clumping',
      'Bright green colour, no added preservatives',
      '2,300 cartons (10 kg) per 40 ft reefer; any pack size',
    ],
    shelfLife: '18 months',
    category: 'Frozen Okra',
    specs: [
      ['Product', 'IQF frozen okra cut (blanched)'],
      ['Harvest season', 'December–September'],
      ['Colour', 'Characteristic green of blanched okra'],
      ['Cut size', 'Uniform pieces; size grade to your specification'],
      ['Storage', '-18°C or below'],
      ['Packaging', '10 kg LDPE bag in 5-ply carton; any pack size on request'],
      ['Cartons per 40 ft reefer', '2,300 × 10 kg'],
    ],
    microLimits: [
      ['E. coli', '<10 cfu/g'],
      ['Total plate count', '<10,000 cfu/g'],
    ],
  },
  {
    id: 10,
    name: 'Frozen Okra Whole',
    seoTitle: 'Frozen Whole Okra Exporter from India | IQF Bhindi Whole',
    seoDescription:
      'Frozen whole okra exporter from India — IQF whole bhindi, tender pods, stem trimmed. HACCP & ISO 22000 certified, APEDA registered. Bulk supply for importers, retailers & food service in the GCC.',
    keywords: [
      'frozen whole okra exporter from India',
      'frozen okra exporter from India',
      'IQF whole okra bulk supplier India',
      'frozen whole bhindi export India',
      'frozen vegetables exporter from India',
    ],
    details:
      'Young, tender okra pods selected for size and colour, stem-trimmed and IQF-frozen whole to keep their shape and texture. Ideal for bhindi masala, stuffed okra, bamia and Middle Eastern and South Asian dishes.',
    highlights: [
      'Hand-selected tender pods, stem trimmed',
      'IQF-frozen whole — shape and texture retained',
      'Popular with Middle East and South Asian buyers',
      '2,300 cartons (10 kg) per 40 ft reefer; any pack size',
    ],
    shelfLife: '18 months',
    category: 'Frozen Okra',
    specs: [
      ['Product', 'IQF frozen whole okra (blanched)'],
      ['Harvest season', 'December–September'],
      ['Colour', 'Characteristic green of blanched okra'],
      ['Pod length', 'Graded by length; small and large pod grades available'],
      ['Storage', '-18°C or below'],
      ['Packaging', '10 kg LDPE bag in 5-ply carton; any pack size on request'],
      ['Cartons per 40 ft reefer', '2,300 × 10 kg'],
    ],
    microLimits: [
      ['E. coli', '<10 cfu/g'],
      ['Total plate count', '<10,000 cfu/g'],
    ],
  },
  {
    id: 11,
    name: 'Frozen Bitter Gourd Slices',
    seoTitle: 'Frozen Bitter Gourd Exporter from India | IQF Karela Slices',
    seoDescription:
      'Frozen bitter gourd exporter from India — IQF karela slices, uniformly cut and caliper-checked. HACCP & ISO 22000 certified, APEDA registered. Bulk export to Saudi Arabia, Qatar, UAE & the GCC.',
    keywords: [
      'frozen bitter gourd exporter from India',
      'frozen karela exporter from India',
      'IQF bitter gourd slices bulk supplier India',
      'frozen bitter melon exporter India',
      'frozen vegetables exporter from India',
    ],
    details:
      'Fresh green bitter gourd (karela) from Maharashtra farms, washed, sliced to a uniform thickness and IQF-frozen within hours. Slice thickness is checked with digital calipers on every batch, so the slices cook evenly in curries, stir-fries and fried dishes.',
    highlights: [
      'Uniform slices, approx. 4–5 mm, caliper-checked',
      'IQF-frozen, deep green colour retained',
      'Steady demand across the Gulf',
      '18-month shelf life; any pack size on request',
    ],
    shelfLife: '18 months',
    category: 'Frozen Bitter Gourd',
    specs: [
      ['Product', 'IQF frozen bitter gourd (karela) slices'],
      ['Harvest season', 'August–September'],
      ['Cut', 'Ring-shaped slices, approx. 4–5 mm, caliper-checked'],
      ['Colour', 'Characteristic green'],
      ['Storage', '-18°C or below'],
      ['Shelf life', '18 months from manufacture at -18°C or below'],
      ['Packaging', '10 kg LDPE bag in 5-ply carton; any pack size on request'],
    ],
  },
  {
    id: 12,
    name: 'Frozen French Fries (Finger Chips)',
    seoTitle: 'Frozen French Fries Exporter from India | Finger Chips Bulk',
    seoDescription:
      'Frozen French fries exporter from India — straight-cut potato finger chips, IQF-frozen and ready to fry. HACCP & ISO 22000 certified, APEDA registered. Bulk supply for QSR, HoReCa & distributors.',
    keywords: [
      'frozen french fries exporter from India',
      'frozen finger chips exporter India',
      'frozen potato fries bulk supplier India',
      'IQF french fries manufacturer India',
      'frozen vegetables exporter from India',
    ],
    details:
      'Straight-cut potato fries (finger chips) made from selected potatoes, IQF-frozen to keep each strip separate. Fry straight from frozen for a golden, crisp outside and soft inside — built for quick-service restaurants, hotels, caterers and retail.',
    highlights: [
      'Straight-cut, consistent length and thickness',
      'IQF-frozen — fry straight from the freezer',
      'Ideal for QSR, HoReCa and retail',
      'Available in retail packs and bulk export cartons',
    ],
    shelfLife: '18 months',
    category: 'Frozen French Fries',
  },
  {
    id: 13,
    name: 'Frozen Broccoli Florets',
    seoTitle: 'Frozen Broccoli Exporter from India | IQF Broccoli Florets',
    seoDescription:
      'Frozen broccoli exporter from India — IQF broccoli florets, bright green and uniformly cut. HACCP & ISO 22000 certified, APEDA registered. Bulk supply for importers, food processors & food service.',
    keywords: [
      'frozen broccoli exporter from India',
      'IQF broccoli florets bulk supplier India',
      'frozen broccoli manufacturer India',
      'frozen vegetables exporter from India',
    ],
    details:
      'Fresh broccoli heads cut into florets, blanched and IQF-frozen to keep their bright green colour, firm bite and nutrients. Ready for stir-fries, pasta, soups, salads and ready-meal production.',
    highlights: [
      'Uniformly cut florets, bright green colour',
      'IQF-frozen — free-flowing, no clumping',
      'Rich in vitamin C and dietary fibre',
      'Available in retail packs and bulk export cartons',
    ],
    shelfLife: '18 months',
    category: 'Frozen Broccoli',
  },
  // ── Products 14–21: from the Baliraja IQF specification catalogue (v1.0, Nov 2026) ──
  {
    id: 14,
    name: 'Frozen Cauliflower Florets',
    seoTitle: 'IQF Frozen Cauliflower Florets Exporter from India',
    seoDescription:
      'IQF frozen cauliflower florets exporter and wholesale supplier from India. Blanched florets in 2–4, 3–5 and 4–6 cm grades, 10 kg cartons, full-container shipments to Saudi Arabia, Qatar & the GCC.',
    keywords: [
      'frozen cauliflower exporter from India',
      'IQF frozen cauliflower florets exporter',
      'frozen cauliflower supplier',
      'frozen cauliflower wholesale',
      'IQF cauliflower florets supplier India',
      'frozen cauliflower bulk supplier',
      'frozen cauliflower supplier Saudi Arabia',
      'frozen cauliflower supplier Qatar',
      'frozen gobi exporter India',
      'frozen vegetables exporter from India',
    ],
    details:
      'White cauliflower cut into florets, blanched and IQF-frozen so each floret stays separate. Available in three floret grades for retail, food service and ready-meal production. Harvested November–February and packed in 10 kg food-grade LDPE bags inside 5-ply cartons, or any pack size to order.',
    highlights: [
      'Three floret grades: 2–4 cm, 3–5 cm, 4–6 cm',
      'Blanched and IQF-frozen, free-flowing',
      '2,300 cartons (10 kg) per 40 ft reefer',
      'Any pack size; private label available',
    ],
    shelfLife: 'As per order specification',
    category: 'Frozen Cauliflower',
    specs: [
      ['Product', 'IQF frozen cauliflower florets (blanched)'],
      ['Harvest season', 'November–February'],
      ['Grades', 'Grade A: 2–4 cm · Grade B: 3–5 cm · Grade C: 4–6 cm'],
      ['Flavour / aroma', 'Characteristic'],
      ['Storage', '-18°C or below'],
      ['Packaging', '10 kg LDPE bag in 5-ply carton; any pack size on request'],
      ['Cartons per 40 ft reefer', '2,300 × 10 kg'],
    ],
    microLimits: [
      ['E. coli', '<10 cfu/g'],
      ['Total plate count', '<10,000 cfu/g'],
      ['Yeast & mould', '<100 cfu/g'],
      ['Coliforms', '<500 cfu/g'],
    ],
    faqs: [
      {
        q: 'Are you a frozen cauliflower exporter from India?',
        a: 'Yes. Baliraja Farm Fresh exports IQF frozen cauliflower florets from Maharashtra, India, to importers, frozen food distributors, wholesalers and food-service companies, including buyers in Saudi Arabia, Qatar and the wider GCC.',
      },
      {
        q: 'Which floret sizes do you supply?',
        a: 'We supply three grades: Grade A 2–4 cm, Grade B 3–5 cm and Grade C 4–6 cm. Smaller florets suit retail packs and ready meals; larger florets suit food service and catering.',
      },
      {
        q: 'How is frozen cauliflower packed and shipped?',
        a: 'Standard packing is 10 kg food-grade LDPE bags in 5-ply cartons, about 2,300 cartons per 40 ft reefer container. Other pack sizes and private label are available. We ship full 40 ft reefer containers of a single product at -18°C or below.',
      },
      {
        q: 'When is cauliflower harvested in India?',
        a: 'The main harvest runs from November to February. Florets are blanched and IQF-frozen during the season and held in cold storage, so we can supply through the rest of the year.',
      },
    ],
  },
  {
    id: 15,
    name: 'Frozen Cut Green Beans',
    seoTitle: 'Frozen Green Beans Exporter from India | IQF Cut Beans 2–3.5 cm',
    seoDescription:
      'Frozen green beans exporter from India — IQF cut beans, 2–3.5 cm, fresh green colour. 10 kg cartons, 2,300 cartons per 40 ft reefer. HACCP & ISO 22000 certified.',
    keywords: [
      'frozen green beans exporter from India',
      'IQF cut beans supplier India',
      'frozen beans bulk supplier India',
      'frozen vegetables exporter from India',
    ],
    details:
      'Fresh green beans cut to 2–3.5 cm and IQF-frozen to keep their bright colour and bite. Harvested April–October, giving a long supply season. Packed in 10 kg LDPE bags inside 5-ply cartons, or any pack size to order.',
    highlights: [
      'Cut size 2–3.5 cm',
      'Fresh green colour, IQF-frozen',
      'Long harvest season: April–October',
      '2,300 cartons (10 kg) per 40 ft reefer',
    ],
    shelfLife: 'As per order specification',
    category: 'Frozen Beans',
    specs: [
      ['Product', 'IQF frozen cut green beans'],
      ['Harvest season', 'April–October'],
      ['Cut size', '2–3.5 cm'],
      ['Colour', 'Fresh green'],
      ['Storage', '-18°C or below'],
      ['Packaging', '10 kg LDPE bag in 5-ply carton; any pack size on request'],
      ['Cartons per 40 ft reefer', '2,300 × 10 kg'],
    ],
    microLimits: [
      ['E. coli', '<10 cfu/g'],
      ['Total plate count', '<10,000 cfu/g'],
      ['Yeast & mould', '<100 cfu/g'],
      ['Coliforms', '<500 cfu/g'],
    ],
  },
  {
    id: 16,
    name: 'Frozen French Beans',
    seoTitle: 'Frozen French Beans Exporter from India | IQF French Beans 20–35 mm',
    seoDescription:
      'Frozen French beans exporter from India — blanched IQF French beans, cut 20–35 mm. 10 kg cartons plus 500 g and 1 kg retail pouches. 18-month shelf life. HACCP & ISO 22000 certified.',
    keywords: [
      'frozen french beans exporter from India',
      'IQF french beans supplier India',
      'frozen french beans bulk supplier',
      'frozen vegetables exporter from India',
    ],
    details:
      'Tender French beans, blanched and cut to 20–35 mm, then IQF-frozen. Supplied in 10 kg bulk cartons or ready for retail in 500 g pouches (20 per carton) and 1 kg pouches (10 per carton). Harvested November–January.',
    highlights: [
      'Blanched, cut 20–35 mm',
      'Retail-ready 500 g and 1 kg pouches',
      '18-month shelf life at -18°C',
      'Any pack size; private label available',
    ],
    shelfLife: '18 months',
    category: 'Frozen Beans',
    specs: [
      ['Product', 'IQF frozen French beans (blanched)'],
      ['Harvest season', 'November–January'],
      ['Cut size', '20–35 mm'],
      ['Storage', '-18°C or below'],
      ['Shelf life', '18 months from manufacture at -18°C or below'],
      ['Packaging', '10 kg LDPE bag in 5-ply carton · 500 g pouch × 20 · 1 kg pouch × 10 · any size on request'],
    ],
    microLimits: [
      ['E. coli', 'Absent in 1 g'],
      ['Total plate count', '<40,000 cfu/g'],
      ['Yeast & mould', '<100 count/g'],
      ['Coliforms', 'Absent in 1 g'],
    ],
  },
  {
    id: 17,
    name: 'Frozen Carrot Dices',
    seoTitle: 'Frozen Carrot Exporter from India | IQF Carrot Dices Bulk',
    seoDescription:
      'Frozen carrot exporter from India — blanched IQF carrot dices with full, distinct carrot colour. 10 kg cartons, any pack size. 18-month shelf life. HACCP & ISO 22000 certified.',
    keywords: [
      'frozen carrot exporter from India',
      'IQF carrot dices supplier India',
      'frozen diced carrots bulk supplier',
      'frozen vegetables exporter from India',
    ],
    details:
      'Carrots blanched, diced and IQF-frozen to keep their full, distinct orange colour. Used on their own or in mixed vegetable blends, soups and ready meals. Harvested February–March; dice size agreed to your specification.',
    highlights: [
      'Full, distinct carrot colour',
      'Blanched and IQF-frozen dices',
      'Dice size to your specification',
      '18-month shelf life at -18°C',
    ],
    shelfLife: '18 months',
    category: 'Frozen Carrot',
    specs: [
      ['Product', 'IQF frozen carrot dices (blanched)'],
      ['Harvest season', 'February–March'],
      ['Colour', 'Characteristic, full, distinct carrot colour'],
      ['Dice size', 'To customer specification'],
      ['Storage', '-18°C or below'],
      ['Shelf life', '18 months from manufacture at -18°C or below'],
      ['Packaging', '10 kg LDPE bag in 5-ply carton; any pack size on request'],
    ],
  },
  {
    id: 18,
    name: 'Frozen Tindora (Ivy Gourd)',
    seoTitle: 'Frozen Tindora Exporter from India | IQF Ivy Gourd (Tendli)',
    seoDescription:
      'Frozen tindora (ivy gourd, tendli) exporter from India — blanched, IQF-frozen. 10 kg cartons, any pack size. 18-month shelf life. Bulk supply for grocers across the GCC.',
    keywords: [
      'frozen tindora exporter from India',
      'frozen ivy gourd supplier India',
      'frozen tendli exporter',
      'frozen Indian vegetables exporter',
    ],
    details:
      'Tindora (ivy gourd, also called tendli or kundru) is a staple of South Asian cooking. We blanch and IQF-freeze it at peak freshness for importers and ethnic grocery chains serving Indian communities across the Gulf. Harvested July–September.',
    highlights: [
      'Blanched and IQF-frozen',
      'Popular with South Asian diaspora markets',
      '18-month shelf life at -18°C',
      'Any pack size; private label available',
    ],
    shelfLife: '18 months',
    category: 'Frozen Tindora',
    specs: [
      ['Product', 'IQF frozen tindora / ivy gourd (blanched)'],
      ['Harvest season', 'July–September'],
      ['Colour', 'Characteristic tindora green'],
      ['Storage', '-18°C or below'],
      ['Shelf life', '18 months from manufacture at -18°C or below'],
      ['Packaging', '10 kg LDPE bag in 5-ply carton; any pack size on request'],
    ],
  },
  {
    id: 19,
    name: 'Frozen Baby Okra',
    seoTitle: 'Frozen Baby Okra Exporter from India | IQF Baby Bhindi',
    seoDescription:
      'Frozen baby okra exporter from India — small, tender, blanched IQF okra for bamia and bhindi dishes. 10 kg cartons, any pack size. 18-month shelf life.',
    keywords: [
      'frozen baby okra exporter from India',
      'IQF baby okra supplier',
      'frozen baby bamia supplier',
      'frozen okra exporter from India',
    ],
    details:
      'Small, tender baby okra pods, blanched and IQF-frozen whole. Baby okra is prized in Middle Eastern bamia and premium bhindi dishes. Harvested June–August and packed in 10 kg cartons or any pack size to order.',
    highlights: [
      'Small, tender whole pods',
      'Blanched and IQF-frozen',
      'Premium choice for bamia',
      '18-month shelf life at -18°C',
    ],
    shelfLife: '18 months',
    category: 'Frozen Okra',
    specs: [
      ['Product', 'IQF frozen baby okra (blanched)'],
      ['Harvest season', 'June–August'],
      ['Colour', 'Characteristic green'],
      ['Storage', '-18°C or below'],
      ['Shelf life', '18 months from manufacture at -18°C or below'],
      ['Packaging', '10 kg LDPE bag in 5-ply carton; any pack size on request'],
    ],
  },
  {
    id: 20,
    name: 'Frozen Drumsticks (Moringa)',
    seoTitle: 'Frozen Drumsticks Exporter from India | IQF Moringa Pods 65 mm',
    seoDescription:
      'Frozen drumsticks (moringa) exporter from India — IQF drumstick pieces, 65 mm long, 12 mm diameter. 10 kg cartons or 25 kg bulk. 18-month shelf life.',
    keywords: [
      'frozen drumsticks exporter from India',
      'frozen moringa pods supplier',
      'IQF drumstick exporter India',
      'frozen Indian vegetables exporter',
    ],
    details:
      'Moringa drumsticks cut into uniform 65 mm pieces, free from hard fibrous material, and IQF-frozen. An essential ingredient in sambar and South Indian curries, in steady demand across the Gulf. Harvested March–April.',
    highlights: [
      'Uniform pieces: 65 mm (±5) × 12 mm (±2)',
      'Free from hard fibrous material',
      '10 kg cartons or 25 kg bulk bags',
      '18-month shelf life at -18°C',
    ],
    shelfLife: '18 months',
    category: 'Frozen Drumsticks',
    specs: [
      ['Product', 'IQF frozen drumsticks / moringa pods'],
      ['Harvest season', 'March–April'],
      ['Size', 'Length 65 mm (±5 mm), diameter 12 mm (±2 mm)'],
      ['Appearance', 'Greenish smooth surface, uniform, free from hard fibrous material'],
      ['Storage', '-18°C or below'],
      ['Shelf life', '18 months from manufacture at -18°C or below'],
      ['Packaging', '10 kg LDPE bag in 5-ply carton · 25 kg bulk (LDPE inner, HDPE outer) · any size on request'],
    ],
    microLimits: [
      ['E. coli', 'Absent in 1 g'],
      ['Total plate count', '<40,000 cfu/g'],
      ['Yeast & mould', '<100 count/g'],
      ['Coliforms', 'Absent in 1 g'],
    ],
  },
  {
    id: 21,
    name: 'Frozen Red Chilli',
    seoTitle: 'Frozen Red Chilli Exporter from India | IQF Red Chillies Bulk',
    seoDescription:
      'Frozen red chilli exporter from India — blanched IQF red chillies, 50–90 mm. 10 kg cartons or 25 kg bulk. 18-month shelf life. For food manufacturers and food service.',
    keywords: [
      'frozen red chilli exporter from India',
      'IQF red chilli supplier India',
      'frozen chillies bulk supplier',
      'frozen vegetables exporter from India',
    ],
    details:
      'Red chillies, blanched and IQF-frozen to keep their colour and heat. Used by sauce and paste manufacturers, food service and ethnic retail. Harvested April–August.',
    highlights: [
      'Blanched red chillies, 50–90 mm',
      'Characteristic red colour',
      '10 kg cartons or 25 kg bulk bags',
      '18-month shelf life at -18°C',
    ],
    shelfLife: '18 months',
    category: 'Frozen Red Chilli',
    specs: [
      ['Product', 'IQF frozen red chilli (blanched)'],
      ['Harvest season', 'April–August'],
      ['Size', '50–90 mm'],
      ['Colour', 'Characteristic red chilli colour'],
      ['Storage', '-18°C or below'],
      ['Shelf life', '18 months from manufacture at -18°C or below'],
      ['Packaging', '10 kg LDPE bag in 5-ply carton · 25 kg bulk (LDPE inner, HDPE outer) · any size on request'],
    ],
    microLimits: [
      ['E. coli', 'Absent in 1 g'],
      ['Total plate count', '<40,000 cfu/g'],
      ['Yeast & mould', '<100 count/g'],
      ['Coliforms', 'Absent in 1 g'],
    ],
  },
]

/** Vegetables processed to customer requirements (specs agreed per order) */
export const MADE_TO_ORDER_VEGETABLES = [
  'Yellow pumpkin',
  'Capsicum',
  'Coriander leaves',
  'Lima beans',
  'Yam',
  'Farsi (flat beans)',
  'Guar (cluster beans)',
  'Kerala methi',
  'Snake gourd',
  'Turai (ridge gourd)',
  'Knol khol',
]

/**
 * Products currently shown on the website. Everything else in allProductSeoData is hidden
 * (no product page, not in sitemap, listings or enquiry form). Add an id back here to show it again.
 * 1–2 sweet corn · 3 mixed veg · 5 green peas · 9, 10, 19 okra · 11 bitter gourd
 */
export const VISIBLE_PRODUCT_IDS = [1, 2, 3, 5, 9, 10, 19, 11, 14]

export function isProductVisible(id: number): boolean {
  return VISIBLE_PRODUCT_IDS.includes(id)
}

export const productSeoData: ProductSeoData[] = allProductSeoData.filter((p) => isProductVisible(p.id))

export function isFrozenProduct(product: ProductSeoData): boolean {
  return product.category.startsWith('Frozen')
}

export const frozenProducts = productSeoData.filter(isFrozenProduct)

export const CERTIFICATIONS_SHORT = 'HACCP and ISO 22000'

export interface ExportMarket {
  region: string
  countries: string
  copy: (productName: string) => string
}

export const EXPORT_MARKETS: ExportMarket[] = [
  {
    region: 'Saudi Arabia',
    countries: 'Jeddah Islamic Port · King Abdulaziz Port, Dammam',
    copy: (name) =>
      `We supply ${name.toLowerCase()} to Saudi importers, frozen food distributors and wholesalers in full 40 ft reefer containers, shipped from Nhava Sheva (JNPT) to Jeddah or Dammam. Labels can be printed in Arabic and English to GCC standards, ready for your SFDA-registered importer.`,
  },
  {
    region: 'Qatar',
    countries: 'Hamad Port, Doha',
    copy: (name) =>
      `For Qatari wholesalers and suppliers to hotels, caterers and supermarkets, we ship ${name.toLowerCase()} in full reefer containers to Hamad Port, in bulk food-service cartons or private-label retail packs with Arabic/English labelling.`,
  },
  {
    region: 'UAE',
    countries: 'Jebel Ali, Dubai',
    copy: (name) =>
      `We ship ${name.toLowerCase()} to Jebel Ali for UAE importers and re-exporters. The short sea route from India's west coast keeps transit times and freight costs low, with bilingual Arabic/English labelling available.`,
  },
  {
    region: 'Oman, Kuwait & Bahrain',
    countries: 'Sohar · Shuwaikh · Khalifa Bin Salman Port',
    copy: (name) =>
      `We supply ${name.toLowerCase()} to importers and distributors across the rest of the GCC, with phytosanitary certificate, certificate of origin and certificate of analysis prepared for every container.`,
  },
]

export const FROZEN_PACKAGING_POINTS: [string, string][] = [
  ['Pack sizes', 'Standard 10 kg food-grade LDPE bag in 5-ply carton; any pack size on request'],
  ['Private label', 'Custom branding and labelling for your market'],
  ['Packaging', 'Food-grade packaging, sealed against moisture and freezer burn'],
  ['Freezing', 'IQF (Individual Quick Freezing), stored and shipped at -18°C or below'],
  ['Shipping', '20 ft and 40 ft reefer containers, cold chain from plant to port'],
  ['Documents', 'Phytosanitary certificate, certificate of origin, COA, packing list, invoice, bill of lading'],
  ['Min order', 'One full 40 ft reefer container per product (single-product shipments)'],
]

export function getProductSeo(id: number): ProductSeoData | undefined {
  return productSeoData.find((p) => p.id === id)
}

export function buildProductJsonLd(product: ProductSeoData) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.details,
    brand: {
      '@type': 'Brand',
      name: 'Baliraja Farm Fresh',
    },
    manufacturer: {
      '@type': 'Organization',
      name: 'Baliraja Farm Fresh — BFF Frozen Corns',
      url: BASE_URL,
    },
    countryOfOrigin: 'IN',
    category: product.category,
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceCurrency: 'USD',
      seller: {
        '@type': 'Organization',
        name: 'Baliraja Farm Fresh',
        url: BASE_URL,
      },
    },
    additionalProperty: product.highlights.map((h) => ({
      '@type': 'PropertyValue',
      value: h,
    })),
  }
}

export function buildBreadcrumbJsonLd(product: ProductSeoData) {
  const frozen = isFrozenProduct(product)
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: BASE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: frozen ? 'Frozen Vegetables' : 'Products',
        item: frozen ? `${BASE_URL}/frozen-vegetables` : `${BASE_URL}/#products`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: `${BASE_URL}/products/${product.id}`,
      },
    ],
  }
}
