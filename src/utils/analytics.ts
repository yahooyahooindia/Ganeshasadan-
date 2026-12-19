declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let gaInitialized = false;

function getMeasurementId(): string {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID;
  return typeof id === 'string' ? id.trim() : '';
}

export function initAnalytics(): void {
  if (gaInitialized || typeof window === 'undefined') {
    return;
  }
  const measurementId = getMeasurementId();
  if (!measurementId) {
    return;
  }

  gaInitialized = true;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    send_page_view: false,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

export function trackPageView(path: string, title: string): void {
  if (typeof window === 'undefined' || !window.gtag) {
    return;
  }
  window.gtag('event', 'page_view', {
    page_path: path,
    page_title: title,
    page_location: window.location.href,
  });
}

/**
 * Tracks a WhatsApp enquiry button click (explicitly NOT a confirmed booking/reservation).
 */
export function trackWhatsAppClick(source: string, roomName?: string): void {
  if (typeof window === 'undefined' || !window.gtag) {
    return;
  }
  window.gtag('event', 'whatsapp_enquiry_click', {
    event_category: 'enquiry',
    enquiry_source: source,
    room_category: roomName || 'general',
  });
}

/**
 * Tracks a Room Enquiry form submission opening WhatsApp (explicitly NOT a confirmed reservation).
 */
export function trackEnquiryFormSubmit(roomName: string, guests: string): void {
  if (typeof window === 'undefined' || !window.gtag) {
    return;
  }
  window.gtag('event', 'room_enquiry_form_submit', {
    event_category: 'enquiry',
    room_category: roomName || 'any_available',
    guest_count: guests,
  });
}

/**
 * Tracks direct telephone contact clicks.
 */
export function trackContactCallClick(source: string): void {
  if (typeof window === 'undefined' || !window.gtag) {
    return;
  }
  window.gtag('event', 'contact_call_click', {
    event_category: 'contact',
    contact_source: source,
  });
}
