import { cn } from "@/lib/utils";

interface PlatformBadgeProps {
  platforms: readonly string[];
  className?: string;
}

export function PlatformBadge({ platforms, className }: PlatformBadgeProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {platforms.map((platform) => (
        <span
          key={platform}
          className="inline-flex items-center rounded-full bg-section px-3 py-1 text-xs font-medium text-foreground border border-[#ddd5c8]"
        >
          {platform}
        </span>
      ))}
      <span className="text-xs text-muted ml-1">
        {platforms.length} platforms verified
      </span>
    </div>
  );
}
