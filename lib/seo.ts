import type { Metadata } from 'next';
import type { PageData } from './content';

// Site configuration
export const SITE_CONFIG = {
  name: 'Oraciones para la ansiedad',
  shortName: 'Oraciones Ansiedad',
  description: 'Oraciones y reflexiones originales para calmar la mente, soltar preocupaciones y descansar con fe.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://REPLACE_AFTER_VERCEL.vercel.app',
  locale: 'es_ES',
  language: 'es',
  themeColor: '#d17b27',
  backgroundColor: '#f7f7f6',
  author: 'Oraciones para la ansiedad',
  mainBrandUrl: 'https://www.jesuscontigo.org/',
  twitterHandle: '@jesuscontigo',
};

// Default OG image dimensions
export const OG_IMAGE = {
  url: `${SITE_CONFIG.url}/og-image.png`,
  width: 1200,
  height: 630,
  alt: 'Oraciones para la ansiedad - Encuentra paz interior con fe',
};

// Generate base metadata for the site
export function generateSiteMetadata(): Metadata {
  return {
    metadataBase: new URL(SITE_CONFIG.url),
    title: {
      default: `${SITE_CONFIG.name} - Calma tu mente con fe`,
      template: `%s | ${SITE_CONFIG.name}`,
    },
    description: SITE_CONFIG.description,
    keywords: [
      'oraciones para la ansiedad',
      'oraciones católicas',
      'calmar ansiedad',
      'paz interior',
      'reflexiones espirituales',
      'oraciones para la calma',
      'fe y ansiedad',
      'meditación cristiana',
    ],
    authors: [{ name: SITE_CONFIG.author }],
    creator: SITE_CONFIG.author,
    publisher: SITE_CONFIG.author,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    openGraph: {
      type: 'website',
      locale: SITE_CONFIG.locale,
      url: SITE_CONFIG.url,
      siteName: SITE_CONFIG.name,
      title: SITE_CONFIG.name,
      description: SITE_CONFIG.description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: SITE_CONFIG.name,
      description: SITE_CONFIG.description,
      images: [OG_IMAGE.url],
      creator: SITE_CONFIG.twitterHandle,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: SITE_CONFIG.url,
    },
    verification: {
      // Add verification codes when available
      // google: 'your-google-verification-code',
    },
    category: 'religion',
  };
}

