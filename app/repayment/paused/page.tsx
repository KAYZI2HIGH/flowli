import Link from "next/link";
import { PageShell } from "@/components/flowli/PageShell";
import { Button } from "@/components/ui/button";
import { GRACE_PERIOD } from "@/lib/mock-data";

const STEPS = [
  "Your interest is frozen",
  "When income returns, we resume gradually",
  "Your loan term extends by however long you were paused",
];

export default function RepaymentPausedPage() {
  return (
    <PageShell>
      <div className="flex flex-col items-center text-center min-h-[70vh] justify-center">
        <div className="h-24 w-24 rounded-full bg-accent/10 flex items-center justify-center mb-8">
          <svg
            className="h-10 w-10 text-accent"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
          </svg>
        </div>

        <h1 className="font-display text-2xl font-bold mb-3">
          Your repayments are on hold
        </h1>
        <p className="text-sm text-muted leading-relaxed max-w-sm mb-8">
          We noticed your income has been quiet. No wahala — we&apos;ve paused
          everything. No penalties, no interest, no stress.
        </p>

        <div className="rounded-2xl bg-section px-6 py-3 mb-8">
          <p className="text-sm font-medium">
            Grace period: Day {GRACE_PERIOD.currentDay} of{" "}
            {GRACE_PERIOD.totalDays}
          </p>
        </div>

        <div className="w-full text-left mb-8">
          <h2 className="font-display font-semibold mb-4 text-center">
            What happens next
          </h2>
          <ol className="space-y-4">
            {STEPS.map((step, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="h-7 w-7 rounded-full bg-accent text-white text-sm font-bold flex items-center justify-center shrink-0">
                  {index + 1}
                </span>
                <span className="text-sm leading-relaxed pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <Link href="/dashboard" className="w-full">
          <Button size="lg">Back to Dashboard</Button>
        </Link>
      </div>
    </PageShell>
  );
}
