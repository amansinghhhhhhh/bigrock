type MetaPixel = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: MetaPixel;
  }
}

export function trackMetaLead(): void {
  if (typeof window === "undefined") return;
  window.fbq?.("track", "Lead");
}

export function trackMetaPageView(): void {
  if (typeof window === "undefined") return;
  window.fbq?.("track", "PageView");
}
