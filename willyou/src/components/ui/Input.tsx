"use client";

import { useId, type ComponentProps } from "react";
import { cn } from "./cn";

type FieldProps = {
  label: string;
  hint?: string;
  error?: string;
};

const fieldBase =
  "w-full rounded-2xl border bg-noir/60 px-4 text-base text-ivoire placeholder:text-ivoire-dim/50 " +
  "transition-colors duration-300 focus:border-or focus:outline-none";

export function Input({ label, hint, error, className, id, ...props }: FieldProps & ComponentProps<"input">) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="text-sm font-medium text-ivoire-dim">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(fieldBase, "min-h-12", error ? "border-rouge-vif" : "border-or/25", className)}
        {...props}
      />
      {error ? (
        <p id={`${inputId}-error`} role="alert" className="text-sm text-[#ff8a9b]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="text-sm text-ivoire-dim/70">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function Textarea({ label, hint, error, className, id, ...props }: FieldProps & ComponentProps<"textarea">) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="text-sm font-medium text-ivoire-dim">
        {label}
      </label>
      <textarea
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(fieldBase, "min-h-40 py-3 leading-relaxed", error ? "border-rouge-vif" : "border-or/25", className)}
        {...props}
      />
      {error ? (
        <p id={`${inputId}-error`} role="alert" className="text-sm text-[#ff8a9b]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="text-sm text-ivoire-dim/70">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
