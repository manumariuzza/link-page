import BackgroundLayers from '@/components/BackgroundLayers'
import ProfileCard      from '@/components/ProfileCard'
import SectionDivider   from '@/components/SectionDivider'
import LinkButton       from '@/components/LinkButton'
import { STORE }        from '@/config/store'
import { LINKS }        from '@/config/links'
import LOGO_SRC         from '@/config/logo'

// ─── Page — Server Component (no 'use client' needed here)
// All data is static; zero client JS for rendering
// ─────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      {/* Decorative background layers */}
      <BackgroundLayers />

      {/* Skip to content — accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-black focus:font-semibold"
      >
        Ir al contenido
      </a>

      {/* ── Page wrapper ── */}
      <main
        id="main-content"
        role="main"
        className="relative z-10 flex min-h-svh w-full flex-col items-center justify-center px-4 pb-14 pt-10"
      >
        <div className="flex w-full max-w-[420px] animate-page-enter flex-col gap-3">

          {/* Profile card with logo */}
          <ProfileCard store={STORE} logoSrc={LOGO_SRC} />

          {/* Divider */}
          <SectionDivider label="Contactanos" />

          {/* Link buttons */}
          <nav aria-label="Redes sociales y contacto" className="flex flex-col gap-2">
            {LINKS.map((link, index) => (
              <LinkButton
                key={link.id}
                link={link}
                delayIndex={index}
              />
            ))}
          </nav>

          {/* Footer */}
          <footer className="mt-1 flex flex-col items-center gap-2">
            <div className="h-px w-7 bg-white/[0.07]" aria-hidden="true" />
            <p className="text-center text-[10.5px] tracking-[0.06em] text-muted-2">
              &copy; {STORE.year} {STORE.name}
              &nbsp;&middot;&nbsp;
              <em className="not-italic text-gold">Hecho con &hearts; en Argentina</em>
            </p>
          </footer>

        </div>
      </main>
    </>
  )
}
