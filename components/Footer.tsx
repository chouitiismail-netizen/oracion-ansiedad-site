import Link from 'next/link';
import Container from './ui/Container';
import { getLegalHrefMap } from '../lib/content';
import { SITE_CONFIG } from '../lib/seo';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const legalHrefs = getLegalHrefMap();

  return (
    <footer
      className="mt-16 py-12 bg-[var(--card)] border-t border-[var(--border)]"
      role="contentinfo"
      aria-label="Pie de página"
    >
      <Container>
        <div className="space-y-8">
          {/* Brand */}
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-2">
              <svg
                className="w-4 h-4 text-[var(--accent)]"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="M10 3.5a1.5 1.5 0 013 0V4a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-.5a1.5 1.5 0 000 3h.5a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-.5a1.5 1.5 0 00-3 0v.5a1 1 0 01-1 1H6a1 1 0 01-1-1v-3a1 1 0 00-1-1h-.5a1.5 1.5 0 010-3H4a1 1 0 001-1V6a1 1 0 011-1h3a1 1 0 001-1v-.5z" />
              </svg>
              <p className="text-base font-semibold text-[var(--foreground)] font-[var(--font-serif)]">
                {SITE_CONFIG.name}
              </p>
            </div>
            <p className="text-sm text-[var(--muted)] max-w-sm mx-auto">
              {SITE_CONFIG.description}
            </p>
          </div>

          {/* Navigation Links */}
          <nav
            className="flex flex-wrap items-center justify-center gap-4 text-sm"
            aria-label="Enlaces del pie de página"
          >
            <Link
              href="/"
              className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 rounded-md px-2 py-1"
            >
              Inicio
            </Link>
            {legalHrefs.avisoLegalHref && (
              <>
                <span className="text-[var(--border)]" aria-hidden="true">•</span>
                <Link
                  href={legalHrefs.avisoLegalHref}
                  className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 rounded-md px-2 py-1"
                >
                  Aviso Legal
                </Link>
              </>
            )}
            {legalHrefs.privacidadHref && (
              <>
                <span className="text-[var(--border)]" aria-hidden="true">•</span>
                <Link
                  href={legalHrefs.privacidadHref}
                  className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 rounded-md px-2 py-1"
                >
                  Política de Privacidad
                </Link>
              </>
            )}
            <span className="text-[var(--border)]" aria-hidden="true">•</span>
            <a
              href={SITE_CONFIG.mainBrandUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent)] hover:text-[var(--accent-dark)] font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 rounded-md px-2 py-1 inline-flex items-center gap-1"
              aria-label="Visitar Jesús Contigo (se abre en una nueva pestaña)"
            >
              Jesús Contigo
              <svg
                className="w-3 h-3"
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
          </nav>

          {/* Copyright */}
          <div className="text-center space-y-2">
            <p className="text-xs text-[var(--muted)]">
              © {currentYear} {SITE_CONFIG.name}. Contenido original.
            </p>
            <p className="text-xs text-[var(--muted)]">
              Este sitio no sustituye el consejo profesional de salud mental.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
