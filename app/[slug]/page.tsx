import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllPages, getPageBySlug, getRelatedSpiritualPages } from '../../lib/content';
import Container from '../../components/ui/Container';
import Card from '../../components/ui/Card';
import JsonLd from '../../components/JsonLd';
import {
  generatePageMetadata,
  generateLegalPageMetadata,
  generateBreadcrumbSchema,
  generateArticleSchema,
  generateFAQSchema,
  parseFAQsFromContent,
  SITE_CONFIG,
} from '../../lib/seo';

export async function generateStaticParams() {
  return getAllPages().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getPageBySlug(slug);

  if (!page) {
    return {
      title: "Página no encontrada",
      description: "La página que buscas no existe.",
      robots: { index: false, follow: false },
    };
  }

  // Use different metadata generators for legal vs spiritual pages
  return page.category === 'legal'
    ? generateLegalPageMetadata(page)
    : generatePageMetadata(page);
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getPageBySlug(slug);

  if (!page) {
    notFound();
  }

  const isLegal = page.category === 'legal';
  const relatedPages = isLegal ? [] : getRelatedSpiritualPages(slug, page.category, 6);

  // Parse content sections
  const sections = parseContent(page.content);

  // Parse FAQs for structured data
  const faqs = parseFAQsFromContent(page.content);

  // Generate structured data
  const breadcrumbItems = isLegal
    ? [
        { name: 'Inicio', url: SITE_CONFIG.url },
        { name: page.title },
      ]
    : [
        { name: 'Inicio', url: SITE_CONFIG.url },
        { name: capitalizeFirst(page.category), url: `${SITE_CONFIG.url}/#${page.category}` },
        { name: page.title },
      ];

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbItems);
  const articleSchema = !isLegal ? generateArticleSchema(page) : null;
  const faqSchema = faqs.length > 0 ? generateFAQSchema(faqs) : null;

  const schemas = [breadcrumbSchema, articleSchema, faqSchema].filter(Boolean);

  return (
    <>
      {/* Structured Data */}
      <JsonLd data={schemas} />

      <article className="min-h-screen pb-8" itemScope itemType={isLegal ? "https://schema.org/WebPage" : "https://schema.org/Article"}>
        <Container maxWidth="md" className="pt-6 space-y-6">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Migas de pan"
            className="flex items-center gap-2 text-sm text-[var(--muted)]"
          >
            <Link
              href="/"
              className="hover:text-[var(--foreground)] transition-colors"
              aria-label="Volver al inicio"
            >
              Inicio
            </Link>
            {!isLegal && (
              <>
                <span aria-hidden="true">›</span>
                <span className="text-[var(--foreground)] capitalize">{page.category}</span>
              </>
            )}
            {isLegal && (
              <>
                <span aria-hidden="true">›</span>
                <span className="text-[var(--foreground)]">{page.title}</span>
              </>
            )}
          </nav>

          {/* Article Header */}
          <header>
            <Card>
              <div className="space-y-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="inline-flex items-center px-3 py-1 bg-[var(--accent)]/10 text-[var(--accent)] text-xs font-medium rounded-full"
                    aria-label={`Categoría: ${page.category}`}
                  >
                    {capitalizeFirst(page.category)}
                  </span>
                  {page.updatedAt && (
                    <time
                      dateTime={page.updatedAt}
                      className="text-xs text-[var(--muted)]"
                      itemProp="dateModified"
                    >
                      Actualizado: {formatDate(page.updatedAt)}
                    </time>
                  )}
                </div>
                <h1
                  className="text-2xl sm:text-3xl font-bold text-[var(--foreground)]"
                  itemProp="headline"
                >
                  {page.title}
                </h1>
                {page.metaDescription && (
                  <p
                    className="text-[var(--muted)] leading-relaxed"
                    itemProp="description"
                  >
                    {page.metaDescription}
                  </p>
                )}
                {/* Hidden metadata for schema */}
                <meta itemProp="datePublished" content={page.publishedAt} />
                <meta itemProp="inLanguage" content="es" />
              </div>
            </Card>
          </header>

          {/* Disclaimer for spiritual pages */}
          {!isLegal && (
            <aside
              className="bg-[var(--accent)]/5 border border-[var(--accent)]/20 rounded-xl p-4"
              role="note"
              aria-label="Aviso importante"
            >
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                <strong className="text-[var(--foreground)]">Nota:</strong> Este contenido espiritual es de naturaleza devocional y no sustituye el consejo de profesionales médicos, psicológicos o de salud mental.
              </p>
            </aside>
          )}

          {/* Content Sections */}
          <div className="prose-custom space-y-6" itemProp="articleBody">
            {sections.map((section, idx) => (
              <section key={`section-${idx}`} aria-labelledby={section.heading ? `heading-${idx}` : undefined}>
                <Card>
                  {section.heading && (
                    <h2 id={`heading-${idx}`} className="text-xl font-semibold mb-4">
                      {section.heading}
                    </h2>
                  )}
                  <div className="space-y-4 text-[var(--foreground)] leading-relaxed">
                    {section.paragraphs.map((para, pIdx) => (
                      <p
                        key={`para-${idx}-${pIdx}`}
                        dangerouslySetInnerHTML={{ __html: parseInlineFormatting(para) }}
                      />
                    ))}
                  </div>
                </Card>
              </section>
            ))}
          </div>

          {/* CTA to main brand */}
          {!isLegal && (
            <aside className="bg-gradient-to-r from-[var(--accent)]/10 to-[var(--accent)]/5 border border-[var(--accent)]/20 rounded-xl p-6 text-center">
              <p className="text-[var(--foreground)] mb-3">
                ¿Buscas más recursos espirituales para tu camino de fe?
              </p>
              <a
                href={SITE_CONFIG.mainBrandUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent)] text-white font-medium rounded-xl hover:bg-[var(--accent-dark)] transition-colors"
              >
                Visita Jesús Contigo
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </aside>
          )}

          {/* Related Articles - only for spiritual pages */}
          {!isLegal && relatedPages.length > 0 && (
            <aside aria-labelledby="related-heading" className="pt-4">
              <h2 id="related-heading" className="text-xl font-semibold mb-3">
                Continúa explorando
              </h2>
              <p className="text-sm text-[var(--muted)] mb-4">
                Otras oraciones que pueden ayudarte
              </p>
              <nav aria-label="Artículos relacionados">
                <ul className="space-y-3">
                  {relatedPages.map((related) => (
                    <li key={related.slug}>
                      <Card hover>
                        <Link
                          href={`/${related.slug}`}
                          className="block"
                          aria-label={`Leer: ${related.title}`}
                        >
                          <div className="flex items-start gap-3">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold mb-1 line-clamp-2 leading-snug">
                                {related.title}
                              </h3>
                              <p className="text-sm text-[var(--muted)] line-clamp-2">
                                {related.metaDescription}
                              </p>
                            </div>
                            <div className="flex-shrink-0" aria-hidden="true">
                              <svg className="w-5 h-5 text-[var(--muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </div>
                          </div>
                        </Link>
                      </Card>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          )}

          {/* Back to Home */}
          <nav className="pt-4" aria-label="Navegación de página">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Volver al inicio
            </Link>
          </nav>
        </Container>
      </article>
    </>
  );
}

function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return '';
  }
}

