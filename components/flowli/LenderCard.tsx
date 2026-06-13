"use client";

import { cn } from "@/lib/utils";
import { formatNaira } from "@/lib/credit-engine";
import { Button } from "@/components/ui/button";

interface Lender {
  id: string;
  name: string;
  rate: number;
  maxAmount: number;
  minFloor: number;
}

interface LenderCardProps {
  lender: Lender;
  selected: boolean;
  onSelect: (id: string) => void;
}

export function LenderCard({ lender, selected, onSelect }: LenderCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-card border-2 p-4 transition-all",
        selected
          ? "border-accent shadow-md"
          : "border-[#ede5d8] hover:border-accent/40"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="font-display font-semibold text-foreground">
            {lender.name}
          </h4>
          <p className="text-sm text-muted mt-1">
            {lender.rate}%/month · Max {formatNaira(lender.maxAmount)}
          </p>
          <p className="text-xs text-muted mt-0.5">
            Min floor: {formatNaira(lender.minFloor)}
          </p>
        </div>
        <Button
          variant={selected ? "primary" : "secondary"}
          size="default"
          className="h-9 px-4 text-xs shrink-0"
          onClick={() => onSelect(lender.id)}
        >
          {selected ? "Selected" : "Select"}
        </Button>
      </div>
    </div>
  );
}
