import Script from "next/script";
import { clinic } from "@/data";

/** GA4 con Consent Mode denegado por defecto — AISO v3.1 §7.4, Anexo G.
 * Sin ID real en el intake (se añade post-entrega, ver AGENTS.md §8) — el
 * componente no renderiza nada hasta que `clinic.ga4Id` exista. */
export default function GoogleAnalytics() {
  const gaId = clinic.ga4Id;
  if (!gaId) return null;

  return (
    <>
      <Script id="consent-default" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('consent', 'default', {
            analytics_storage: 'denied',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
            wait_for_update: 500
          });
        `}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  );
}
