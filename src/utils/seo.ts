import { BUSINESS, IMAGES, type RoomCategory } from '../data/siteData';

export const HOMEPAGE_SEO = {
  title: 'Ganesha Sadan | Family & Pilgrim Room Booking',
  description:
    'Ganesha Sadan offers room accommodation options for families, pilgrims and group travellers. Explore Standard, Deluxe AC, Premium, Family Suite and Group Stay rooms. Enquire on WhatsApp for availability and booking.',
  canonical: `${BUSINESS.websiteUrl}/`,
  ogImage: `${BUSINESS.websiteUrl}${IMAGES.propertyExterior}`,
} as const;

function upsertMetaTag(
  selector: string,
  attributes: Record<string, string>,
  content: string
): void {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    Object.entries(attributes).forEach(([key, value]) => {
      tag!.setAttribute(key, value);
    });
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function setRouteJsonLd(payload: Record<string, unknown> | null): void {
  const existing = document.head.querySelector('script[data-seo-route="true"]');
  if (!payload) {
    existing?.remove();
    return;
  }
  const script = existing ?? document.createElement('script');
  script.setAttribute('type', 'application/ld+json');
  script.setAttribute('data-seo-route', 'true');
  script.textContent = JSON.stringify(payload);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export function applyHomepageSeo(): void {
  document.title = HOMEPAGE_SEO.title;
  upsertMetaTag('meta[name="description"]', { name: 'description' }, HOMEPAGE_SEO.description);
  upsertMetaTag('meta[name="robots"]', { name: 'robots' }, 'index, follow');
  upsertCanonical(HOMEPAGE_SEO.canonical);

  upsertMetaTag('meta[property="og:title"]', { property: 'og:title' }, HOMEPAGE_SEO.title);
  upsertMetaTag(
    'meta[property="og:description"]',
    { property: 'og:description' },
    HOMEPAGE_SEO.description
  );
  upsertMetaTag('meta[property="og:url"]', { property: 'og:url' }, HOMEPAGE_SEO.canonical);
  upsertMetaTag('meta[property="og:image"]', { property: 'og:image' }, HOMEPAGE_SEO.ogImage);

  upsertMetaTag('meta[name="twitter:title"]', { name: 'twitter:title' }, HOMEPAGE_SEO.title);
  upsertMetaTag(
    'meta[name="twitter:description"]',
    { name: 'twitter:description' },
    HOMEPAGE_SEO.description
  );
  upsertMetaTag('meta[name="twitter:image"]', { name: 'twitter:image' }, HOMEPAGE_SEO.ogImage);

  setRouteJsonLd(null);
}

export function applyRoomSeo(room: RoomCategory): void {
  const canonicalUrl = `${BUSINESS.websiteUrl}/rooms/${room.slug}`;
  const imageUrl = `${BUSINESS.websiteUrl}${room.image}`;

  document.title = room.seoTitle;
  upsertMetaTag('meta[name="description"]', { name: 'description' }, room.seoDescription);
  upsertMetaTag('meta[name="robots"]', { name: 'robots' }, 'index, follow');
  upsertCanonical(canonicalUrl);

  upsertMetaTag('meta[property="og:title"]', { property: 'og:title' }, room.seoTitle);
  upsertMetaTag(
    'meta[property="og:description"]',
    { property: 'og:description' },
    room.seoDescription
  );
  upsertMetaTag('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
  upsertMetaTag('meta[property="og:image"]', { property: 'og:image' }, imageUrl);

  upsertMetaTag('meta[name="twitter:title"]', { name: 'twitter:title' }, room.seoTitle);
  upsertMetaTag(
    'meta[name="twitter:description"]',
    { name: 'twitter:description' },
    room.seoDescription
  );
  upsertMetaTag('meta[name="twitter:image"]', { name: 'twitter:image' }, imageUrl);

  setRouteJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${BUSINESS.websiteUrl}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Accommodations',
            item: `${BUSINESS.websiteUrl}/#accommodations`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: room.name,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'HotelRoom',
        name: room.name,
        description: room.seoDescription,
        url: canonicalUrl,
        image: imageUrl,
        occupancy: {
          '@type': 'QuantitativeValue',
          maxValue: room.maxGuests,
        },
        containedInPlace: {
          '@id': `${BUSINESS.websiteUrl}/#lodging`,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: room.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  });
}
