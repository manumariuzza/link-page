import type { StoreConfig } from '@/config/types'

interface Props {
  store:   StoreConfig
  logoSrc: string
}

export default function ProfileCard({ store, logoSrc }: Props) {
  return (
    <article
      className="relative w-full overflow-hidden rounded-xl2 border border-white/[0.07] bg-surface shadow-sm"
      aria-label={store.name}
    >
      {/* Gold/celeste top rule */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-[2px]"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, #d4a843 25%, #6ab0d4 75%, transparent 100%)',
        }}
      />

      {/* Logo */}
      <div className="px-6 pt-6">
        <img
          src={logoSrc}
          alt={`${store.name} — ${store.tagline}`}
          width={372}
          height={116}
          className="w-full rounded-lg"
          style={{
            filter: 'contrast(1.12) brightness(1.05) saturate(1.06)',
          }}
        />
      </div>

      {/* Meta row */}
      <div className="flex items-center justify-between gap-4 px-6 pb-5 pt-4">

        {/* Location chip */}
        <div
          className="flex items-center gap-[5px] text-[11px] font-medium uppercase tracking-[0.05em] text-muted"
          aria-label={`Ubicación: ${store.city}`}
        >
          <svg
            viewBox="0 0 16 16"
            width={12}
            height={12}
            fill="none"
            stroke="#d4a843"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 1.5A4.5 4.5 0 0 1 12.5 6c0 4.5-4.5 8-4.5 8S3.5 10.5 3.5 6A4.5 4.5 0 0 1 8 1.5z" />
            <circle cx="8" cy="6" r="1.5" />
          </svg>
          <span>{store.city}</span>
        </div>

        {/* Status badge */}
        <div
          role="status"
          aria-label="Tienda abierta"
          className="inline-flex items-center gap-[5px] rounded-full border border-wa/20 bg-wa/10 px-[10px] py-[3px] text-[10px] font-semibold uppercase tracking-[0.1em] text-wa whitespace-nowrap"
        >
          <span
            aria-hidden="true"
            className="h-[6px] w-[6px] rounded-full bg-wa animate-pulsate"
          />
          Abierto
        </div>
      </div>
    </article>
  )
}
