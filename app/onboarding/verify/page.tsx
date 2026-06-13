"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageShell } from "@/components/flowli/PageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MOCK_WORKER } from "@/lib/mock-data";

export default function VerifyPage() {
  const router = useRouter();
  const [name, setName] = useState(MOCK_WORKER.name);
  const [bvn, setBvn] = useState(MOCK_WORKER.bvn);
  const [nin, setNin] = useState(MOCK_WORKER.nin);
  const [loading, setLoading] = useState(false);

  const handleVerify = () => {
    setLoading(true);
    setTimeout(() => {
      router.push("/onboarding/connect");
    }, 1500);
  };

  return (
    <PageShell>
      <div className="mb-8">
        <p className="text-xs font-medium text-accent uppercase tracking-wider mb-2">
          Step 1 of 3
        </p>
        <h1 className="font-display text-2xl font-bold">Verify your identity</h1>
        <p className="text-sm text-muted mt-2 leading-relaxed">
          We need to confirm who you are before connecting your earnings. This
          takes less than a minute.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="text-sm font-medium mb-1.5 block">
            Full name
          </label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
          />
        </div>
        <div>
          <label htmlFor="bvn" className="text-sm font-medium mb-1.5 block">
            BVN
          </label>
          <Input
            id="bvn"
            value={bvn}
            onChange={(e) => setBvn(e.target.value)}
            placeholder="11-digit BVN"
            maxLength={11}
          />
        </div>
        <div>
          <label htmlFor="nin" className="text-sm font-medium mb-1.5 block">
            NIN
          </label>
          <Input
            id="nin"
            value={nin}
            onChange={(e) => setNin(e.target.value)}
            placeholder="11-digit NIN"
            maxLength={11}
          />
        </div>
      </div>

      <div className="mt-8">
        <Button
          size="lg"
          loading={loading}
          disabled={!name || !bvn || !nin}
          onClick={handleVerify}
        >
          Verify Identity
        </Button>
      </div>
    </PageShell>
  );
}
