import React from 'react';
import { SanityPost } from '../lib/sanity';

export function LocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'InsuranceAgency',
    '@id': 'https://karwairisks.com.my/#insuranceagency',
    name: 'Karwai Risk Consultancy PLT',
    alternateName: ['Karwai Risk Consultancy', 'Karwai Risks'],
    description:
      'Penang-based general insurance agent serving businesses and individuals across Malaysia: fire, liability, marine cargo, employee benefits, fleet, car, travel and home insurance. Appointed agent of GEGM, MSIG, Generali, Chubb and Etiqa (general insurance) and HLA and HLMT (life insurance and takaful).',
    url: 'https://karwairisks.com.my',
    telephone: '+6017-983 5873',
    email: ['karwairisks@gmail.com', 'yuming@wkwconsultancy.com'],
    image: 'https://karwairisks.com.my/og-image.png',
    logo: 'https://karwairisks.com.my/android-chrome-512x512.png',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Penang Island',
      addressRegion: 'Pulau Pinang',
      addressCountry: 'MY',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '5.4164',
      longitude: '100.3327',
    },
    areaServed: [
      {
        '@type': 'Country',
        name: 'Malaysia',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Penang',
      },
    ],
    priceRange: '$$',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:30',
        closes: '17:30',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'General Commercial Insurance Solutions',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Commercial Fire & Consequential Loss Insurance',
            description: 'Asset and building protection for factories, warehouses, and commercial premises against fire and business interruption.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Public & Products Liability Insurance',
            description: 'Comprehensive third-party legal liability coverage for manufacturers and business operators.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Contractors All Risk (CAR) & Engineering Insurance',
            description: 'Coverage for contract works, plant, machinery, and civil engineering projects.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Group Employee Benefits & Hospitalisation',
            description: 'Corporate medical, surgical, and group personal accident coverage for staff and workers.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Marine Cargo & Inland Transit Insurance',
            description: 'Protection for raw materials and finished goods during sea, air, and overland transportation.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Directors & Officers (D&O) Liability Insurance',
            description: 'Personal liability shield for company directors, managers, and board members.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Professional Indemnity Insurance',
            description: 'Legal protection against claims of professional negligence, errors, or omissions.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Trade Credit Insurance',
            description: 'Protection against buyer insolvency and protracted default on commercial accounts receivable.',
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ArticleSchema({ post }: { post: SanityPost }) {
  if (!post) return null;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://karwairisks.com.my/blog/${post.slug?.current || ''}`,
    },
    headline: post.title,
    description: post.excerpt || post.title,
    image: post.mainImage?.url ? [post.mainImage.url] : ['https://karwairisks.com.my/og-image.png'],
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      '@type': 'Person',
      name: post.author?.name || 'Karwai Risk Consultancy PLT',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Karwai Risk Consultancy PLT',
      logo: {
        '@type': 'ImageObject',
        url: 'https://karwairisks.com.my/android-chrome-512x512.png',
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
    />
  );
}

export function FAQPageSchema({ faqs }: { faqs: { question: string; answer: string }[] }) {
  if (!faqs || faqs.length === 0) return null;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  );
}
