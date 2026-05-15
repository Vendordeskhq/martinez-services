/**
 * ─────────────────────────────────────────────────────────────────────────────
 * CLIENT DATA
 * ─────────────────────────────────────────────────────────────────────────────
 * Business-specific copy: name, phone, email, address, socials.
 * Imported by Header, Footer, Contact page, and Head/SEO components.
 *
 * No component should hardcode a business name or phone number —
 * everything comes from this file or brand.ts.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const client = {
  name: 'Martinez Services AC',
  email: 'angel@martinezservicesas.com',
  phoneForTel: '817-902-4033',
  phoneFormatted: '(817) 902-4033',
  /** Business / contractor license number. Displayed in the header and footer
   *  as a trust signal. Set to an empty string to hide it. */
  license: 'Lic# 123456',
  address: {
    lineOne: 'Serving the entire DFW metroplex',
    lineTwo: 'Dallas – Fort Worth, TX',
    city: 'Dallas',
    state: 'TX',
    zip: '75014',
    country: 'US',
    mapLink: 'https://maps.app.goo.gl/XwaL7TmQBjZiAPQY8',
  },
  socials: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    google: 'https://www.google.com/maps',
  },
  domain: 'https:martinezservicesac.com',
} as const;

export type Client = typeof client;
