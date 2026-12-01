import Script from "next/script";

/**
 * Google Analytics 4. Off unless NEXT_PUBLIC_GA4_ID is set at build time.
 * Renders two scripts:
 *   1. gtag.js loader
 *   2. init + a global click listener that reads `data-analytics-event` on
 *      the clicked element (or an ancestor) and fires it as a gtag event.
 *      Lets server-rendered elements participate in tracking without
 *      opting the whole tree into client components.
 *
 * `anonymize_ip` is on; `ad_storage` and `ads_data_redaction` default to deny,
 * so the install stays close to the "measurement only, no ads" use case.
 */
export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA4_ID;
  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'granted'
});
gtag('set', 'ads_data_redaction', true);
gtag('js', new Date());
gtag('config', '${id}', { anonymize_ip: true });
document.addEventListener('click', function(e) {
  var t = e.target;
  if (!t || !t.closest) return;
  var el = t.closest('[data-analytics-event]');
  if (!el || !window.gtag) return;
  var name = el.getAttribute('data-analytics-event');
  if (name) window.gtag('event', name);
}, { capture: true });
`}
      </Script>
    </>
  );
}
