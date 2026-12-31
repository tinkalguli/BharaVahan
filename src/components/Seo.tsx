import { faqItems } from '../data/faq'
import { siteConfig } from '../config/site'

export function Seo() {
  const structured = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: siteConfig.locale,
      },
      {
        '@type': 'CarRental',
        '@id': `${siteConfig.url}/#business`,
        name: siteConfig.legalName,
        url: siteConfig.url,
        telephone: siteConfig.phoneDisplay,
        email: siteConfig.email,
        description: siteConfig.description,
        image: `${siteConfig.url}/og-image.svg`,
        priceRange: '₹₹',
        address: {
          '@type': 'PostalAddress',
          streetAddress: siteConfig.address.streetAddress,
          addressLocality: siteConfig.address.addressLocality,
          addressRegion: siteConfig.address.addressRegion,
          postalCode: siteConfig.address.postalCode,
          addressCountry: siteConfig.address.addressCountry,
        },
        openingHours: 'Mo-Su 06:00-23:00',
        sameAs: [
          siteConfig.googleMapsPlaceUrl,
          ...(siteConfig.social.instagram ? [siteConfig.social.instagram] : []),
          ...(siteConfig.social.facebook ? [siteConfig.social.facebook] : []),
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteConfig.url}/#faq`,
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structured) }}
    />
  )
}