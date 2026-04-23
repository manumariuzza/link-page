import type { LinkItem } from '@/config/types'

// Accent stripe color map
const ACCENT_STYLES: Record<LinkItem['accent'], string> = {
  wa:  'bg-wa',
  ig:  'bg-gradient-to-b from-[#f58529] via-[#dd2a7b] to-[#515bd4]',
  yt:  'bg-yt',
  loc: 'bg-gold',
}

interface Props {
  link:       LinkItem
  delayIndex: number
}

export default function LinkButton({ link, delayIndex }: Props) {
  const delay = `${0.12 + delayIndex * 0.07}s`

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={link.ariaLabel}
      data-link-id={link.id}
      className={[
        'group relative flex items-center overflow-hidden',
        'rounded-xl border border-white/[0.07] bg-surface',
        'shadow-sm transition-all duration-150',
        'hover:-translate-y-[3px] hover:border-white/[0.15] hover:shadow-md',
        'active:-translate-y-px active:scale-[0.998]',
        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2',
        'animate-btn-enter will-change-transform',
      ].join(' ')}
      style={{ animationDelay: delay }}
    >
      {/* Hover glint overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent opacity-0 transition-opacity duration-150 group-hover:opacity-100"
      />

      {/* Accent stripe */}
      <div
        aria-hidden="true"
        className={`h-full w-[3px] self-stretch flex-shrink-0 transition-[width] duration-150 group-hover:w-1 ${ACCENT_STYLES[link.accent]}`}
      />

      {/* Icon box */}
      <div
        aria-hidden="true"
        className="flex h-14 w-14 flex-shrink-0 items-center justify-center border-r border-white/[0.07] bg-white/[0.025]"
      >
        {link.icon}
      </div>

      {/* Text */}
      <div className="min-w-0 flex-1 px-4 py-4">
        <span className="block font-display text-[1.1rem] leading-none tracking-[0.05em] text-white">
          {link.title}
        </span>
        <span className="mt-[3px] block overflow-hidden text-ellipsis whitespace-nowrap text-[11.5px] font-light text-muted">
          {link.desc}
        </span>
      </div>

      {/* Arrow */}
      <span
        aria-hidden="true"
        className="flex-shrink-0 px-4 text-[20px] leading-none text-muted-2 transition-[transform,color] duration-150 group-hover:translate-x-1 group-hover:text-gold"
      >
        ›
      </span>
    </a>
  )
}
