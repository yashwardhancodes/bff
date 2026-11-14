import type { StaticImageData } from 'next/image'
import frozen from '@/public/frozen.jpg'
import cob from '@/public/cob.png'
import mixed from '@/public/mixed.png'
import babycorn from '@/public/babycorn.png'
import peas from '@/public/peas.png'
import onion from '@/public/onion.png'
import maize from '@/public/maize.png'
import onionPowder from '@/public/onionPowder.jpg'
import okraCut from '@/public/okra-cut.jpg'
import okraWhole from '@/public/okra-whole.jpg'
import bitterGourd from '@/public/bitter-gourd.jpg'
import frenchFries from '@/public/french-fries.jpg'
import broccoli from '@/public/broccoli.jpg'

// Product id (see lib/productData.ts) → product photo
export const productImages: Record<number, StaticImageData> = {
  1: frozen,
  2: cob,
  3: mixed,
  4: babycorn,
  5: peas,
  6: onion,
  7: maize,
  8: onionPowder,
  9: okraCut,
  10: okraWhole,
  11: bitterGourd,
  12: frenchFries,
  13: broccoli,
}
