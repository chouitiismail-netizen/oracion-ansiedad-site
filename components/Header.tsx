import Link from 'next/link';
import BrandBlock from './BrandBlock';
import { getLegalHrefMap } from '../lib/content';
import { SITE_CONFIG } from '../lib/seo';

export default function Header() {
  const legalHrefs = getLegalHrefMap();

  return (
    <header
      className="sticky top-0 z-50 bg-[var(--card)] border-b border-[var(--border)] shadow-sm"
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 gap-4">
          {/* Left: Brand Block */}
          <BrandBlock />

          {/* Right: Navigation + CTA */}
          <div className="flex items-center gap-4 md:gap-6">
            {/* Navigation Links - hidden on mobile, visible on tablet+ */}
            <nav
              className="hidden md:flex items-center gap-4"
              aria-label="Navegación principal"
              role="navigation"
            >
              <Link
                href="/"
                className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 rounded-md px-2 py-1"
              >
                Inicio
              </Link>
              {legalHrefs.avisoLegalHref && (
                <Link
                  href={legalHrefs.avisoLegalHref}
                  className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 rounded-md px-2 py-1"
                >
                  Aviso Legal
                </Link>
              )}
              {legalHrefs.privacidadHref && (
                <Link
                  href={legalHrefs.privacidadHref}
                  className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 rounded-md px-2 py-1"
                >
                  Privacidad
                </Link>
              )}
            </nav>

            {/* CTA Button - always visible */}
            <a
              href={SITE_CONFIG.mainBrandUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 md:px-5 md:py-2.5 bg-[var(--accent)] hover:bg-[var(--accent-dark)] text-white text-sm font-medium rounded-xl transition-all shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
              aria-label="Visitar Jesús Contigo (se abre en una nueva pestaña)"
            >
              <span>Jesús Contigo</span>
              <svg
                className="w-3.5 h-3.5 hidden sm:block"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
