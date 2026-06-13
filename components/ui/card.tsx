import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

export const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-2xl bg-card border border-[#ede5d8] p-5 shadow-sm",
          className
        )}
        {...props}
      />
    );
  }
);

Card.displayName = "Card";
