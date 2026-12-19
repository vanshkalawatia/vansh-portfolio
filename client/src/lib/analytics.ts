const GA_ID_PATTERN = /^G-[A-Z0-9]+$/;
const gaId = (import.meta.env.VITE_GOOGLE_ANALYTICS_ID ?? "").trim();
let analyticsInitialized = false;

function isAnalyticsAvailable(): boolean {
  return import.meta.env.PROD && GA_ID_PATTERN.test(gaId) && typeof window.gtag === "function";
}

export const initAnalytics = (): boolean => {
  if (!import.meta.env.PROD) return false;

  if (!GA_ID_PATTERN.test(gaId)) {
    console.warn("Google Analytics disabled: VITE_GOOGLE_ANALYTICS_ID is missing or invalid.");
    return false;
  }

  if (analyticsInitialized) return true;

  window.dataLayer ??= [];
  // CRITICAL: must push the Arguments object (official stub pattern), NOT a
  // real Array - gtag.js ignores Array entries and never initializes,
  // silently suppressing every hit.
  window.gtag ??= function () {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };

  const existingScript = document.querySelector<HTMLScriptElement>(
    `script[data-google-analytics-id="${gaId}"]`,
  );

  if (!existingScript) {
    const script = document.createElement("script");
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    script.async = true;
    script.dataset.googleAnalyticsId = gaId;
    document.head.appendChild(script);
  }

  window.gtag("js", new Date());
  window.gtag("config", gaId, { send_page_view: false });
  analyticsInitialized = true;
  return true;
};

export const trackEvent = (
  action: string,
  category: string,
  label?: string,
  value?: number,
) => {
  if (isAnalyticsAvailable()) {
    window.gtag?.("event", action, {
      event_category: category,
      event_label: label,
      value,
    });
  } else if (!import.meta.env.PROD) {
    console.log(`[Analytics] Event: ${action} | Category: ${category} | Label: ${label} | Value: ${value}`);
  }
};

export const trackPageView = (path: string) => {
  if (isAnalyticsAvailable()) {
    window.gtag?.("event", "page_view", {
      page_title: document.title,
      page_location: new URL(path, window.location.origin).href,
      page_path: path,
    });
  } else if (!import.meta.env.PROD) {
    console.log(`[Analytics] Page View: ${path}`);
  }
};

export const trackTiming = (name: string, value: number, label?: string) => {
  if (isAnalyticsAvailable()) {
    window.gtag?.("event", "timing_complete", {
      name,
      value,
      event_category: "Timing",
      event_label: label,
    });
  } else if (!import.meta.env.PROD) {
    console.log(`[Analytics] Timing: ${name} | ${value}ms | ${label}`);
  }
};
