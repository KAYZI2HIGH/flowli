"use client";

import { useRouter } from "next/navigation";
import { PageShell } from "@/components/flowli/PageShell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MOCK_WORKER } from "@/lib/mock-data";
import { MAX_REPAYMENT_RATE } from "@/lib/credit-engine";

export default function MandatePage() {
  const router = useRouter();

  return (
    <PageShell>
      <div className="mb-8">
        <p className="text-xs font-medium text-accent uppercase tracking-wider mb-2">
          Step 3 of 3
        </p>
        <h1 className="font-display text-2xl font-bold">Repayment mandate</h1>
        <p className="text-sm text-muted mt-2 leading-relaxed">
          One last step — set up automatic repayments so you never miss a beat.
        </p>
      </div>

      <Card className="mb-6 bg-section/50 border-accent/20">
        <p className="text-sm leading-relaxed">
          When money lands in your account, we automatically set aside your
          repayment. You never miss a payment.
        </p>
      </Card>

      <Card className="mb-8 space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted">Max deduction</span>
          <span className="font-semibold">
            {MAX_REPAYMENT_RATE * 100}% of any inflow
          </span>
        </div>
        <div className="h-px bg-[#ede5d8]" />
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted">Account</span>
          <span className="font-semibold">{MOCK_WORKER.primaryAccount}</span>
        </div>
      </Card>

      <Button size="lg" onClick={() => router.push("/dashboard")}>
        I Agree & Continue
      </Button>
    </PageShell>
  );
}
