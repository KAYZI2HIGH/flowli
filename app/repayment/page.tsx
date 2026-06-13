"use client";

import { useState } from "react";
import Link from "next/link";
import { PageShell } from "@/components/flowli/PageShell";
import { GraceBanner } from "@/components/flowli/GraceBanner";
import { RepaymentLog } from "@/components/flowli/RepaymentLog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { formatNaira } from "@/lib/credit-engine";
import { MOCK_LOAN, MOCK_REPAYMENT_LOG } from "@/lib/mock-data";

export default function RepaymentPage() {
  const [showGraceBanner, setShowGraceBanner] = useState(false);

  return (
    <PageShell>
      <header className="mb-6">
        <Link
          href="/dashboard"
          className="text-xs text-accent hover:underline mb-3 inline-block"
        >
          ← Back to Dashboard
        </Link>
        <h1 className="font-display text-2xl font-bold">Repayment History</h1>
      </header>

      <GraceBanner
        visible={showGraceBanner}
        onToggle={() => setShowGraceBanner(false)}
      />

      <div className="rounded-2xl bg-card border border-[#ede5d8] p-5 mb-6">
        <p className="text-sm text-muted mb-1">Remaining balance</p>
        <p className="font-display text-3xl font-bold text-accent mb-4">
          {formatNaira(MOCK_LOAN.remaining)}
        </p>
        <Progress
          value={MOCK_LOAN.amountRepaid}
          max={MOCK_LOAN.principal}
          className="mb-3"
        />
        <p className="text-sm text-muted">
          {formatNaira(MOCK_LOAN.amountRepaid)} repaid of{" "}
          {formatNaira(MOCK_LOAN.principal)}
        </p>
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-semibold">Deduction Log</h2>
        <Button
          variant="ghost"
          className="h-8 px-3 text-xs"
          onClick={() => setShowGraceBanner((v) => !v)}
        >
          {showGraceBanner ? "Hide pause" : "Simulate pause"}
        </Button>
      </div>

      <RepaymentLog entries={MOCK_REPAYMENT_LOG} />
    </PageShell>
  );
}
