import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "default" | "lg";
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "default",
      loading,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
          size === "default" && "h-12 px-6 text-sm",
          size === "lg" && "h-14 px-8 text-base w-full",
          variant === "primary" &&
            "bg-accent text-white hover:bg-accent-hover active:scale-[0.98]",
          variant === "secondary" &&
            "bg-section text-foreground hover:bg-[#e5ddd0] border border-[#ddd5c8]",
          variant === "ghost" &&
            "bg-transparent text-accent hover:bg-section",
          className
        )}
        {...props}
      >
        {loading && (
          <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
