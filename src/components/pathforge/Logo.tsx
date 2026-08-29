export function Logo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="PathForge logo">
      <defs>
        <pattern id="pf-stripes" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill="var(--acid)" />
          <rect width="4" height="8" fill="var(--primary)" />
        </pattern>
      </defs>
      <rect x="4" y="4" width="56" height="56" fill="var(--ink)" />
      <rect x="0" y="0" width="56" height="56" fill="url(#pf-stripes)" stroke="var(--ink)" strokeWidth="4" />
      <rect x="0" y="0" width="28" height="28" fill="var(--electric)" stroke="var(--ink)" strokeWidth="4" />
      <path
        d="M8 46 L20 46 L20 30 L36 30 L36 14 L50 14"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="6"
        strokeLinecap="square"
      />
      <rect x="42" y="6" width="16" height="16" fill="var(--punch)" stroke="var(--ink)" strokeWidth="4" />
    </svg>
  );
}
