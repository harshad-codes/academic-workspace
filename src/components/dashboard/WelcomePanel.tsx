import { Link } from "react-router-dom";
import { ArrowRight, Info, Plus } from "lucide-react";
import { Card } from "../ui/Card";
import { buttonClasses } from "../ui/Button";
import { useWorkspace } from "../../lib/workspaceStore";
import { greetingFor, pluralize } from "../../lib/utils";

export function WelcomePanel({ onAddSubject }: { onAddSubject: () => void }) {
  const { settings, stats, subjects } = useWorkspace();
  const firstName = settings.displayName.trim().split(/\s+/)[0] || "there";
  const mostRecent = [...subjects]
    .filter((subject) => subject.lastAccessedAt)
    .sort(
      (a, b) =>
        new Date(b.lastAccessedAt!).getTime() -
        new Date(a.lastAccessedAt!).getTime(),
    )[0];

  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-faint">
            {today}
          </p>
          <h1 className="mt-2 text-[26px] font-semibold leading-tight text-ink sm:text-[28px]">
            {greetingFor()}, {firstName}
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
            {stats.subjectCount > 0
              ? `Your ${settings.semester} workspace holds ${pluralize(stats.subjectCount, "subject", "subjects")} across ${pluralize(stats.unitCount, "unit")} and ${pluralize(stats.documentCount, "document")}.`
              : "Your workspace is ready. Add your first subject to start organising the semester."}
            {mostRecent
              ? ` Pick up where you left off in ${mostRecent.name}.`
              : ""}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button type="button" onClick={onAddSubject} className={buttonClasses()}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add subject
          </button>
          <Link to="/subjects" className={buttonClasses({ variant: "secondary" })}>
            View all subjects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="flex items-start gap-2 border-t border-slate-100 bg-slate-50/70 px-6 py-2.5">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-faint" aria-hidden="true" />
        <p className="text-[12px] leading-relaxed text-ink-subtle">
          <span className="font-medium text-ink-muted">Demonstration workspace.</span>{" "}
          Sample subjects, documents and activity are preloaded so you can explore
          the interface.{" "}
          <Link to="/settings" className="font-medium text-brand-700 underline-offset-2 hover:underline">
            Reset the sample data
          </Link>
          .
        </p>
      </div>
    </Card>
  );
}
