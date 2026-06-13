"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageShell } from "@/components/flowli/PageShell";
import { LenderCard } from "@/components/flowli/LenderCard";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  calculateMonthlyRepaymentEstimate,
  formatNaira,
} from "@/lib/credit-engine";
import {
  DERIVED,
  LOAN_DEFAULTS,
  MOCK_LENDERS,
} from "@/lib/mock-data";
import { saveLoanSelection } from "@/lib/loan-selection";

export default function LoanOfferPage() {
  const router = useRouter();
  const [amount, setAmount] = useState(LOAN_DEFAULTS.defaultAmount);
  const [selectedLender, setSelectedLender] = useState<string | null>(null);

  const monthlyEstimate = calculateMonthlyRepaymentEstimate(
    DERIVED.averageMonthly
  );

  const handleProceed = () => {
    const lender = MOCK_LENDERS.find((l) => l.id === selectedLender);
    if (!lender) return;
    saveLoanSelection({
      amount,
      lenderId: lender.id,
      lenderName: lender.name,
      rate: lender.rate,
    });
    router.push("/loan/confirm");
  };

  return (
    <PageShell>
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold">Your loan offer</h1>
        <p className="text-sm text-muted mt-2">
          Based on your verified earnings across all platforms.
        </p>
      </div>

      <div className="rounded-2xl bg-section p-5 mb-6 text-center">
        <p className="text-sm text-muted mb-1">You qualify for up to</p>
        <p className="font-display text-3xl font-bold text-accent">
          {formatNaira(DERIVED.loanCeiling)}
        </p>
      </div>

      <div className="mb-6">
        <label className="text-sm font-medium mb-3 block">
          How much do you need?
        </label>
        <Slider
          min={LOAN_DEFAULTS.minAmount}
          max={LOAN_DEFAULTS.maxAmount}
          value={amount}
          onChange={setAmount}
        />
        <p className="text-sm text-muted text-center mt-4">
          Monthly repayment estimate:{" "}
          <span className="font-semibold text-foreground">
            ~{formatNaira(monthlyEstimate)}
          </span>
        </p>
      </div>

      <div className="mb-6">
        <h2 className="font-display font-semibold mb-3">Choose a lender</h2>
        <div className="space-y-3">
          {MOCK_LENDERS.map((lender) => (
            <LenderCard
              key={lender.id}
              lender={lender}
              selected={selectedLender === lender.id}
              onSelect={setSelectedLender}
            />
          ))}
        </div>
      </div>

      <Button
        size="lg"
        disabled={!selectedLender}
        onClick={handleProceed}
      >
        Proceed
      </Button>
    </PageShell>
  );
}
