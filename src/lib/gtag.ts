/**
 * GA4 contact-click tracking.
 * Sends a `contact_click` event when someone uses an email, phone, WhatsApp
 * or booking link. Does nothing until the visitor has accepted cookies,
 * because gtag only exists after AnalyticsTag loads.
 */

// Declare gtag type for TypeScript
declare global {
  interface Window {
    dataLayer: Array<unknown>;
    gtag: (...args: unknown[]) => void;
  }
}

function contactMethod(href: string): string {
  if (href.startsWith("mailto:")) return "email";
  if (href.startsWith("tel:")) return "phone";
  if (href.includes("wa.me") || href.includes("whatsapp")) return "whatsapp";
  if (href.includes("calendly.com")) return "calendly";
  if (href.includes("youtube.com")) return "youtube";
  return "other";
}

export function trackContactClick(event?: { currentTarget?: EventTarget | null }): void {
  // Guard against SSR and wait for consent (gtag is only defined after Accept)
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  try {
    const target = event?.currentTarget;
    const href = target instanceof HTMLAnchorElement ? target.href : "";
    window.gtag("event", "contact_click", {
      method: contactMethod(href),
      link_url: href,
    });
  } catch (error) {
    // Silently fail if gtag is not ready
    console.debug("Contact tracking error:", error);
  }
}
