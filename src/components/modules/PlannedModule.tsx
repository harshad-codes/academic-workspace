import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Info } from "lucide-react";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { buttonClasses } from "../ui/Button";
import { PageHeader } from "../ui/PageHeader";

interface PlannedModuleProps {
  icon: LucideIcon;
  moduleNumber: number;
  title: string;
  description: string;
  capabilities: string[];
  /** Plain statement of what is *not* running in this build. */
  limitation: string;
}

/**
 * Honest placeholder for the five modules that follow this milestone. It
 * describes the intended product surface and states clearly that no AI,
 * OCR or retrieval processing is active yet.
 */
export function PlannedModule({
  icon: Icon,
  moduleNumber,
  title,
  description,
  capabilities,
  limitation,
}: PlannedModuleProps) {
  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description={description}
        actions={<Badge tone="warning">Planned</Badge>}
      />

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-start">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-ink-subtle ring-1 ring-inset ring-slate-100">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-faint">
              Module {moduleNumber} of 6
            </p>
            <h2 className="mt-1 text-base font-semibold text-ink">
              Not available in this build
            </h2>
            <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-ink-muted">
              This milestone delivers the workspace foundation: navigation,
              dashboard, subject management and sample data. {title} is scoped
              for the next milestone, so nothing here generates, scans or
              evaluates content.
            </p>
          </div>
        </div>

        <div className="p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-faint">
            Planned capabilities
          </p>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {capabilities.map((capability) => (
              <li
                key={capability}
                className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2.5"
              >
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-[9px] font-semibold text-ink-faint">
                  ·
                </span>
                <span className="text-[12.5px] leading-relaxed text-ink-muted">
                  {capability}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/70 px-3.5 py-3">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
            <p className="text-[12.5px] leading-relaxed text-amber-900">
              {limitation}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 bg-slate-50/60 px-6 py-3">
          <Link to="/" className={buttonClasses({ variant: "secondary", size: "sm" })}>
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to dashboard
          </Link>
          <Link to="/subjects" className={buttonClasses({ variant: "ghost", size: "sm" })}>
            Open My Subjects
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </Card>
    </div>
  );
}