// Generate metadata for a prayer/article page
export function generatePageMetadata(page: PageData): Metadata {
  const url = `${SITE_CONFIG.url}/${page.slug}`;
  const title = page.metaTitle || page.title;
  const description = page.metaDescription;

  return {
    title,
    description,
    keywords: page.keywords,
    authors: [{ name: SITE_CONFIG.author }],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'article',
      locale: SITE_CONFIG.locale,
      url,
      siteName: SITE_CONFIG.name,
      title,
      description,
      images: [OG_IMAGE],
      publishedTime: page.publishedAt,
      modifiedTime: page.updatedAt,
      authors: [SITE_CONFIG.author],
      section: page.category,
      tags: page.keywords,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE.url],
      creator: SITE_CONFIG.twitterHandle,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

// Generate metadata for legal pages (noindex for some if desired, but we'll keep index)
export function generateLegalPageMetadata(page: PageData): Metadata {
  const url = `${SITE_CONFIG.url}/${page.slug}`;
  const title = page.metaTitle || page.title;
  const description = page.metaDescription;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'website',
      locale: SITE_CONFIG.locale,
      url,
      siteName: SITE_CONFIG.name,
      title,
      description,
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

// JSON-LD Schema Types
export interface WebSiteSchema {
  '@context': string;
  '@type': string;
  name: string;
  alternateName?: string;
  url: string;
  description: string;
  inLanguage: string;
  potentialAction?: {
    '@type': string;
    target: {
      '@type': string;
      urlTemplate: string;
    };
    'query-input': string;
  };
}

export interface OrganizationSchema {
  '@context': string;
  '@type': string;
  name: string;
  url: string;
  logo?: string;
  sameAs?: string[];
  description: string;
}

export interface BreadcrumbSchema {
  '@context': string;
  '@type': string;
  itemListElement: {
    '@type': string;
    position: number;
    name: string;
    item?: string;
  }[];
}

export interface ArticleSchema {
  '@context': string;
  '@type': string;
  headline: string;
  description: string;
  image?: string;
  datePublished: string;
  dateModified: string;
  author: {
    '@type': string;
    name: string;
    url?: string;
  };
  publisher: {
    '@type': string;
    name: string;
    url: string;
    logo?: {
      '@type': string;
      url: string;
    };
  };
  mainEntityOfPage: {
    '@type': string;
    '@id': string;
  };
  inLanguage: string;
  keywords?: string;
  articleSection?: string;
}

export interface FAQSchema {
  '@context': string;
  '@type': string;
  mainEntity: {
    '@type': string;
    name: string;
    acceptedAnswer: {
      '@type': string;
      text: string;
    };
  }[];
}

// Generate WebSite schema
export function generateWebSiteSchema(): WebSiteSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.shortName,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    inLanguage: SITE_CONFIG.language,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_CONFIG.url}/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

// Generate Organization schema
export function generateOrganizationSchema(): OrganizationSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/icon-512.png`,
    sameAs: [SITE_CONFIG.mainBrandUrl],
    description: SITE_CONFIG.description,
  };
}

// Generate Breadcrumb schema
export function generateBreadcrumbSchema(
  items: { name: string; url?: string }[]
): BreadcrumbSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.url && { item: item.url }),
    })),
  };
}

// Generate Article schema for prayer pages
export function generateArticleSchema(page: PageData): ArticleSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: page.title,
    description: page.metaDescription,
    image: OG_IMAGE.url,
    datePublished: page.publishedAt,
    dateModified: page.updatedAt,
    author: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.url}/icon-512.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_CONFIG.url}/${page.slug}`,
    },
    inLanguage: SITE_CONFIG.language,
    keywords: page.keywords.join(', '),
    articleSection: page.category,
  };
}

// Generate FAQ schema from content
export function generateFAQSchema(
  faqs: { question: string; answer: string }[]
): FAQSchema {
  return {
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
}

// Parse FAQ content from MDX
export function parseFAQsFromContent(content: string): { question: string; answer: string }[] {
  const faqs: { question: string; answer: string }[] = [];
  const lines = content.split('\n');
  let inFAQSection = false;
  let currentQuestion = '';
  let currentAnswer = '';

  for (const line of lines) {
    const trimmed = line.trim();

    // Detect FAQ section
    if (trimmed.toLowerCase().includes('preguntas frecuentes')) {
      inFAQSection = true;
      continue;
    }

    // Exit FAQ section on new heading
    if (inFAQSection && trimmed.startsWith('## ') && !trimmed.toLowerCase().includes('preguntas')) {
      inFAQSection = false;
      if (currentQuestion && currentAnswer) {
        faqs.push({ question: currentQuestion, answer: currentAnswer.trim() });
      }
      continue;
    }

    if (inFAQSection) {
      // Detect question (bold text starting with **)
      const questionMatch = trimmed.match(/^\*\*(.+?)\*\*$/);
      if (questionMatch) {
        // Save previous Q&A
        if (currentQuestion && currentAnswer) {
          faqs.push({ question: currentQuestion, answer: currentAnswer.trim() });
        }
        currentQuestion = questionMatch[1].replace(/^\u00bf/, '').replace(/\?$/, '') + '?';
        currentAnswer = '';
      } else if (currentQuestion && trimmed) {
        // Accumulate answer
        currentAnswer += (currentAnswer ? ' ' : '') + trimmed;
      }
    }
  }

  // Don't forget the last Q&A
  if (currentQuestion && currentAnswer) {
    faqs.push({ question: currentQuestion, answer: currentAnswer.trim() });
  }

  return faqs;
}

// JSON-LD script generator component helper
export function jsonLdScript(schema: object): string {
  return JSON.stringify(schema);
}
