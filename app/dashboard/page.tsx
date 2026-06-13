import Link from "next/link";
import { PageShell } from "@/components/flowli/PageShell";
import { CreditFloorCard } from "@/components/flowli/CreditFloorCard";
import { EarningsChart } from "@/components/flowli/EarningsChart";
import { PlatformBadge } from "@/components/flowli/PlatformBadge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatNaira } from "@/lib/credit-engine";
import { MOCK_LOAN, MOCK_WORKER } from "@/lib/mock-data";
import { getGreeting } from "@/lib/utils";

export default function DashboardPage() {
  const progressPercent =
    (MOCK_LOAN.amountRepaid / MOCK_LOAN.principal) * 100;

  return (
    <PageShell>
      <header className="mb-6">
        <h1 className="font-display text-2xl font-bold">
          {getGreeting()}, {MOCK_WORKER.name.split(" ")[0]} 👋
        </h1>
        <p className="text-sm text-muted mt-1">
          Here&apos;s your earnings overview
        </p>
      </header>

      <div className="space-y-5">
        <EarningsChart />

        <CreditFloorCard />

        <div>
          <p className="text-xs font-medium text-muted uppercase tracking-wider mb-2">
            Platform Sources
          </p>
          <PlatformBadge platforms={MOCK_WORKER.platforms} />
        </div>

        <Card>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display font-semibold">Active Loan</h3>
            <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-0.5 rounded-full">
              {MOCK_LOAN.status}
            </span>
          </div>
          <p className="text-sm text-muted mb-1">{MOCK_LOAN.lender}</p>
          <Progress
            value={MOCK_LOAN.amountRepaid}
            max={MOCK_LOAN.principal}
            className="my-3"
          />
          <p className="text-sm">
            <span className="font-semibold">
              {formatNaira(MOCK_LOAN.amountRepaid)}
            </span>{" "}
            repaid of{" "}
            <span className="font-semibold">
              {formatNaira(MOCK_LOAN.principal)}
            </span>
          </p>
          <p className="text-sm text-muted mt-1">
            {formatNaira(MOCK_LOAN.remaining)} remaining · Est.{" "}
            {MOCK_LOAN.monthsRemaining} months left
          </p>
          <p className="text-xs text-muted mt-2">
            Repayments: auto-deducting {MOCK_LOAN.repaymentRate * 100}% per
            inflow
          </p>
          <Link
            href="/repayment"
            className="text-xs text-accent hover:underline mt-3 inline-block"
          >
            View repayment history →
          </Link>
        </Card>

        <Link href="/loan/offer">
          <Button size="lg">Apply for New Loan</Button>
        </Link>
      </div>
    </PageShell>
  );
}