interface ContentSection {
  heading: string;
  paragraphs: string[];
}

function parseContent(content: string): ContentSection[] {
  const lines = content.trim().split('\n');
  const sections: ContentSection[] = [];
  let currentSection: ContentSection = { heading: '', paragraphs: [] };

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed.startsWith('## ')) {
      // Save previous section if it has content
      if (currentSection.paragraphs.length > 0) {
        sections.push(currentSection);
      }
      // Start new section
      currentSection = {
        heading: trimmed.replace('## ', ''),
        paragraphs: [],
      };
    } else if (trimmed.length > 0 && !trimmed.startsWith('#')) {
      // Add paragraph to current section
      currentSection.paragraphs.push(trimmed);
    }
  }

  // Add final section
  if (currentSection.paragraphs.length > 0) {
    sections.push(currentSection);
  }

  return sections;
}

function parseInlineFormatting(text: string): string {
  // Convert markdown links [text](url) to HTML
  let formatted = text.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2" class="text-[var(--accent)] hover:text-[var(--accent-dark)] underline" target="_blank" rel="noopener noreferrer">$1</a>'
  );

  // Convert **text** to <strong>
  formatted = formatted.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  // Convert *text* to <em>
  formatted = formatted.replace(/\*(.+?)\*/g, '<em>$1</em>');

  return formatted;
}
