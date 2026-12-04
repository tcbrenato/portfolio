import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "./cn";

type Variant = "primary" | "gold" | "ghost" | "quiet";
type Size = "sm" | "md" | "lg";

const base =
  "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium " +
  "transition-[transform,background-color,box-shadow,opacity] duration-500 ease-[var(--ease-cinema)] " +
  "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 select-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-rouge text-ivoire shadow-[0_10px_40px_-10px_rgb(200_16_46/0.7)] hover:bg-rouge-vif",
  gold:
    "bg-gradient-to-r from-or-fonce via-or to-or-clair text-noir shadow-[0_10px_40px_-12px_rgb(201_164_92/0.7)]",
  ghost: "border border-or/50 text-or-clair hover:bg-or/10",
  quiet: "text-ivoire-dim underline-offset-4 hover:text-ivoire hover:underline",
};

const sizes: Record<Size, string> = {
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-12 px-6 text-base",
  lg: "min-h-14 px-8 text-lg tracking-wide",
};

type Common = { variant?: Variant; size?: Size; shine?: boolean; children: ReactNode };

function Shine() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shimmer bg-gradient-to-r from-transparent via-white/30 to-transparent"
    />
  );
}

export function Button({
  variant = "primary",
  size = "md",
  shine = false,
  className,
  children,
  ...props
}: Common & ComponentProps<"button">) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {shine && <Shine />}
      <span className="relative">{children}</span>
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  shine = false,
  className,
  children,
  ...props
}: Common & ComponentProps<typeof Link>) {
  return (
    <Link className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {shine && <Shine />}
      <span className="relative">{children}</span>
    </Link>
  );
}
