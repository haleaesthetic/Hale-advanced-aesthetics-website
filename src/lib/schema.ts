// Centralized JSON-LD schema generation for HALE Advanced Aesthetics.
// Policy (project-specific): Homepage -> LocalBusiness only. Service pages ->
// Service + FAQPage + BreadcrumbList. Location (service-area) pages -> FAQPage +
// BreadcrumbList. All other pages -> none. pageSchema() is called once from
// BaseLayout with the current URL path, so each page type emits exactly its
// allowed entities and nothing is duplicated. All values are verified business
// facts from src/data/site.ts and the site's map embeds.
import { mapLink, phoneHref, instagram, tiktok, facebook } from '../data/site';

export const SITE = 'https://haleadvancedaestheticlv.com';
const LOCALBUSINESS_ID = `${SITE}/#localbusiness`;
const BUSINESS_NAME = 'HALE Advanced Aesthetics - Med Spa & Skin Care Clinic';
const telephone = phoneHref.replace('tel:', ''); // +17252344069

interface Faq { q: string; a: string }
interface Crumb { name: string; url: string }

const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: '9691 Trailwood Dr Ste 109',
  addressLocality: 'Las Vegas',
  addressRegion: 'NV',
  postalCode: '89134',
  addressCountry: 'US',
};

// Verified service areas (each has a live /service-areas/<slug>/ page).
const SERVICE_AREAS = [
  'Summerlin', 'Summerlin South', 'Downtown Summerlin', 'The Trails', 'The Lakes',
  'The Ridges', 'Peccole Ranch', 'Centennial Hills', 'Spring Valley', 'Lone Mountain',
  'Providence', 'Skye Canyon', 'Blue Diamond', 'North Las Vegas', 'Downtown Las Vegas',
];
const areaServed = SERVICE_AREAS.map((name) => ({ '@type': 'Place', name }));

// Service metadata (verified from each service page). Keyed by URL slug.
const SERVICE_META: Record<string, { name: string; serviceType: string; description: string; image: string }> = {
  'signature-facial': { name: 'HALE Signature Facial', serviceType: 'Signature Facial', description: 'A personalized luxury facial that cleanses, exfoliates, and hydrates to improve glow, texture, and overall skin health.', image: '/photos/service-glow.png' },
  'acne-treatment': { name: 'HALE Acne Treatment', serviceType: 'Acne Treatment', description: 'A corrective acne treatment that deeply cleanses pores, reduces congestion, calms inflammation, and improves skin clarity.', image: '/photos/service-acne.png' },
  'age-defying': { name: 'HALE Age-Defying Facial', serviceType: 'Age-Defying Facial', description: 'An advanced anti-aging facial focused on hydration, firmness, texture, and the visible signs of aging.', image: '/photos/service-age-defying.png' },
  'microneedling': { name: 'Advanced Microneedling', serviceType: 'Microneedling', description: 'A collagen-stimulating microneedling treatment for acne scars, enlarged pores, fine lines, and uneven texture.', image: '/photos/service-microneedling.png' },
  'microchanneling': { name: 'Procell Microchanneling', serviceType: 'Microchanneling', description: 'A next-generation Procell microchanneling treatment that boosts collagen to improve texture, firmness, and acne scars with minimal downtime.', image: '/photos/service-procell.jpeg' },
  'chemical-peel': { name: 'Advanced Chemical Peel', serviceType: 'Chemical Peel', description: 'A customized professional chemical peel that targets pigmentation, acne, and uneven texture for clearer, brighter-looking skin.', image: '/photos/service-chemical-peel.png' },
  'mens-facial': { name: "Men's Corrective Facial", serviceType: "Men's Facial", description: "A results-driven facial for men's skin concerns, including congestion, razor irritation, ingrown hairs, and texture.", image: '/photos/service-mens.png' },
  'back-treatment': { name: 'Back Clarifying Treatment', serviceType: 'Back Treatment', description: 'A corrective back treatment that deeply cleanses and exfoliates to improve back acne, congestion, texture, and post-acne marks.', image: '/photos/service-back.png' },
  'silhouette-contour': { name: 'Silhouette Contour', serviceType: 'Silhouette Contour', description: 'A non-invasive body contouring treatment using ultrasonic cavitation to target stubborn areas and smooth skin texture.', image: '/photos/service-body-cavitation.jpeg' },
  'kp-skin-treatment': { name: 'KP Skin Treatment', serviceType: 'Keratosis Pilaris Skin Care', description: 'A gentle, personalized, consultation-led approach to rough, bumpy, keratosis-pilaris-prone skin.', image: '/photos/relaxing-spa-arm-treatment.png' },
  'rosacea-skin-care': { name: 'Rosacea Skin Care', serviceType: 'Rosacea Skin Care', description: 'Gentle, personalized cosmetic skin care for sensitive, redness-prone skin, focused on comfort.', image: '/photos/soothing-green-facial-mask-treatment.png' },
};

