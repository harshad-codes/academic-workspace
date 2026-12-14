import type { LucideIcon } from "lucide-react";
import { cn } from "../../lib/utils";
import { Card } from "./Card";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  caption?: string;
  className?: string;
}

export function StatCard({
  label,
  value,
  icon: Icon,
  caption,
  className,
}: StatCardProps) {
  return (
    <Card className={cn("p-5", className)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[12px] font-medium uppercase tracking-wide text-ink-subtle">
            {label}
          </p>
          <p className="mt-2 text-3xl font-semibold leading-none tracking-tight text-ink tabular-nums">
            {value}
          </p>
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-ink-subtle ring-1 ring-inset ring-slate-100">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
      {caption ? (
        <p className="mt-3 text-[12px] leading-relaxed text-ink-faint">
          {caption}
        </p>
      ) : null}
    </Card>
  );
}
