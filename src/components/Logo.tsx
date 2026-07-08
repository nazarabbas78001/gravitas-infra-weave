export function Logo({ className = "", light = false }: { className?: string; light?: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative h-10 w-10 shrink-0">
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="gRing" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="oklch(0.72 0.13 235)" />
              <stop offset="50%" stopColor="oklch(0.42 0.09 175)" />
              <stop offset="100%" stopColor="oklch(0.32 0.14 155)" />
            </linearGradient>
            <linearGradient id="gFlame" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.85 0.17 90)" />
              <stop offset="55%" stopColor="oklch(0.68 0.19 45)" />
              <stop offset="100%" stopColor="oklch(0.55 0.22 25)" />
            </linearGradient>
          </defs>
          <path
            d="M32 6 A26 26 0 1 0 55 45 L46 40 A16 16 0 1 1 32 16 Z"
            fill="url(#gRing)"
          />
          <path
            d="M32 18 C26 26 22 30 22 38 a10 10 0 0 0 20 0 c0-6-4-10-6-14-1-2-2-4-2-6-1 2-1 4-2 0z"
            fill="url(#gFlame)"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className={`font-display text-base font-extrabold tracking-tight ${light ? "text-white" : "text-brand-teal"}`}>
          GRA ENERGY
        </span>
        <span className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${light ? "text-white/70" : "text-muted-foreground"}`}>
          Private Limited
        </span>
      </div>
    </div>
  );
}
