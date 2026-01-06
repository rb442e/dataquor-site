// Analytics utility functions
// Replace with your actual analytics implementation

type EventName =
  | "page_view"
  | "cta_click"
  | "form_submit"
  | "form_error"
  | "tool_view"
  | "case_study_view"
  | "blog_view";

interface EventProperties {
  [key: string]: string | number | boolean | undefined;
}

/**
 * Track a custom event
 */
export function trackEvent(name: EventName, properties?: EventProperties) {
  // Google Analytics 4
  if (typeof window !== "undefined" && "gtag" in window) {
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag("event", name, properties);
  }

  // Console log in development
  if (process.env.NODE_ENV === "development") {
    console.log("[Analytics]", name, properties);
  }
}

/**
 * Track a page view
 */
export function trackPageView(url: string, title?: string) {
  trackEvent("page_view", {
    page_path: url,
    page_title: title,
  });
}

/**
 * Track CTA clicks
 */
export function trackCTAClick(ctaName: string, location: string) {
  trackEvent("cta_click", {
    cta_name: ctaName,
    location,
  });
}

/**
 * Track form submissions
 */
export function trackFormSubmit(formName: string, success: boolean) {
  trackEvent(success ? "form_submit" : "form_error", {
    form_name: formName,
    success,
  });
}

/**
 * Initialize analytics
 * Call this in your root layout or _app
 */
export function initAnalytics() {
  // Add any initialization logic here
  // This could include:
  // - Setting up Google Analytics
  // - Initializing PostHog
  // - Setting up Segment
  // - etc.

  if (process.env.NODE_ENV === "development") {
    console.log("[Analytics] Initialized in development mode");
  }
}

