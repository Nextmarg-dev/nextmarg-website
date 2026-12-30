// Business details used across the site. Fill in the empty values before launch.
export const site = {
  name: 'Nextmarg',
  url: 'https://nextmarg.com',
  tagline: 'Your next step in digital.',
  headline: 'Big-brand digital experience, sized for growing businesses.',
  subline: 'Measured on enquiries, not likes.',
  description:
    'Nextmarg is a founder-led digital agency in Bengaluru. Websites, apps, SEO and AI search (AEO, GEO, AIO), performance marketing, CRM and analytics for growing businesses, with every lead tracked.',
  founder: 'Preetham Ram',
  founderBio:
    'Digital program manager with 15+ years of experience delivering web, performance marketing, SEO and social media programs for global technology, IT and consumer brands.',
  // Languages we can talk to clients in (schema contactPoint).
  languages: ['English', 'Kannada', 'Hindi'],
  email: 'hello@nextmarg.com',
  phone: '+91 86187 61913',
  phoneHref: '+918618761913',
  // WhatsApp number in international format without "+" or spaces.
  whatsapp: '918618761913',
  whatsappText: "Hi, I'd like a Digital Health Score for my business.",
  city: 'Bengaluru',
  region: 'Karnataka',
  country: 'IN',
  // Street address and PIN code, if you want them shown. Leave empty to show the city only.
  streetAddress: '',
  postalCode: '',
  hours: 'Monday to Saturday, 10am to 7pm IST',
  // Profiles that confirm this is the same business (used in schema "sameAs").
  linkedinCompany: 'https://www.linkedin.com/company/nextmarg',
  linkedinFounder: '',
  instagram: 'https://www.instagram.com/nextmarg.digital/',
  x: '',
  googleBusinessProfile: 'https://g.page/r/CTOUfwWm807WEBM',
  // Direct "write a review" link for the Google Business Profile, to share with happy clients.
  googleReviewUrl: 'https://g.page/r/CTOUfwWm807WEBM/review',
  // Google Tag Manager container ID, e.g. "GTM-ABC1234". Leave empty until it exists.
  gtmId: 'GTM-K3K3CTRM',
  // Web3Forms access key (free at web3forms.com). Forms send to hello@nextmarg.com once set.
  web3formsKey: '1fa8491b-e63b-4d9e-a82f-4b1e66d0f175',
  // Booking page link (Zoho Bookings or Google Calendar). Leave empty to hide the button.
  bookingUrl: '',
};

export const whatsappLinkFor = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const whatsappLink = whatsappLinkFor(site.whatsappText);
