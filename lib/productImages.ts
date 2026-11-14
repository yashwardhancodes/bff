import type { StaticImageData } from 'next/image'
import frozen from '@/public/frozen.jpg'
import cob from '@/public/cob.jpg'
import mixed from '@/public/mixed.jpg'
import babycorn from '@/public/babycorn.jpg'
import peas from '@/public/peas.jpg'
import onion from '@/public/onion.jpg'
import maize from '@/public/maize.jpg'
import onionPowder from '@/public/onionPowder.jpg'
import okraCut from '@/public/okra-cut.jpg'
import okraWhole from '@/public/okra-whole.jpg'
import bitterGourd from '@/public/bitter-gourd.jpg'
import frenchFries from '@/public/french-fries.jpg'
import broccoli from '@/public/broccoli.jpg'
import cauliflower from '@/public/cauliflower.jpg'
import cutBeans from '@/public/cut-beans.jpg'
import frenchBeans from '@/public/french-beans.jpg'
import carrotDices from '@/public/carrot-dices.jpg'
import tindora from '@/public/tindora.jpg'
import babyOkra from '@/public/baby-okra.jpg'
import drumsticks from '@/public/drumsticks.jpg'
import redChilli from '@/public/red-chilli.jpg'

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
  14: cauliflower,
  15: cutBeans,
  16: frenchBeans,
  17: carrotDices,
  18: tindora,
  19: babyOkra,
  20: drumsticks,
  21: redChilli,
}
