export interface CertificateDetails {
  issuer: string
  /** Label for the number row, e.g. 'Certificate no.' or 'Licence no.' */
  numberLabel?: string
  certificateNo?: string
  issued: string
  validUntil?: string
  scope: string
  /** Public page where buyers can check the certificate status */
  verifyUrl?: string
}

export interface Certification {
  id: string
  name: string
  fullName: string
  /** Card heading; defaults to '<name> Certified' */
  title?: string
  summary: string
  buyerBenefit: string
  /**
   * Path to the certificate image/PDF under /public, e.g. '/certificates/haccp-certificate.jpg'.
   * The page only links it once the file actually exists in /public; until then it shows "Request a copy".
   */
  file?: string
  /** Set when `file` is an image, so the page can show a preview */
  fileIsImage?: boolean
  /** Pixel size of the image, used for the preview's aspect ratio */
  imageSize?: { width: number; height: number }
  details?: CertificateDetails
}

// Only publish documents without personal data. The FSSAI licence PDF (Aadhaar number, personal
// email/mobile), GST certificate (proprietor photo) and IEC certificate (IEC = proprietor's PAN)
// are deliberately not linked here — buyers get them on request.
export const certifications: Certification[] = [
  {
    id: 'haccp',
    name: 'HACCP',
    fullName: 'Hazard Analysis and Critical Control Points',
    summary:
      'HACCP is the internationally recognised system for identifying and controlling food safety hazards at every stage of the food chain. Baliraja Farm Fresh is HACCP certified by London Cert Ltd., UK, for the procurement, processing, storage, trading, import, export, distribution and wholesale of frozen fruits and vegetables and processed food products.',
    buyerBenefit:
      'Importers and retailers in Saudi Arabia, Qatar, the UAE and across the GCC routinely ask suppliers for HACCP. It shows that food safety hazards are identified and controlled at each critical point, from procurement through processing and cold storage to export.',
    file: '/certificates/haccp-certificate.jpg',
    fileIsImage: true,
    imageSize: { width: 2506, height: 3534 },
    details: {
      issuer: 'London Cert Ltd., UK (accredited by UASL)',
      certificateNo: 'LCL/869A/1126',
      issued: '7 November 2026',
      validUntil: '6 November 2029',
      scope:
        'Procurement, processing, storage, trading, import, export, distribution & wholesale of frozen fruits and vegetables and processed food products',
      verifyUrl: 'https://uasl.uk.com/certifiedorganization',
    },
  },
  {
    id: 'iso-22000',
    name: 'ISO 22000',
    fullName: 'Food Safety Management System — ISO 22000:2018',
    summary:
      'ISO 22000 is the international standard for food safety management. It builds on HACCP and adds management commitment, traceability, supplier control, internal audits and continual improvement. Baliraja Farm Fresh has been found in compliance with ISO 22000:2018 by Quality Control Certification (QCC).',
    buyerBenefit:
      'ISO 22000 gives buyers confidence that food safety is managed as a system, not only on the production line. It supports supplier approval with supermarket chains, food-service companies and food manufacturers worldwide.',
    file: '/certificates/iso-22000-certificate.jpg',
    fileIsImage: true,
    imageSize: { width: 1591, height: 2263 },
    details: {
      issuer: 'Quality Control Certification (QCC), UK (accredited by UASL)',
      certificateNo: 'FSMS/8A90/1126',
      issued: '7 November 2026',
      validUntil: '6 November 2029',
      scope:
        'Procurement, processing, storage, trading, import, export, distribution & wholesale of frozen fruits and vegetables and processed food products',
      verifyUrl: 'https://uasl.uk.com/certifiedorganization',
    },
  },
  {
    id: 'fssai',
    name: 'FSSAI',
    fullName: 'Food Safety and Standards Authority of India — Central Licence',
    title: 'FSSAI Licensed',
    summary:
      'FSSAI is India’s national food regulator. Baliraja Farm Fresh holds an FSSAI Central Licence issued by FSSAI Mumbai for trade as an importer and exporter of food products, covering fruits and vegetables, cereal products, and spices and related products.',
    buyerBenefit:
      'An FSSAI licence is mandatory for food businesses in India and is checked as part of export documentation. It confirms that we are licensed by the Indian food safety authority under the Food Safety and Standards Act, 2006.',
    details: {
      issuer: 'Food Safety and Standards Authority of India (FSSAI), Mumbai',
      numberLabel: 'Licence no.',
      certificateNo: '11525999000833',
      issued: '13 October 2025',
      scope: 'Central Licence — Trader/Merchant (Exporter) and Importer',
      verifyUrl: 'https://foscos.fssai.gov.in',
    },
  },
  {
    id: 'apeda',
    name: 'APEDA',
    fullName: 'Agricultural and Processed Food Products Export Development Authority — Registration-cum-Membership Certificate (RCMC)',
    title: 'APEDA Registered',
    summary:
      'APEDA, under India’s Ministry of Commerce and Industry, regulates and promotes the export of agricultural and processed food products. Baliraja Farm Fresh holds an APEDA Registration-cum-Membership Certificate (RCMC) as a merchant exporter, issued by APEDA Mumbai, covering fruits and vegetables, processed fruits and vegetables, cereals and other processed foods.',
    buyerBenefit:
      'APEDA registration is required to export scheduled agricultural products from India. It confirms we are a recognised exporter and gives access to official export support and market information.',
    details: {
      issuer: 'APEDA Mumbai, Ministry of Commerce and Industry, Government of India',
      numberLabel: 'Registration no.',
      certificateNo: 'RCMC/APEDA/21651/2025-2026',
      issued: '29 September 2025',
      validUntil: '28 September 2030',
      scope:
        'Merchant exporter — fruits & vegetables, processed fruits & vegetables (incl. dried & preserved vegetables), cereals and other processed foods',
      verifyUrl: 'https://apeda.gov.in',
    },
  },
  {
    id: 'iec',
    name: 'IEC',
    fullName: 'Importer Exporter Code — DGFT, Government of India',
    title: 'IEC Registered',
    summary:
      'The Importer Exporter Code (IEC) is issued by the Directorate General of Foreign Trade (DGFT), Ministry of Commerce and Industry. Baliraja Farm Fresh holds an IEC issued by the DGFT office in Pune, which allows us to import and export goods from India.',
    buyerBenefit:
      'Every Indian export shipment is filed under the exporter’s IEC, so it confirms we are a registered exporter with the Government of India. IEC details can be checked on the official DGFT website.',
    details: {
      issuer: 'Directorate General of Foreign Trade (DGFT), Pune',
      issued: '26 September 2025',
      scope: 'Import and export of goods from India',
      verifyUrl: 'https://dgft.gov.in',
    },
  },
]
