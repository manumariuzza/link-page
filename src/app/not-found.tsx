import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 px-4 text-center">
      <p className="font-display text-6xl tracking-widest text-gold">404</p>
      <p className="text-muted">Esta página no existe.</p>
      <Link
        href="/"
        className="rounded-lg border border-white/[0.1] bg-surface px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/20 hover:bg-surface-hi"
      >
        Volver al inicio
      </Link>
    </main>
  )
}
