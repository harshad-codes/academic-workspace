import { AlertTriangle, Info, X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type AlertTone = "info" | "warning" | "danger";

const toneClasses: Record<AlertTone, string> = {
  info: "border-slate-200 bg-slate-50 text-ink-muted",
  warning: "border-amber-200 bg-amber-50/70 text-amber-900",
  danger: "border-rose-200 bg-rose-50/70 text-rose-900",
};

const toneIconClasses: Record<AlertTone, string> = {
  info: "text-ink-subtle",
  warning: "text-amber-600",
  danger: "text-rose-600",
};

interface AlertProps {
  tone?: AlertTone;
  title: string;
  children?: ReactNode;
  onDismiss?: () => void;
  className?: string;
}

export function Alert({
  tone = "info",
  title,
  children,
  onDismiss,
  className,
}: AlertProps) {
  const Icon = tone === "info" ? Info : AlertTriangle;
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={cn(
        "flex items-start gap-3 rounded-xl border px-4 py-3",
        toneClasses[tone],
        className,
      )}
    >
      <Icon
        className={cn("mt-0.5 h-4 w-4 shrink-0", toneIconClasses[tone])}
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-semibold">{title}</p>
        {children ? (
          <div className="mt-0.5 text-[12.5px] leading-relaxed opacity-90">
            {children}
          </div>
        ) : null}
      </div>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          className="rounded-md p-1 text-ink-faint transition-colors hover:bg-white/70 hover:text-ink"
          aria-label="Dismiss message"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
