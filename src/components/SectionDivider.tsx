interface Props {
  label: string
}

export default function SectionDivider({ label }: Props) {
  return (
    <div
      role="separator"
      aria-hidden="true"
      className="flex items-center gap-3"
    >
      <div className="h-px flex-1 bg-white/[0.07]" />
      <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted-2">
        {label}
      </span>
      <div className="h-px flex-1 bg-white/[0.07]" />
    </div>
  )
}
