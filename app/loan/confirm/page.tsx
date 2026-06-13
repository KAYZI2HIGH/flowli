"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PageShell } from "@/components/flowli/PageShell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { formatNaira, MAX_REPAYMENT_RATE } from "@/lib/credit-engine";
import { LOAN_DEFAULTS, MOCK_LENDERS } from "@/lib/mock-data";
import {
  getLoanSelection,
  type LoanSelection,
} from "@/lib/loan-selection";

export default function LoanConfirmPage() {
  const router = useRouter();
  const [selection, setSelection] = useState<LoanSelection | null>(null);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const saved = getLoanSelection();
    if (saved) {
      setSelection(saved);
    } else {
      const defaultLender = MOCK_LENDERS[0];
      setSelection({
        amount: LOAN_DEFAULTS.defaultAmount,
        lenderId: defaultLender.id,
        lenderName: defaultLender.name,
        rate: defaultLender.rate,
      });
    }
  }, []);

  const handleConfirm = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        router.push("/dashboard");
      }, 3000);
    }, 2000);
  };

  if (!selection) return null;

  if (success) {
    return (
      <PageShell>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in">
          <div className="h-20 w-20 rounded-full bg-accent/10 flex items-center justify-center mb-6">
            <span className="text-4xl">🎉</span>
          </div>
          <h1 className="font-display text-2xl font-bold mb-2">
            {formatNaira(selection.amount)} is on its way
          </h1>
          <p className="text-sm text-muted">
            Redirecting to your dashboard...
          </p>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold">Confirm your loan</h1>
        <p className="text-sm text-muted mt-2">
          Review the details before we release your funds.
        </p>
      </div>

      <Card className="mb-6 space-y-4">
        <div className="flex justify-between">
          <span className="text-sm text-muted">Amount</span>
          <span className="font-semibold">{formatNaira(selection.amount)}</span>
        </div>
        <div className="h-px bg-[#ede5d8]" />
        <div className="flex justify-between">
          <span className="text-sm text-muted">Lender</span>
          <span className="font-semibold">{selection.lenderName}</span>
        </div>
        <div className="h-px bg-[#ede5d8]" />
        <div className="flex justify-between">
          <span className="text-sm text-muted">Rate</span>
          <span className="font-semibold">{selection.rate}%/month</span>
        </div>
        <div className="h-px bg-[#ede5d8]" />
        <div className="flex justify-between">
          <span className="text-sm text-muted">Repayment</span>
          <span className="font-semibold text-right text-sm">
            {MAX_REPAYMENT_RATE * 100}% of every inflow, auto-deducted
          </span>
        </div>
      </Card>

      <div className="mb-8">
        <Checkbox
          id="fia-consent"
          checked={agreed}
          onChange={setAgreed}
          label={`I agree that ${MAX_REPAYMENT_RATE * 100}% of every platform payout will be automatically routed to loan repayment until this loan is fully settled.`}
        />
      </div>

      <Button
        size="lg"
        loading={loading}
        disabled={!agreed}
        onClick={handleConfirm}
      >
        Confirm & Get Funded
      </Button>
    </PageShell>
  );
}
