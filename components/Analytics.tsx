'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Script from 'next/script'

export const GA_MEASUREMENT_ID = 'G-3Y574Z8FDP'
export const META_PIXEL_ID = '1944020050291489'
export const YANDEX_METRIKA_ID = 115268950

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
    ym?: (...args: unknown[]) => void
  }
}

/**
 * Send a GA4 event; safe to call before gtag has loaded or when it is blocked.
 * Lead events are also sent to the Meta Pixel as a standard `Lead` event,
 * and to Yandex Metrika as the goal `lead` (create a JavaScript-event goal with ID `lead` in Metrika).
 */
export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  window.gtag?.('event', name, params)
  if (name === 'generate_lead') {
    window.fbq?.('track', 'Lead', { content_name: String(params.product ?? params.method ?? '') })
    window.ym?.(YANDEX_METRIKA_ID, 'reachGoal', 'lead', params)
  }
}

/**
 * Loads GA4 and records lead actions site-wide:
 * WhatsApp / email / phone clicks → `generate_lead`, brochure download → `file_download`.
 * Enquiry form submissions are tracked in EnquiryForm.
 */
export default function Analytics() {
  // Meta Pixel and Yandex Metrika: the init scripts record the first page view;
  // record one for each client-side navigation after that
  const pathname = usePathname()
  const lastUrl = useRef<string | null>(null)
  useEffect(() => {
    const url = window.location.href
    if (lastUrl.current === null) {
      lastUrl.current = url
      return
    }
    window.fbq?.('track', 'PageView')
    window.ym?.(YANDEX_METRIKA_ID, 'hit', url, { referer: lastUrl.current })
    lastUrl.current = url
  }, [pathname])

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
      {/* Meta Pixel Code */}
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img height="1" width="1" style={{ display: 'none' }} alt=""
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`} />
      </noscript>
      {/* End Meta Pixel Code */}
      {/* Yandex.Metrika counter */}
      <Script id="yandex-metrika" strategy="afterInteractive">
        {`(function(m,e,t,r,i,k,a){
    m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
    m[i].l=1*new Date();
    for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
    k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
})(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=${YANDEX_METRIKA_ID}', 'ym');
ym(${YANDEX_METRIKA_ID}, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});`}
      </Script>
      <noscript>
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://mc.yandex.ru/watch/${YANDEX_METRIKA_ID}`} style={{ position: 'absolute', left: '-9999px' }} alt="" />
        </div>
      </noscript>
      {/* /Yandex.Metrika counter */}
    </>
  )
}
