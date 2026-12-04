import type { ComponentProps } from "react";
import { cn } from "./cn";

/** Conteneur mobile d'abord : 360 px confortables, centré sur grand écran. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-xl px-5", className)} {...props} />;
}
