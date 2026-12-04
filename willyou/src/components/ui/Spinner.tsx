import { cn } from "./cn";

/** Chargement élégant : anneau doré qui tourne lentement. */
export function Spinner({ className, label = "Chargement…" }: { className?: string; label?: string }) {
  return (
    <span role="status" className={cn("inline-flex flex-col items-center gap-4", className)}>
      <svg viewBox="0 0 48 48" className="h-12 w-12 animate-spin [animation-duration:1.8s]" aria-hidden>
        <defs>
          <linearGradient id="spin-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f6e7c1" />
            <stop offset="100%" stopColor="#9a7a3c" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="20" fill="none" stroke="rgb(201 164 92 / 0.15)" strokeWidth="2" />
        <circle
          cx="24" cy="24" r="20" fill="none" stroke="url(#spin-gold)" strokeWidth="2"
          strokeLinecap="round" strokeDasharray="90 200"
        />
      </svg>
      <span className="font-serif text-lg italic text-ivoire-dim">{label}</span>
    </span>
  );
}
