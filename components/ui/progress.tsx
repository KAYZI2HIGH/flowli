import { cn } from "@/lib/utils";

interface ProgressProps {
  value: number;
  max?: number;
  className?: string;
  barClassName?: string;
}

export function Progress({
  value,
  max = 100,
  className,
  barClassName,
}: ProgressProps) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div
      className={cn(
        "h-2.5 w-full rounded-full bg-section overflow-hidden",
        className
      )}
    >
      <div
        className={cn(
          "h-full rounded-full bg-accent transition-all duration-500",
          barClassName
        )}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
