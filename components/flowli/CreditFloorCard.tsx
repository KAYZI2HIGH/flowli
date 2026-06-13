import { formatNaira } from "@/lib/credit-engine";
import { DERIVED } from "@/lib/mock-data";

export function CreditFloorCard() {
  return (
    <div className="rounded-2xl bg-accent p-6 text-white shadow-lg">
      <p className="text-sm font-medium text-white/80 mb-1">
        Your Credit Baseline
      </p>
      <p className="font-display text-4xl font-bold tracking-tight mb-3">
        {formatNaira(DERIVED.creditFloor)}
      </p>
      <p className="text-sm leading-relaxed text-white/85">
        Based on your lowest earning month across all platforms. This is what
        lenders guarantee you access to.
      </p>
    </div>
  );
}
