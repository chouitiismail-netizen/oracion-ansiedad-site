'use client';

import { useState, useMemo, useId } from 'react';
import Hero from './Hero';
import PrayerCard from './PrayerCard';
import type { PageData } from '../lib/content';
import { START_HERE_SLUGS, FEATURED_SLUGS, PRIMARY_PRAYER_SLUG } from '../lib/config';

interface HomeClientProps {
  allPages: PageData[];
}

export default function HomeClient({ allPages }: HomeClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const searchId = useId();
  const categoryId = useId();

  // Filter spiritual pages only
  const spiritualPages = useMemo(() => allPages, [allPages]);

  const categories = useMemo(() => {
    const cats = new Set<string>();
    spiritualPages.forEach(p => cats.add(p.category));
    return Array.from(cats).sort();
  }, [spiritualPages]);

  // Build curated sections
  const startHerePages = useMemo(() => {
    return START_HERE_SLUGS.map(slug => spiritualPages.find(p => p.slug === slug)).filter(Boolean) as PageData[];
  }, [spiritualPages]);

  const featuredPages = useMemo(() => {
    const featured = FEATURED_SLUGS.map(slug => spiritualPages.find(p => p.slug === slug)).filter(Boolean) as PageData[];
    const startSlugs = new Set(startHerePages.map(p => p.slug));
    return featured.filter(p => !startSlugs.has(p.slug));
  }, [spiritualPages, startHerePages]);

  const primaryPrayer = useMemo(() => {
    return spiritualPages.find(p => p.slug === PRIMARY_PRAYER_SLUG);
  }, [spiritualPages]);

  // Filtered pages
  const filteredPages = useMemo(() => {
    let pages = spiritualPages;

    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      pages = pages.filter(p =>
        p.title.toLowerCase().includes(lowerQuery) ||
        p.metaDescription.toLowerCase().includes(lowerQuery) ||
        p.keywords.some(k => k.toLowerCase().includes(lowerQuery))
      );
    }

    if (selectedCategory !== 'all') {
      pages = pages.filter(p => p.category === selectedCategory);
    }

    // Remove curated pages when not filtering
    if (!searchQuery && selectedCategory === 'all') {
      const curatedSlugs = new Set([...START_HERE_SLUGS, ...FEATURED_SLUGS, PRIMARY_PRAYER_SLUG]);
      return pages.filter(p => !curatedSlugs.has(p.slug));
    }

    return pages;
  }, [searchQuery, selectedCategory, spiritualPages]);

  const capitalizeFirst = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        title="Oraciones para la ansiedad"
        subtitle="Oraciones y reflexiones originales para calmar la mente, soltar preocupaciones y descansar con fe"
        ctaText="Comenzar a rezar"
        ctaHref={primaryPrayer ? `/${primaryPrayer.slug}` : '/oraciones-para-la-ansiedad'}
      />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-16">
        {/* Comienza Aquí Section */}
        {!searchQuery && startHerePages.length > 0 && (
          <section aria-labelledby="start-here-heading">
            <header className="mb-8">
              <h2
                id="start-here-heading"
                className="text-2xl md:text-3xl font-bold text-[var(--foreground)] mb-2"
              >
                Comienza aquí
              </h2>
              <p className="text-[var(--muted)]">
                Las oraciones esenciales para calmar la ansiedad y encontrar paz
              </p>
            </header>
            <ul
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              role="list"
              aria-label="Oraciones para comenzar"
            >
              {startHerePages.map((page) => (
                <li key={page.slug}>
                  <PrayerCard page={page} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Destacadas Section */}
        {!searchQuery && featuredPages.length > 0 && (
          <section aria-labelledby="featured-heading">
            <header className="mb-8">
              <h2
                id="featured-heading"
                className="text-2xl md:text-3xl font-bold text-[var(--foreground)] mb-2"
              >
                Destacadas
              </h2>
              <p className="text-[var(--muted)]">
                Oraciones para situaciones específicas que generan ansiedad
              </p>
            </header>
            <ul
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              role="list"
              aria-label="Oraciones destacadas"
            >
              {featuredPages.map((page) => (
                <li key={page.slug}>
                  <PrayerCard page={page} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Search and Filter Section */}
        <section aria-labelledby="all-prayers-heading">
          <header className="mb-8">
            <h2
              id="all-prayers-heading"
              className="text-2xl md:text-3xl font-bold text-[var(--foreground)] mb-6"
            >
              {searchQuery || selectedCategory !== 'all' ? 'Resultados de búsqueda' : 'Todas las oraciones'}
            </h2>

            {/* Search Input */}
            <div className="mb-4">
              <label htmlFor={searchId} className="sr-only">
                Buscar oraciones
              </label>
              <div className="relative">
                <svg
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  id={searchId}
                  type="search"
                  placeholder="Buscar oraciones por tema, palabra clave..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full max-w-2xl pl-12 pr-4 py-3 bg-[var(--card)] border border-[var(--border)] rounded-xl text-[var(--foreground)] placeholder:text-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
                  aria-describedby={`${searchId}-description`}
                />
              </div>
              <p id={`${searchId}-description`} className="sr-only">
                Escribe para buscar oraciones por título, descripción o palabras clave
              </p>
            </div>

            {/* Category Chips */}
            {categories.length > 1 && (
              <div role="group" aria-labelledby={categoryId} className="flex flex-wrap gap-2">
                <span id={categoryId} className="sr-only">
                  Filtrar por categoría
                </span>
                <button
                  onClick={() => setSelectedCategory('all')}
                  aria-pressed={selectedCategory === 'all'}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 ${
                    selectedCategory === 'all'
                      ? 'bg-[var(--accent)] text-white'
                      : 'bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--accent)]'
                  }`}
                >
                  Todas
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={selectedCategory === cat}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 ${
                      selectedCategory === cat
                        ? 'bg-[var(--accent)] text-white'
                        : 'bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--accent)]'
                    }`}
                  >
                    {capitalizeFirst(cat)}
                  </button>
                ))}
              </div>
            )}
          </header>

          {/* Results Count */}
          {(searchQuery || selectedCategory !== 'all') && (
            <p
              className="text-sm text-[var(--muted)] mb-6"
              role="status"
              aria-live="polite"
            >
              {filteredPages.length} {filteredPages.length === 1 ? 'resultado encontrado' : 'resultados encontrados'}
            </p>
          )}

          {/* Prayer Grid */}
          {filteredPages.length > 0 ? (
            <ul
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              role="list"
              aria-label="Lista de oraciones"
            >
              {filteredPages.map((page) => (
                <li key={page.slug}>
                  <PrayerCard page={page} />
                </li>
              ))}
            </ul>
          ) : (
            <div
              className="text-center py-12 bg-[var(--card)] border border-[var(--border)] rounded-xl"
              role="status"
            >
              <p className="text-[var(--muted)] text-lg">
                No se encontraron oraciones que coincidan con tu búsqueda
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="mt-4 text-[var(--accent)] hover:text-[var(--accent-dark)] font-medium focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 rounded-md px-3 py-1"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
