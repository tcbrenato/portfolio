/** Bague décorative de l'accueil : or, reflets et éclat (SVG pur, léger). */
export function HeroRing({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Bague de fiançailles">
      <defs>
        <linearGradient id="hr-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f6e7c1" />
          <stop offset="35%" stopColor="#c9a45c" />
          <stop offset="65%" stopColor="#8a6a2e" />
          <stop offset="100%" stopColor="#e8d3a3" />
        </linearGradient>
        <linearGradient id="hr-stone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#dbe9ff" />
          <stop offset="100%" stopColor="#9fb6d8" />
        </linearGradient>
        <radialGradient id="hr-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#c9a45c" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#c9a45c" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="100" cy="110" r="95" fill="url(#hr-halo)" className="animate-glow" />

      {/* Anneau */}
      <ellipse cx="100" cy="128" rx="52" ry="50" fill="none" stroke="url(#hr-gold)" strokeWidth="11" />
      <ellipse cx="100" cy="128" rx="52" ry="50" fill="none" stroke="#fff8e6" strokeOpacity="0.35"
        strokeWidth="2" strokeDasharray="40 280" strokeDashoffset="-20" />

      {/* Griffes */}
      <path d="M84 80 L92 66 M116 80 L108 66" stroke="url(#hr-gold)" strokeWidth="5" strokeLinecap="round" />

      {/* Pierre taillée */}
      <g>
        <polygon points="100,30 122,48 112,74 88,74 78,48" fill="url(#hr-stone)" />
        <polygon points="100,30 110,48 100,74 90,48" fill="#ffffff" fillOpacity="0.55" />
        <polyline points="78,48 122,48" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1" fill="none" />
        <polyline points="100,30 100,74" stroke="#b9cbe6" strokeOpacity="0.6" strokeWidth="0.8" fill="none" />
      </g>

      {/* Étincelles */}
      <g fill="#fffaf0" className="animate-glow">
        <path d="M134 34 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z" />
        <path d="M66 56 l1.4 4 4 1.4 -4 1.4 -1.4 4 -1.4 -4 -4 -1.4 4 -1.4z" opacity="0.8" />
      </g>
    </svg>
  );
}
