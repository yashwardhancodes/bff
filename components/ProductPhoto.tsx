import Image, { type StaticImageData } from 'next/image'
import { Snowflake } from 'lucide-react'

/**
 * Product photo that fills its (relatively positioned) parent.
 * Products without a photo yet get a branded placeholder tile.
 */
export default function ProductPhoto({
  src,
  alt,
  sizes,
  className = '',
  priority,
}: {
  src?: StaticImageData
  alt: string
  sizes: string
  className?: string
  priority?: boolean
}) {
  if (src) {
    return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${className}`} />
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={`absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-emerald-50 via-white to-amber-50 p-4 text-center ${className}`}
    >
      <Snowflake className="h-8 w-8 text-emerald-600/70" />
      <span className="text-sm font-semibold text-gray-700 leading-snug">{alt}</span>
      <span className="text-[11px] uppercase tracking-wide text-amber-700">IQF Frozen · India</span>
    </div>
  )
}
