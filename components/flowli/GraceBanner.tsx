"use client";

import { GRACE_PERIOD } from "@/lib/mock-data";
import Link from "next/link";

interface GraceBannerProps {
  visible: boolean;
  onToggle?: () => void;
}

export function GraceBanner({ visible, onToggle }: GraceBannerProps) {
  if (!visible) return null;

  return (
    <div className="rounded-2xl bg-accent/10 border border-accent/20 p-4 mb-6">
      <div className="flex items-start gap-3">
        <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
          <svg
            className="h-4 w-4 text-accent"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
          </svg>
        </div>
        <div className="flex-1">
          <p className="font-display font-semibold text-foreground">
            Your repayments are paused.
          </p>
          <p className="text-sm text-muted mt-1 leading-relaxed">
            No penalties. No interest. We&apos;ll resume automatically when
            your income returns.
          </p>
          <p className="text-xs font-medium text-accent mt-2">
            Day {GRACE_PERIOD.currentDay} of {GRACE_PERIOD.totalDays}
          </p>
          <Link
            href="/repayment/paused"
            className="text-xs text-accent hover:underline mt-2 inline-block"
          >
            View grace period details →
          </Link>
        </div>
      </div>
      {onToggle && (
        <button
          onClick={onToggle}
          className="mt-3 text-xs text-muted hover:text-foreground transition-colors"
        >
          Dismiss banner
        </button>
      )}
    </div>
  );
}
