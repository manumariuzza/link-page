// Pure presentational — no props, no state
// Renders grain + ambient glow + speed lines
export default function BackgroundLayers() {
  return (
    <>
      {/* Grain texture — inline SVG, zero network request */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[-2] opacity-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='0.038'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Ambient gold/celeste radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[-1]"
        style={{
          background:
            'radial-gradient(ellipse 60% 35% at 50% -5%, rgba(212,168,67,0.09) 0%, rgba(106,176,212,0.05) 55%, transparent 80%)',
        }}
      />

      {/* Animated speed lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden"
      >
        {[
          { top: '17%', width: '65%', duration: '10s', delay: '0s' },
          { top: '40%', width: '48%', duration: '8s',  delay: '2.5s' },
          { top: '65%', width: '75%', duration: '12s', delay: '5s' },
          { top: '83%', width: '38%', duration: '9s',  delay: '1.2s' },
        ].map((line, i) => (
          <span
            key={i}
            className="absolute left-[-60%] h-px will-change-transform animate-line-sweep"
            style={{
              top:             line.top,
              width:           line.width,
              animationDuration: line.duration,
              animationDelay:  line.delay,
              background:
                'linear-gradient(90deg, transparent 0%, rgba(212,168,67,0.08) 40%, rgba(212,168,67,0.08) 60%, transparent 100%)',
            }}
          />
        ))}
      </div>
    </>
  )
}
