import { ReactNode } from "react";

interface PageShellProps {
  children: ReactNode;
  className?: string;
}

export function PageShell({ children, className }: PageShellProps) {
  return (
    <div className={`min-h-screen bg-background ${className ?? ""}`}>
      <div className="mx-auto w-full max-w-lg px-4 py-6 sm:py-8">{children}</div>
    </div>
  );
}
