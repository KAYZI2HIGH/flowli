import { formatNaira } from "@/lib/credit-engine";
import { formatDate } from "@/lib/utils";
import { Card } from "@/components/ui/card";

interface RepaymentEntry {
  id: string;
  platform: "OPay" | "Moniepoint" | "Bolt";
  inflow: number;
  routed: number;
  date: Date;
  status: "Settled";
}

const platformIcons: Record<string, string> = {
  OPay: "O",
  Moniepoint: "M",
  Bolt: "B",
};

interface RepaymentLogProps {
  entries: RepaymentEntry[];
}

export function RepaymentLog({ entries }: RepaymentLogProps) {
  return (
    <div className="space-y-3">
      {entries.map((entry) => (
        <Card key={entry.id} className="p-4">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-full bg-section flex items-center justify-center font-display font-bold text-accent text-sm shrink-0">
              {platformIcons[entry.platform]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="font-semibold text-sm">{entry.platform}</p>
                <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                  {entry.status}
                </span>
              </div>
              <p className="text-sm text-muted mt-1">
                Inflow: {formatNaira(entry.inflow)} → Routed:{" "}
                <span className="text-foreground font-medium">
                  {formatNaira(entry.routed)}
                </span>
              </p>
              <p className="text-xs text-muted mt-1">
                {formatDate(entry.date)}
              </p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
