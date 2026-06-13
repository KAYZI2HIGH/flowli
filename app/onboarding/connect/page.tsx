"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageShell } from "@/components/flowli/PageShell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const PLATFORMS = ["OPay", "Moniepoint", "Bolt"] as const;

export default function ConnectPage() {
  const router = useRouter();
  const [connected, setConnected] = useState<Record<string, boolean>>({});
  const [loadingPlatform, setLoadingPlatform] = useState<string | null>(null);

  const allConnected = PLATFORMS.every((p) => connected[p]);

  const handleConnect = (platform: string) => {
    if (connected[platform]) return;
    setLoadingPlatform(platform);
    setTimeout(() => {
      setConnected((prev) => ({ ...prev, [platform]: true }));
      setLoadingPlatform(null);
    }, 1200);
  };

  return (
    <PageShell>
      <div className="mb-8">
        <p className="text-xs font-medium text-accent uppercase tracking-wider mb-2">
          Step 2 of 3
        </p>
        <h1 className="font-display text-2xl font-bold">Connect your earnings</h1>
        <p className="text-sm text-muted mt-2 leading-relaxed">
          We read your earnings history. We never touch your money at this
          stage.
        </p>
      </div>

      <div className="space-y-3">
        {PLATFORMS.map((platform) => {
          const isConnected = connected[platform];
          const isLoading = loadingPlatform === platform;
          return (
            <Card
              key={platform}
              className={cn(
                "flex items-center justify-between p-4 transition-all",
                isConnected && "border-accent/40 bg-accent/5"
              )}
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-section flex items-center justify-center font-display font-bold text-accent">
                  {platform[0]}
                </div>
                <div>
                  <p className="font-semibold">{platform}</p>
                  <p className="text-xs text-muted">Earnings history</p>
                </div>
              </div>
              {isConnected ? (
                <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center">
                  <svg
                    className="h-4 w-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              ) : (
                <Button
                  variant="secondary"
                  className="h-9 px-4 text-xs"
                  loading={isLoading}
                  onClick={() => handleConnect(platform)}
                >
                  Connect
                </Button>
              )}
            </Card>
          );
        })}
      </div>

      <div className="mt-8">
        <Button
          size="lg"
          disabled={!allConnected}
          onClick={() => router.push("/onboarding/mandate")}
        >
          Continue
        </Button>
      </div>
    </PageShell>
  );
}
