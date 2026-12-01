export const bookingUrl =
  'https://book.squareup.com/appointments/xmuneycntbkxiy/location/LBR752NV5QEFB/services';

export const phoneDisplay = '(725) 234-4069';
export const phoneHref = 'tel:+17252344069';
export const addressLine1 = '9691 Trailwood Dr Ste 109';
export const addressLine2 = 'Las Vegas, NV 89134';
export const hoursWeek = 'Mon–Fri 9:30AM–7PM · Sat 10:30AM–6PM';
export const hoursSunday = 'Sun 11AM–5PM';

export const googleReviews = 'https://share.google/adJQlNMf8yMIhBiaS';
export const giftCardUrl = 'https://app.squareup.com/gift/ML4M0AE0A2200/order';
export const cherryUrl =
  'https://pay.withcherry.com/hale-advanced-aesthetics?utm_source=merchant&utm_medium=qr_code_flyer&utm_campaign=v1';

export const instagram = 'https://www.instagram.com/haleadvancedaesthetics/';
export const tiktok = 'https://www.tiktok.com/@haleadvancedaesthetics';
export const facebook = 'https://web.facebook.com/profile.php?id=61577206850131';

export const mapLink = 'https://maps.app.goo.gl/WNZWi1p6BByv6Nq7A';
export const mapEmbed =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3221.8!2d-115.310007!3d36.190835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c8bfe4f8f8927f%3A0x96d795de23947bb!2sHale%20advanced%20aesthetics!5e0!3m2!1sen!2sus!4v1732300000000!5m2!1sen!2sus';

export const serviceLinks = [
  { href: '/services/signature-facial/', label: 'Signature Facial' },
  { href: '/services/acne-treatment/', label: 'Acne Treatment' },
  { href: '/services/age-defying/', label: 'Age-Defying Facial' },
  { href: '/services/microneedling/', label: 'Microneedling' },
  { href: '/services/microchanneling/', label: 'Microchanneling' },
  { href: '/services/chemical-peel/', label: 'Chemical Peel' },
  { href: '/services/mens-facial/', label: "Men's Facial" },
  { href: '/services/back-treatment/', label: 'Back Treatment' },
  { href: '/services/silhouette-contour/', label: 'Silhouette Contour' },
  { href: '/services/kp-skin-treatment/', label: 'KP Skin Treatment' },
  { href: '/services/rosacea-skin-care/', label: 'Rosacea Skin Care' },
];

export const serviceAreaLinks = [
  { href: '/service-areas/summerlin/', label: 'Summerlin' },
  { href: '/service-areas/summerlin-south/', label: 'Summerlin South' },
  { href: '/service-areas/downtown-summerlin/', label: 'Downtown Summerlin' },
  { href: '/service-areas/the-trails/', label: 'The Trails' },
  { href: '/service-areas/the-lakes/', label: 'The Lakes' },
  { href: '/service-areas/the-ridges/', label: 'The Ridges' },
  { href: '/service-areas/peccole-ranch/', label: 'Peccole Ranch' },
  { href: '/service-areas/centennial-hills/', label: 'Centennial Hills' },
  { href: '/service-areas/spring-valley/', label: 'Spring Valley' },
  { href: '/service-areas/lone-mountain/', label: 'Lone Mountain' },
  { href: '/service-areas/providence/', label: 'Providence' },
  { href: '/service-areas/skye-canyon/', label: 'Skye Canyon' },
  { href: '/service-areas/blue-diamond/', label: 'Blue Diamond' },
  { href: '/service-areas/north-las-vegas/', label: 'North Las Vegas' },
  { href: '/service-areas/downtown-las-vegas/', label: 'Downtown Las Vegas' },
];

export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/services/', label: 'Services', children: serviceLinks },
  { href: '/results/', label: 'Results' },
  { href: '/about/', label: 'About' },
  { href: '/service-areas/', label: 'Service Areas', children: serviceAreaLinks, wide: true },
  { href: '/blog/', label: 'Blog' },
  { href: '/contact/', label: 'Contact' },
];
