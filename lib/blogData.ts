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
    slug: 'frozen-sweet-corn-supplier-russia',
    title: 'Importing Frozen Sweet Corn into Russia from India: A Buyer’s Guide',
    description:
      'A guide for Russian importers, distributors and wholesalers sourcing IQF frozen sweet corn kernels from India: specs, shipping routes to St Petersburg, Novorossiysk and Vladivostok, labelling and documents.',
    date: '2026-12-21',
    keywords: [
      'frozen sweet corn supplier Russia',
      'import frozen sweet corn Russia',
      'frozen sweet corn exporter to Russia',
      'IQF sweet corn kernels Russia',
      'frozen corn wholesale Russia',
      'Indian frozen vegetables Russia',
    ],
    readMinutes: 5,
    coverProductId: 1,
    relatedProductIds: [1, 3, 5],
    intro:
      'Frozen sweet corn is a year-round staple for Russian supermarkets, frozen food brands, HoReCa distributors and food manufacturers, who use it in salads, pizza, ready meals and vegetable blends. This guide is for importers and wholesalers in Russia who are considering IQF frozen sweet corn kernels from India.',
    sections: [
      {
        heading: 'Why look at India for frozen sweet corn',
        paragraphs: [
          'India grows sweet corn on a large scale, and Indian IQF plants freeze it within hours of harvest. For Russian buyers, an Indian supplier adds another source alongside existing ones, which helps when prices or availability tighten elsewhere.',
          'Indian exporters also pack under the buyer’s brand and print labels in the buyer’s language, so the product can go straight onto Russian retail shelves or into food-service channels.',
        ],
      },
      {
        heading: 'What to ask for in the specification',
        paragraphs: ['Agree these points with your supplier before the first order:'],
        bullets: [
          'Variety and Brix: sweet corn kernels with Brix around 12–13 give a sweet, consistent product.',
          'Colour and defects: characteristic yellow colour, with limits for husk, silk and damaged kernels.',
          'Microbiology: limits for E. coli and total plate count, confirmed by a certificate of analysis for each lot.',
          'Packing: 10 kg bulk cartons for food service and repacking, or 400 g–1 kg retail bags under your brand.',
          'Non-GMO status and shelf life (typically 18 months at -18°C).',
        ],
      },
      {
        heading: 'Shipping routes from India to Russia',
        paragraphs: [
          'Frozen sweet corn ships at -18°C in 40 ft reefer containers from Indian west coast ports such as Nhava Sheva (JNPT). Ask your supplier to quote to the Russian port closest to your cold store:',
        ],
        bullets: [
          'St Petersburg (Baltic Sea): for Moscow, St Petersburg and north-west Russia.',
          'Novorossiysk (Black Sea): for southern Russia, the Volga region and central Russia.',
          'Vladivostok (Far East): for Siberia and the Russian Far East.',
        ],
      },
      {
        heading: 'Why a full container of one product works best',
        paragraphs: [
          'A full 40 ft reefer holds about 23 MT of sweet corn (2,300 cartons of 10 kg). Ordering a full container of a single product gives the lowest freight cost per kilo and keeps the whole shipment to one production lot, with one set of test results and consistent quality across every carton.',
        ],
      },
      {
        heading: 'Labelling, conformity and documents',
        paragraphs: [
          'Food imported into Russia must meet the Eurasian Economic Union (EAEU) technical regulations, including Russian-language labelling and confirmation of conformity. Your customs broker or importer of record should confirm current requirements before the first shipment, and your supplier should print labels to match.',
          'From the exporter, expect a phytosanitary certificate, certificate of origin, certificate of analysis, commercial invoice, packing list and bill of lading with every container.',
        ],
      },
      {
        heading: 'Working with Baliraja Farm Fresh',
        paragraphs: [
          'Baliraja Farm Fresh produces IQF frozen sweet corn kernels at its HACCP and ISO 22000 certified plant in Maharashtra, India, and currently supplies buyers in Saudi Arabia, Qatar and the GCC. We are now taking enquiries from importers in Russia. Send us your quantity, destination port and packing requirements for a quote; you can write to us in English or Russian.',
        ],
      },
    ],
  },
  {
    slug: 'frozen-cauliflower-exporter-india',
    title: 'IQF Frozen Cauliflower Florets from India: Grades, Season and Bulk Supply for Importers',
    description:
      'A buyer’s guide to IQF frozen cauliflower florets from India: floret grades, harvest season, quality checks, packing and full-container supply to Saudi Arabia, Qatar and the GCC.',
    date: '2026-12-09',
    keywords: [
      'frozen cauliflower exporter from India',
      'IQF frozen cauliflower florets exporter',
      'frozen cauliflower supplier',
      'frozen cauliflower wholesale',
      'frozen cauliflower supplier Saudi Arabia',
      'frozen cauliflower supplier Qatar',
    ],
    readMinutes: 5,
    coverProductId: 14,
    relatedProductIds: [14, 3, 5, 1],
    intro:
      'Frozen cauliflower is an everyday workhorse for hotel kitchens, caterers, ready-meal manufacturers and supermarket freezer aisles. India is one of the world’s largest cauliflower producers, which makes it a strong source of IQF cauliflower florets for importers in the Gulf and beyond. This guide covers what to agree with an Indian supplier before you order.',
    sections: [
      {
        heading: 'Floret grades',
        paragraphs: ['IQF cauliflower is sold by floret size. Indian exporters commonly offer:'],
        bullets: [
          'Grade A, 2–4 cm: small, uniform florets for retail packs, ready meals and mixed dishes',
          'Grade B, 3–5 cm: an all-round size for food service and catering',
          'Grade C, 4–6 cm: larger florets for buffets, roasting and dishes where the floret is the centrepiece',
        ],
      },
      {
        heading: 'Harvest season and year-round supply',
        paragraphs: [
          'In Maharashtra, cauliflower is harvested mainly from November to February, when cool weather produces firm, white, tightly packed heads. Florets frozen during the season are held at -18°C or below, so exporters can supply containers through the rest of the year. For large annual volumes, agree your requirement before the season starts.',
        ],
      },
      {
        heading: 'Quality checks for frozen cauliflower',
        paragraphs: ['When you assess samples or a first shipment, check for:'],
        bullets: [
          'White to creamy-white colour, without brown spots, black mould spots or yellowing',
          'Firm florets that hold their shape after cooking',
          'Floret size within the agreed grade, with limits on small crumbs and loose pieces',
          'Free-flowing IQF florets, with no clumps or heavy frost in the bag',
          'No leaves, thick stalk pieces or extraneous matter',
          'Microbiological results within your market’s limits on the certificate of analysis',
        ],
      },
      {
        heading: 'Packing and container loading',
        paragraphs: [
          'Bulk frozen cauliflower is usually packed in 10 kg food-grade LDPE bags inside 5-ply cartons. A 40 ft reefer container holds about 2,300 of these cartons. Retail packs and private label packing can be produced to order.',
          'A full container of a single product gives you the lowest freight cost per kilo and one consistent production lot, which makes quality checks and stock rotation simpler for your cold store.',
        ],
      },
      {
        heading: 'Shipping to Saudi Arabia and Qatar',
        paragraphs: [
          'Reefer containers from India’s west coast reach Jeddah, Dammam and Hamad Port on a short sea route. Labels for Saudi Arabia and Qatar must follow GCC labelling standards, including Arabic, so share your label requirements with your supplier before production. Each shipment should include a commercial invoice, packing list, bill of lading, certificate of origin, phytosanitary certificate and certificate of analysis.',
        ],
      },
      {
        heading: 'Frozen cauliflower from Baliraja Farm Fresh',
        paragraphs: [
          'Baliraja Farm Fresh exports IQF frozen cauliflower florets from Maharashtra, India, in 2–4 cm, 3–5 cm and 4–6 cm grades, produced under HACCP and ISO 22000 certified food safety systems. We ship full 40 ft reefer containers to importers, distributors and wholesalers, with 10 kg cartons as standard, other pack sizes on request and private label available. Send us your grade, quantity and destination port for a quotation.',
        ],
      },
    ],
  },
  {
    slug: 'frozen-vegetables-supplier-saudi-arabia',
    title: 'Frozen Vegetables Supplier for Saudi Arabia: IQF Sweet Corn, Green Peas & Mixed Vegetables from India',
    description:
      'A guide for Saudi importers, distributors and wholesalers sourcing IQF frozen sweet corn, green peas and mixed vegetables from India: specs, SFDA and labelling, ports, and full-container shipments.',
    date: '2026-12-08',
    keywords: [
      'frozen vegetables supplier in Saudi Arabia',
      'frozen sweet corn supplier Saudi Arabia',
      'frozen green peas exporter to Saudi Arabia',
      'IQF frozen vegetables importer Saudi Arabia',
      'frozen food wholesale supplier Saudi Arabia',
      'Indian frozen vegetables exporter Saudi Arabia',
    ],
    readMinutes: 6,
    coverProductId: 1,
    relatedProductIds: [1, 5, 3, 9],
    intro:
      'Saudi Arabia is the largest frozen food market in the GCC. Supermarket chains, food-service distributors, catering companies and food manufacturers across Riyadh, Jeddah and the Eastern Province need steady volumes of frozen vegetables all year. This guide is for Saudi importers and wholesalers who are sourcing IQF frozen sweet corn, green peas and mixed vegetables from India.',
    sections: [
      {
        heading: 'Why Saudi importers source frozen vegetables from India',
        paragraphs: [
          'India’s west coast ports, such as Nhava Sheva (JNPT), have regular reefer services to both Jeddah Islamic Port on the Red Sea and King Abdulaziz Port in Dammam. The short sea route keeps transit times and freight costs low compared with suppliers in Europe or the Americas.',
          'Indian sweet corn, peas and mixed vegetables are also priced competitively, and Indian exporters are used to the packing and labelling formats that Gulf buyers ask for.',
        ],
      },
      {
        heading: 'Products in highest demand',
        paragraphs: ['For Saudi wholesale and food-service buyers, three frozen vegetables make up most of the volume:'],
        bullets: [
          'IQF frozen sweet corn kernels: for salads, pizza, rice dishes, soups and ready meals.',
          'IQF frozen green peas: a staple in rice dishes, stews and catering kitchens.',
          'IQF frozen mixed vegetables: 4-way (peas, sweet corn, carrot, French beans) and 3-way blends for kabsa-style rice dishes, soups and food service.',
          'Frozen okra (bamia), whole or cut, for traditional stews.',
        ],
      },
      {
        heading: 'Why full-container, single-product shipments work best',
        paragraphs: [
          'Most Saudi distributors move large volumes of a few fast-selling lines. Ordering one full 40 ft reefer container of a single product, for example a container of sweet corn or a container of green peas, gives you the lowest freight cost per kilo and one production lot per container.',
          'One lot means one set of test results, consistent colour and grade across every carton, and simpler stock rotation in your cold store.',
        ],
      },
      {
        heading: 'SFDA, labelling and documents',
        paragraphs: [
          'Food imports into Saudi Arabia are regulated by the Saudi Food and Drug Authority (SFDA), and labels must follow GCC standards, including Arabic. Your Saudi customs broker or SFDA-registered importer should confirm current requirements before the first shipment, and your supplier should print labels to match.',
          'From the exporter, expect a commercial invoice, packing list, bill of lading, certificate of origin, phytosanitary certificate and certificate of analysis with every container.',
        ],
      },
      {
        heading: 'Specifications to agree before ordering',
        paragraphs: ['Put these in writing with your supplier:'],
        bullets: [
          'Grade, cut and size for each product (kernel size, pea size, blend ratio)',
          'Colour, defect and foreign-matter tolerances',
          'Microbiological limits for your market',
          'Pack size, carton type and Arabic/English label artwork',
          'Shelf life and storage temperature (-18°C or below)',
          'Incoterm and destination port: Jeddah or Dammam',
        ],
      },
      {
        heading: 'Frozen vegetables from Baliraja Farm Fresh',
        paragraphs: [
          'Baliraja Farm Fresh supplies IQF frozen sweet corn, green peas, mixed vegetables, okra, bitter gourd and cauliflower from Maharashtra, India, under HACCP and ISO 22000 certified food safety systems. We ship full 40 ft reefer containers, one product per container, to Jeddah and Dammam, with any pack size, private label and Arabic/English labelling available. Send us your specification and destination port for a quotation.',
        ],
      },
    ],
  },
  {
    slug: 'frozen-vegetables-supplier-qatar',
    title: 'Frozen Vegetables Supplier for Qatar: Sourcing IQF Vegetables from India for Hamad Port',
    description:
      'For Qatar importers, frozen food distributors and wholesalers: how to source IQF frozen sweet corn, green peas and mixed vegetables from India, with MoPH requirements, packing and full-container shipping to Hamad Port.',
    date: '2026-12-08',
    keywords: [
      'frozen vegetables supplier in Qatar',
      'frozen sweet corn supplier Qatar',
      'frozen green peas exporter to Qatar',
      'IQF frozen vegetables importer Qatar',
      'frozen food wholesale supplier Qatar',
      'Indian frozen vegetables exporter Qatar',
    ],
    readMinutes: 5,
    coverProductId: 3,
    relatedProductIds: [3, 1, 5, 11],
    intro:
      'Qatar imports most of its food, and frozen vegetables are a core line for its wholesalers, hotel and restaurant suppliers, catering companies and supermarkets. For Qatari importers, a reliable overseas supplier with consistent quality matters more than anything. Here is what to know when sourcing IQF frozen vegetables from India for the Qatar market.',
    sections: [
      {
        heading: 'Who buys frozen vegetables in Qatar',
        paragraphs: [
          'Demand in Qatar is driven by food service. Hotels, restaurants, contract caterers for large worksites, and central kitchens all use frozen vegetables because they cut prep time and waste. Supermarkets and hypermarkets add steady retail demand, with sales rising around Ramadan.',
          'Most of this volume flows through a small number of importers and wholesale distributors, who supply the market from cold stores in Doha.',
        ],
      },
      {
        heading: 'Best-selling products for Qatari wholesalers',
        bullets: [
          'IQF frozen mixed vegetables: the workhorse of hotel and catering kitchens',
          'IQF frozen green peas: for rice dishes, curries and side dishes',
          'IQF frozen sweet corn kernels: for salads, pizza and buffet counters',
          'Frozen cauliflower florets: for hotel buffets, curries, soups and ready meals',
          'Frozen okra and bitter gourd: for South Asian and Arab cuisine',
        ],
        paragraphs: ['Indian exporters can supply all of these from the same growing region:'],
      },
      {
        heading: 'Shipping to Hamad Port',
        paragraphs: [
          'Frozen vegetables from India ship in 40 ft reefer containers at -18°C or below, from west coast ports such as Nhava Sheva to Hamad Port. It is a short route, which keeps transit times and freight costs low.',
          'A full container of a single product gives you the best cost per kilo and one consistent production lot. If your cold store turns over a single line quickly, such as mixed vegetables for catering, a full-container order of that product keeps your stock uniform from carton to carton.',
        ],
      },
      {
        heading: 'MoPH requirements and labelling',
        paragraphs: [
          'Imported food in Qatar is inspected by the Ministry of Public Health (MoPH). Labels must follow GCC labelling standards, including Arabic, and show production and expiry dates, storage conditions and country of origin. Confirm the current requirements with your clearing agent before printing packaging.',
          'Each shipment should come with a commercial invoice, packing list, bill of lading, certificate of origin, phytosanitary certificate and certificate of analysis.',
        ],
      },
      {
        heading: 'Pack sizes for the Qatar market',
        paragraphs: [
          'Food-service buyers usually prefer bulk packs, such as 10 kg cartons or 2.5 kg bags in master cartons, while retail runs on 400 g to 1 kg packs. Private label packing lets a Qatari distributor build its own brand with an Indian supplier doing the production.',
        ],
      },
      {
        heading: 'Frozen vegetables from Baliraja Farm Fresh',
        paragraphs: [
          'Baliraja Farm Fresh supplies IQF frozen mixed vegetables, green peas, sweet corn, okra, bitter gourd and cauliflower from Maharashtra, India, produced under HACCP and ISO 22000 certified systems. We ship full 40 ft reefer containers, one product per container, to Hamad Port, in any pack size, with private label and Arabic/English labelling available. Send us your requirement for a quotation.',
        ],
      },
    ],
  },
  {
    slug: 'iqf-frozen-green-peas-exporter-india',
    title: 'IQF Frozen Green Peas Exporter from India: Grades, Season and Packing for Importers',
    description:
      'What importers and wholesalers should know when buying IQF frozen green peas from India: harvest season, quality checks, packing, shelf life and full-container supply to the Gulf.',
    date: '2026-12-08',
    keywords: [
      'IQF frozen green peas exporter',
      'frozen green peas supplier',
      'frozen peas wholesale',
      'frozen green peas exporter from India',
      'frozen green peas exporter to Saudi Arabia',
      'frozen green peas exporter to Qatar',
    ],
    readMinutes: 5,
    coverProductId: 5,
    relatedProductIds: [5, 3, 1],
    intro:
      'Frozen green peas are one of the highest-volume frozen vegetables in wholesale and food service. They go into rice dishes, curries, soups, mixed vegetable blends and ready meals. This guide covers what to check when you buy IQF frozen green peas from an Indian exporter.',
    sections: [
      {
        heading: 'The Indian green peas season',
        paragraphs: [
          'In India, green peas are harvested mainly in the winter months, roughly December to February. Exporters freeze peas during this window and hold them in cold storage, which allows supply through the rest of the year. If you need large volumes, book your requirement early in the season.',
        ],
      },
      {
        heading: 'Quality checks for IQF green peas',
        paragraphs: ['Good frozen peas should be:'],
        bullets: [
          'Tender, sweet and free from hard, starchy or fibrous peas',
          'Bright, uniform green, with limits on pale, yellow or blemished peas',
          'Uniform in size, graded to the range you agree',
          'Free-flowing, with no clumps or ice build-up in the pack',
          'Free from pods, stems and other extraneous matter',
          'Within agreed microbiological limits, confirmed on the certificate of analysis',
        ],
      },
      {
        heading: 'How IQF peas are processed',
        paragraphs: [
          'Peas are shelled, washed, size-graded and blanched to stop enzyme activity and keep their colour. They are then individually quick frozen so every pea stays separate, sorted for defects, packed and stored at -18°C or below until shipment.',
        ],
      },
      {
        heading: 'Packing, shelf life and shipping',
        paragraphs: [
          'Bulk peas are commonly packed in 10 kg food-grade bags inside 5-ply cartons for wholesale and food service, with retail packs and private label available. Stored at -18°C or below, IQF peas have a shelf life of about 18 months.',
          'For importers in Saudi Arabia, Qatar and the wider GCC, a full 40 ft reefer container of green peas gives the lowest freight cost per kilo and one consistent production lot.',
        ],
      },
      {
        heading: 'Green peas from Baliraja Farm Fresh',
        paragraphs: [
          'Baliraja Farm Fresh exports IQF frozen green peas from Maharashtra, India, produced under HACCP and ISO 22000 certified food safety systems. We supply full 40 ft reefer containers of green peas to importers, distributors and wholesalers, with 10 kg cartons as standard, other pack sizes on request, and private label available.',
        ],
      },
    ],
  },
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
          'For buyers in the Gulf, the short sea route from India’s west coast ports keeps transit times and freight costs low. Indian frozen vegetables also meet strong demand from the Gulf’s large South Asian population and from food manufacturers looking for competitive pricing.',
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
          'Market-specific requirements: for example, Saudi Food and Drug Authority (SFDA) requirements for Saudi Arabia, or retailer standards such as BRCGS where your customer requires them.',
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
          'Baliraja Farm Fresh exports IQF frozen okra cut and frozen okra whole from our HACCP and ISO 22000 certified plant in Maharashtra. Okra is washed, graded and IQF-frozen within hours of harvest, packed in retail or bulk cartons, including private label, and shipped in reefer containers to Gulf ports. Our minimum order is one full 40 ft reefer container of a single product, such as frozen okra cut or frozen okra whole.',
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
          'Sweet corn is where Baliraja Farm Fresh started. We export IQF sweet corn kernels and frozen corn cobs from our HACCP and ISO 22000 certified plant in Ahilyanagar, Maharashtra, with 50 MT/day processing capacity and 2000 MT of cold storage. Corn is sourced from our 2000+ farmer network and frozen within hours of harvest. Minimum order is one full 40 ft reefer container of a single product, with any pack size and private-label packing available.',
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
