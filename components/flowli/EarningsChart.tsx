"use client";

import { formatNaira } from "@/lib/credit-engine";
import { MOCK_EARNINGS } from "@/lib/mock-data";
import { formatMonthLabel } from "@/lib/utils";

export function EarningsChart() {
  const maxEarning = Math.max(...MOCK_EARNINGS);

  return (
    <div className="rounded-2xl bg-card border border-[#ede5d8] p-5">
      <h3 className="font-display text-base font-semibold mb-4">
        Monthly Earnings
      </h3>
      <div className="flex items-end gap-1.5 h-40">
        {MOCK_EARNINGS.map((amount, index) => {
          const height = (amount / maxEarning) * 100;
          return (
            <div
              key={index}
              className="flex-1 flex flex-col items-center gap-1 group"
            >
              <div className="relative w-full flex items-end justify-center h-32">
                <div
                  className="w-full max-w-[24px] rounded-t-md bg-accent/90 hover:bg-accent transition-colors cursor-default"
                  style={{ height: `${height}%` }}
                  title={`${formatMonthLabel(index)}: ${formatNaira(amount)}`}
                />
              </div>
              {index % 2 === 0 && (
                <span className="text-[9px] text-muted leading-none rotate-[-45deg] origin-top-left mt-2 whitespace-nowrap">
                  {formatMonthLabel(index).split(" ")[0]}
                </span>
              )}
            </div>
          );
        })}
      </div>
      <div className="flex justify-between mt-3 pt-3 border-t border-[#ede5d8] text-xs text-muted">
        <span>Jul &apos;24</span>
        <span>Jun &apos;25</span>
      </div>
    </div>
  );
}
