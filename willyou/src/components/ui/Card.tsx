import type { ComponentProps } from "react";
import { cn } from "./cn";

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-or/20 bg-noir-soft/80 p-6 shadow-[0_30px_80px_-40px_rgb(0_0_0/0.9)] backdrop-blur",
        className,
      )}
      {...props}
    />
  );
}
