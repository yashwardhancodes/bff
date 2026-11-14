'use client'

import { useEffect } from 'react'
import Script from 'next/script'

export const GA_MEASUREMENT_ID = 'G-3Y574Z8FDP'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

/** Send a GA4 event; safe to call before gtag has loaded or when it is blocked. */
export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  window.gtag?.('event', name, params)
}

/**
 * Loads GA4 and records lead actions site-wide:
 * WhatsApp / email / phone clicks → `generate_lead`, brochure download → `file_download`.
 * Enquiry form submissions are tracked in EnquiryForm.
 */
export default function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a')
      if (!link) return
      const href = link.getAttribute('href') ?? ''
      const page = window.location.pathname

      if (href.includes('wa.me/') || href.includes('api.whatsapp.com')) {
        trackEvent('generate_lead', { method: 'whatsapp', page })
      } else if (href.startsWith('mailto:')) {
        trackEvent('generate_lead', { method: 'email', page })
      } else if (href.startsWith('tel:')) {
        trackEvent('generate_lead', { method: 'phone', page })
      } else if (href.endsWith('.pdf')) {
        trackEvent('file_download', { file_name: href.split('/').pop() ?? href, page })
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
      </Script>
    </>
  )
}
