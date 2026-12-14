import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, ChevronRight } from "lucide-react";
import { SectionCard } from "../ui/Card";
import { EmptyState } from "../ui/EmptyState";
import { useWorkspace } from "../../lib/workspaceStore";
import { subjectColorStyles } from "../../lib/subjectColors";
import { formatRelativeTime, initials, pluralize } from "../../lib/utils";

export function RecentSubjects() {
  const { subjects, documents } = useWorkspace();

  const recent = [...subjects]
    .sort(
      (a, b) =>
        new Date(b.lastAccessedAt ?? b.updatedAt).getTime() -
        new Date(a.lastAccessedAt ?? a.updatedAt).getTime(),
    )
    .slice(0, 4);

  return (
    <SectionCard
      title="Recently accessed"
      description="Jump back into the subjects you worked on last."
      action={
        <Link
          to="/subjects"
          className="inline-flex items-center gap-1 text-[12.5px] font-medium text-brand-700 hover:text-brand-800"
        >
          All subjects
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      }
      bodyClassName="p-2"
    >
      {recent.length === 0 ? (
        <div className="p-3">
          <EmptyState
            compact
            icon={BookOpen}
            title="No subjects yet"
            description="Subjects you create will appear here with their units and documents."
            action={
              <Link
                to="/subjects"
                className="text-[13px] font-medium text-brand-700 hover:text-brand-800"
              >
                Go to My Subjects
              </Link>
            }
          />
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {recent.map((subject) => {
            const colors = subjectColorStyles[subject.color];
            const docCount = documents.filter(
              (document) => document.subjectId === subject.id,
            ).length;

            return (
              <li key={subject.id}>
                <Link
                  to={`/subjects/${subject.id}`}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 transition-colors hover:bg-slate-50"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[12px] font-semibold ring-1 ring-inset ${colors.tile}`}
                  >
                    {initials(subject.name)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13.5px] font-medium text-ink">
                      {subject.name}
                    </span>
                    <span className="mt-0.5 block truncate text-[12px] text-ink-faint">
                      {subject.code} · {pluralize(subject.units.length, "unit")} ·{" "}
                      {pluralize(docCount, "document")}
                    </span>
                  </span>
                  <span className="hidden shrink-0 text-[12px] text-ink-faint sm:block">
                    {formatRelativeTime(
                      subject.lastAccessedAt ?? subject.updatedAt,
                    )}
                  </span>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-ink-faint"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </SectionCard>
  );
}