function localBusiness() {
  return {
    '@context': 'https://schema.org',
    '@type': 'DaySpa',
    '@id': LOCALBUSINESS_ID,
    name: BUSINESS_NAME,
    url: `${SITE}/`,
    image: `${SITE}/photos/hero-treatment.png`,
    logo: `${SITE}/photos/logo.png`,
    telephone,
    description: 'HALE Advanced Aesthetics is a luxury corrective skincare studio and med spa in Summerlin, Las Vegas, offering personalized facials, acne treatment, age-defying facials, microneedling, microchanneling, chemical peels, and body contouring.',
    address: postalAddress,
    geo: { '@type': 'GeoCoordinates', latitude: 36.190835, longitude: -115.3074183 },
    hasMap: mapLink,
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:30', closes: '19:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '10:30', closes: '18:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '11:00', closes: '17:00' },
    ],
    areaServed,
    sameAs: [instagram, tiktok, facebook],
    priceRange: '$$',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Skincare & Aesthetic Services',
      itemListElement: Object.entries(SERVICE_META).map(([slug, m]) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: m.name, url: `${SITE}/services/${slug}/` },
      })),
    },
  };
}

function serviceEntity(slug: string, m: { name: string; serviceType: string; description: string; image: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE}/services/${slug}/#service`,
    name: m.name,
    serviceType: m.serviceType,
    description: m.description,
    url: `${SITE}/services/${slug}/`,
    image: `${SITE}${m.image}`,
    provider: { '@id': LOCALBUSINESS_ID },
    areaServed,
  };
}

function faqPage(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

function breadcrumb(items: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

// Best Open Graph / social-sharing image for a page: the service-specific hero on
// service pages, otherwise the branded HALE studio photo. Both resolve to real
// assets in public/photos. Used by BaseLayout for og:image and twitter:image.
export function ogImagePath(pathname: string): string {
  const svc = pathname.match(/^\/services\/([^/]+)\/$/);
  if (svc && SERVICE_META[svc[1]]) return SERVICE_META[svc[1]].image;
  return '/photos/hero-treatment.png';
}

// Returns the JSON-LD entities allowed for the given page path. Called once from
// BaseLayout; returns [] for any page outside the three approved categories.
export function pageSchema(pathname: string, opts: { faqs?: Faq[]; name?: string } = {}) {
  const entities: object[] = [];
  if (pathname === '/') {
    entities.push(localBusiness());
    return entities;
  }
  const svc = pathname.match(/^\/services\/([^/]+)\/$/);
  if (svc) {
    const slug = svc[1];
    const m = SERVICE_META[slug];
    if (m) entities.push(serviceEntity(slug, m));
    if (opts.faqs && opts.faqs.length) entities.push(faqPage(opts.faqs));
    entities.push(breadcrumb([
      { name: 'Home', url: `${SITE}/` },
      { name: 'Services', url: `${SITE}/services/` },
      { name: m ? m.name : (opts.name || slug), url: `${SITE}${pathname}` },
    ]));
    return entities;
  }
  const loc = pathname.match(/^\/service-areas\/([^/]+)\/$/);
  if (loc) {
    const slug = loc[1];
    if (opts.faqs && opts.faqs.length) entities.push(faqPage(opts.faqs));
    entities.push(breadcrumb([
      { name: 'Home', url: `${SITE}/` },
      { name: 'Service Areas', url: `${SITE}/service-areas/` },
      { name: opts.name || slug, url: `${SITE}${pathname}` },
    ]));
    return entities;
  }
  return entities; // all other pages: no schema
}
