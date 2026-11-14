export interface BlogSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface BlogPost {
  slug: string
  title: string
  description: string
  date: string // ISO date, e.g. '2026-11-14'
  keywords: string[]
  readMinutes: number
  coverProductId: number // product photo used as the cover (see lib/productImages.ts)
  relatedProductIds: number[]
  intro: string
  sections: BlogSection[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'import-frozen-vegetables-from-india-buyers-guide',
    title: 'Importing Frozen Vegetables from India: A Buyer’s Guide to Specs, Certifications and Shipping',
    description:
      'How to import IQF frozen vegetables from India: which specifications to agree, which certifications to ask for, export documents, cold-chain shipping, MOQ and sampling.',
    date: '2026-11-14',
    keywords: [
      'import frozen vegetables from India',
      'frozen vegetables exporter from India',
      'IQF frozen vegetables supplier India',
      'frozen vegetables import guide',
    ],
    readMinutes: 7,
    coverProductId: 3,
    relatedProductIds: [1, 9, 11, 12, 13, 3],
    intro:
      'India is one of the world’s largest vegetable producers, and its frozen food industry now supplies importers across the Middle East, Europe, North America and Asia. If you are sourcing IQF frozen vegetables from India for the first time, or adding a new supplier, this guide covers what to agree before the first container ships.',
    sections: [
      {
        heading: 'Why source frozen vegetables from India?',
        paragraphs: [
          'India grows a wide range of vegetables across several climate zones, which gives exporters access to raw material for much of the year. Indian processors also produce vegetables that are hard to source elsewhere at scale, such as okra, bitter gourd and baby corn, alongside global staples like sweet corn, green peas, broccoli and French fries.',
          'For buyers in the Gulf, the short sea route from India’s west coast ports keeps transit times and freight costs low. For buyers in the UK, EU, USA and Canada, Indian frozen vegetables meet strong demand from South Asian communities and from food manufacturers looking for competitive pricing.',
        ],
      },
      {
        heading: 'IQF or block frozen?',
        paragraphs: [
          'Most export buyers now ask for IQF (Individual Quick Frozen) vegetables. In IQF processing each piece is frozen separately on a fluidised bed or belt freezer, so the product stays free-flowing. Your customers can pour out exactly what they need and reseal the pack.',
          'Block-frozen product is cheaper to produce but has to be thawed or broken up before use. It is mainly used by industrial processors. For retail, food service and most ready-meal production, IQF is the standard.',
        ],
      },
      {
        heading: 'Specifications to agree in writing',
        paragraphs: [
          'A clear product specification protects both sides. Before confirming an order, agree the following with your supplier:',
        ],
        bullets: [
          'Cut and size: kernel, slice, dice, floret or whole, with size or thickness ranges (for example, slice thickness for bitter gourd or pod length for whole okra).',
          'Colour and appearance: acceptable colour range and limits for blemishes, broken pieces and clumps.',
          'Foreign matter and defects: tolerances for stems, husk, seeds or extraneous vegetable matter.',
          'Blanching: whether the product is blanched, which affects colour retention and enzyme activity.',
          'Microbiological limits: the standards your market requires, confirmed on the certificate of analysis.',
          'Packing: pack size, inner bag, master carton and labelling language.',
          'Shelf life and storage: typically 18–24 months at -18°C or below for IQF vegetables.',
        ],
      },
      {
        heading: 'Certifications to ask for',
        paragraphs: [
          'Food safety certification is usually the first thing a supplier-approval team checks. For frozen vegetables from India, ask for:',
        ],
        bullets: [
          'HACCP: shows that hazards are controlled at each critical point, such as blanching temperature and freezing time.',
          'ISO 22000: an international food safety management system that builds on HACCP and covers traceability, supplier control and audits.',
          'FSSAI licence: mandatory for food businesses in India.',
          'APEDA registration: India’s registration for agricultural and processed food exporters.',
          'Market-specific requirements: for example, US FDA food facility registration for shipments to the United States, or retailer standards such as BRCGS where your customer requires them.',
        ],
      },
      {
        heading: 'Export documents for each shipment',
        paragraphs: [
          'Your supplier should prepare a complete document set so the container clears customs without delays. A typical set includes a commercial invoice, packing list, bill of lading, phytosanitary certificate, certificate of origin and certificate of analysis. Some destinations also need import permits or health certificates, so confirm requirements with your customs broker before shipment.',
        ],
      },
      {
        heading: 'Cold chain and shipping',
        paragraphs: [
          'Frozen vegetables ship in 20 ft or 40 ft reefer containers set to -18°C or below. Ask your supplier how product is held between the freezer and the port: a plant with its own cold storage can load containers directly, which reduces temperature fluctuation.',
          'Agree the Incoterm (usually FOB or CFR/CIF for frozen food), and ask for a temperature log or data logger in the container if your customers need proof of cold-chain integrity.',
        ],
      },
      {
        heading: 'MOQ, pricing and samples',
        paragraphs: [
          'Minimum order quantities for frozen vegetables are commonly around 1 MT per product, with full containers giving the best freight cost per kilo. Prices depend on the vegetable, cut, grade, pack size, quantity and season, so request a quotation against your written specification rather than comparing price lists.',
          'Always ask for samples before the first order. Cook them the way your customers will, check them against the specification, and keep a retained sample for comparison when the first shipment arrives.',
        ],
      },
      {
        heading: 'Quick checklist for buyers',
        paragraphs: ['Before you place your first order with an Indian frozen vegetables exporter, make sure you have:'],
        bullets: [
          'A signed product specification for each item',
          'Copies of HACCP, ISO 22000, FSSAI and APEDA certificates',
          'Approved samples and a retained reference sample',
          'Agreed packing, labelling and shelf-life terms',
          'Confirmed Incoterm, port of loading and document list',
        ],
      },
    ],
  },
  {
    slug: 'frozen-okra-supplier-india-uae-middle-east',
    title: 'Frozen Okra Supplier from India for UAE & Middle East Importers',
    description:
      'Sourcing IQF frozen okra (bhindi/bamia) from India for the UAE, Saudi Arabia and the Gulf: cut vs whole okra, quality checks, packaging, labelling and shipping to Jebel Ali.',
    date: '2026-11-14',
    keywords: [
      'frozen okra supplier UAE',
      'frozen okra exporter from India',
      'frozen bamia supplier Saudi Arabia',
      'IQF okra bulk supplier India',
    ],
    readMinutes: 5,
    coverProductId: 10,
    relatedProductIds: [9, 10, 11, 3],
    intro:
      'Okra is a staple across the Gulf, cooked as bamia stew in Arab cuisine and as bhindi masala in South Asian homes and restaurants. Frozen okra lets retailers and food-service operators offer it all year round with consistent quality. Here is what UAE and Middle East importers should look for when sourcing frozen okra from India.',
    sections: [
      {
        heading: 'Why Indian frozen okra suits Gulf markets',
        paragraphs: [
          'India is one of the world’s largest okra producers, so exporters have access to large volumes of fresh pods. Shipping from Nhava Sheva (JNPT) on India’s west coast to Jebel Ali, Dammam or Hamad is a short sea route, which keeps freight cost and transit time low for reefer containers.',
          'Indian okra varieties are also familiar to the large South Asian population in the Gulf, which makes Indian frozen okra an easy sell for ethnic and mainstream supermarkets alike.',
        ],
      },
      {
        heading: 'Frozen okra cut or whole?',
        paragraphs: [
          'Frozen okra cut is trimmed and cut into uniform pieces. It is ready for curries, stews and ready meals, and is popular with food manufacturers and caterers.',
          'Frozen okra whole is stem-trimmed and frozen as complete pods. Gulf buyers often prefer whole okra for bamia, where small, tender pods are valued, and for stuffed bhindi. When ordering whole okra, agree the pod length range with your supplier, since smaller pods usually command a higher price.',
        ],
      },
      {
        heading: 'Quality checks for frozen okra',
        paragraphs: ['When you inspect samples or a first shipment, check for:'],
        bullets: [
          'Bright, even green colour with no yellowing or browning',
          'Tender pods without woody or fibrous texture',
          'Free-flowing IQF pieces, not frozen into clumps',
          'Clean cuts and minimal broken pieces',
          'No excess frost inside the pack, which can signal temperature abuse',
        ],
      },
      {
        heading: 'Packaging and labelling',
        paragraphs: [
          'Retail packs for the Gulf are commonly 400 g to 1 kg, while food service buys larger bags in master cartons. Labels should carry product name, ingredients, net weight, production and expiry dates, storage instructions and country of origin. Bilingual Arabic/English labelling is expected for retail. Confirm the exact requirements with your importer or regulator before printing.',
        ],
      },
      {
        heading: 'Documents and certifications',
        paragraphs: [
          'Ask your supplier for HACCP and ISO 22000 certificates, along with FSSAI and APEDA registration. Each shipment should come with a commercial invoice, packing list, bill of lading, certificate of origin, phytosanitary certificate and certificate of analysis.',
        ],
      },
      {
        heading: 'Frozen okra from Baliraja Farm Fresh',
        paragraphs: [
          'Baliraja Farm Fresh exports IQF frozen okra cut and frozen okra whole from our HACCP and ISO 22000 certified plant in Maharashtra. Okra is washed, graded and IQF-frozen within hours of harvest, packed in retail or bulk cartons, including private label, and shipped in reefer containers to Gulf ports. Our minimum order is one 40 ft reefer container, and you can mix okra with other frozen vegetables such as bitter gourd, drumsticks and mixed vegetables in the same container.',
        ],
      },
    ],
  },
  {
    slug: 'iqf-sweet-corn-exporter-india-guide',
    title: 'IQF Sweet Corn from India: Kernels, Cobs and Baby Corn — What Importers Should Know',
    description:
      'A guide to buying IQF frozen sweet corn from India: kernel, cob and baby corn formats, quality parameters, the IQF process, packaging and shelf life.',
    date: '2026-11-14',
    keywords: [
      'sweet corn exporter from India',
      'IQF sweet corn kernels supplier India',
      'frozen corn cob exporter India',
      'frozen baby corn exporter India',
    ],
    readMinutes: 6,
    coverProductId: 1,
    relatedProductIds: [1, 2, 4, 3],
    intro:
      'Frozen sweet corn is one of the most traded frozen vegetables in the world. It is used in salads, soups, pizza toppings, ready meals and snacks. India has become a competitive source of IQF sweet corn, and Maharashtra is one of its main growing regions. This guide explains the formats available and what to check when you buy.',
    sections: [
      {
        heading: 'Frozen sweet corn formats',
        paragraphs: ['Indian exporters typically offer three sweet corn products:'],
        bullets: [
          'IQF sweet corn kernels: cut from the cob after blanching and frozen as free-flowing kernels. The highest-volume format, used by retail, food service and food manufacturers.',
          'Frozen corn cobs: whole or cut cobs, popular for grilling, boiling and food service.',
          'Frozen baby corn: young, tender ears harvested before the kernels develop, used in stir-fries, salads and Asian cuisine.',
        ],
      },
      {
        heading: 'Quality parameters to agree',
        paragraphs: ['When you write a sweet corn specification, include:'],
        bullets: [
          'Colour: a uniform bright yellow, with limits for pale or discoloured kernels',
          'Sweetness and tenderness: corn harvested at the right maturity tastes sweet and has a tender skin',
          'Kernel integrity: limits for broken kernels, cob pieces, husk and silk',
          'Cob length and diameter for corn cobs, and length range for baby corn',
          'IQF quality: free-flowing kernels with no clumping',
          'Microbiological standards confirmed on the certificate of analysis',
        ],
      },
      {
        heading: 'How IQF sweet corn is produced',
        paragraphs: [
          'Sweet corn loses sweetness quickly after harvest as its sugars turn to starch, so speed matters. At a well-run plant the process is: harvest at peak maturity, transport to the plant the same day, de-husk and clean, blanch, cut kernels from the cob (for kernels), IQF-freeze, sort out defects, pack and move into cold storage at -18°C or below.',
          'Freezing within hours of harvest locks in sweetness, colour and nutrients, which is why IQF corn often tastes better than “fresh” corn that has spent days in transit.',
        ],
      },
      {
        heading: 'Packaging and shelf life',
        paragraphs: [
          'IQF sweet corn is packed in retail bags (commonly 400 g to 1 kg) or bulk bags inside master cartons for food service and industry. Private label packing is widely available. Stored at -18°C or below, IQF sweet corn typically has a shelf life of 18 months or more.',
        ],
      },
      {
        heading: 'Why Maharashtra sweet corn',
        paragraphs: [
          'Maharashtra’s climate allows sweet corn to be grown across more than one season, which helps exporters plan steady year-round supply. Processing plants close to the farms can freeze corn within hours of harvest.',
        ],
      },
      {
        heading: 'Sweet corn from Baliraja Farm Fresh',
        paragraphs: [
          'Sweet corn is where Baliraja Farm Fresh started. We export IQF sweet corn kernels, frozen corn cobs and frozen baby corn from our HACCP and ISO 22000 certified plant in Ahilyanagar, Maharashtra, with 50 MT/day processing capacity and 2000 MT of cold storage. Corn is sourced from our 2000+ farmer network and frozen within hours of harvest. Minimum order is one 40 ft reefer container, which can be a mix of sweet corn and other frozen vegetables, with any pack size and private-label packing available.',
        ],
      },
    ],
  },
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug)
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
