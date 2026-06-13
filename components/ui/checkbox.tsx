"use client";

import { cn } from "@/lib/utils";

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  id?: string;
}

export function Checkbox({ checked, onChange, label, id }: CheckboxProps) {
  const checkboxId = id ?? "checkbox";
  return (
    <label
      htmlFor={checkboxId}
      className="flex items-start gap-3 cursor-pointer group"
    >
      <div className="relative mt-0.5 shrink-0">
        <input
          id={checkboxId}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <div
          className={cn(
            "h-5 w-5 rounded-md border-2 transition-all flex items-center justify-center",
            checked
              ? "bg-accent border-accent"
              : "border-[#ccc4b8] group-hover:border-accent/50"
          )}
        >
          {checked && (
            <svg
              className="h-3 w-3 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </div>
      </div>
      <span className="text-sm leading-relaxed text-foreground/90">
        {label}
      </span>
    </label>
  );
}
