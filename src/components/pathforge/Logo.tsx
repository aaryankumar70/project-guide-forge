export function Logo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="PathForge logo">
      <defs>
        <linearGradient id="pf-logo-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.82 0.11 195)" />
          <stop offset="55%" stopColor="oklch(0.62 0.14 240)" />
          <stop offset="100%" stopColor="oklch(0.58 0.17 295)" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="17" fill="url(#pf-logo-grad)" />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="16"
        fill="none"
        stroke="oklch(1 0 0 / 28%)"
        strokeWidth="1.5"
      />
      <path
        d="M18 46 C18 32 30 34 34 26 C37 20 32 16 27 18"
        fill="none"
        stroke="oklch(1 0 0)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="18" cy="46" r="5" fill="oklch(1 0 0)" />
      <circle cx="44" cy="20" r="6.5" fill="oklch(1 0 0 / 92%)" />
      <circle cx="44" cy="20" r="2.6" fill="oklch(0.62 0.14 240)" />
    </svg>
  );
}
