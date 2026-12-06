export type AnalyticsEvent =
  | "join_beta"
  | "beta_form_start"
  | "beta_form_error"
  | "download_app"
  | "contact_submit"
  | "view_demo"
  | "faq_open"
  | "hero_cta_click"
  | "cta_banner_click"
  | "demo_scenario_switch";

type Gtag = (command: "event", event: string, params?: Record<string, string | number | boolean>) => void;

/** Sends a custom event to GA4 when analytics is enabled (see components/seo/analytics.tsx). */
export function trackEvent(event: AnalyticsEvent, properties?: Record<string, string | number | boolean>) {
  if (process.env.NODE_ENV === "development") {
    console.info("[analytics]", event, properties ?? {});
  }
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  gtag?.("event", event, properties);
}
