import { Link } from "react-router-dom";
import { ArrowRight, Table2 } from "lucide-react";
import { SectionCard } from "../ui/Card";
import { EmptyState } from "../ui/EmptyState";
import { useWorkspace } from "../../lib/workspaceStore";
import { subjectColorStyles } from "../../lib/subjectColors";
import { formatRelativeTime } from "../../lib/utils";

export function WorkspaceOverview() {
  const { subjects, documents } = useWorkspace();

  return (
    <SectionCard
      title="Workspace overview"
      description="A single view of every subject, its structure and its material."
      bodyClassName="p-0"
    >
      {subjects.length === 0 ? (
        <div className="p-4">
          <EmptyState
            compact
            icon={Table2}
            title="Nothing to summarise yet"
            description="Once you add subjects, this table shows their units, documents and last access."
          />
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wide text-ink-faint">
                <th scope="col" className="px-5 py-2.5 font-medium">
                  Subject
                </th>
                <th scope="col" className="px-4 py-2.5 font-medium">
                  Semester
                </th>
                <th scope="col" className="px-4 py-2.5 text-right font-medium">
                  Units
                </th>
                <th scope="col" className="px-4 py-2.5 text-right font-medium">
                  Documents
                </th>
                <th scope="col" className="px-5 py-2.5 text-right font-medium">
                  Last opened
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {subjects.map((subject) => {
                const docCount = documents.filter(
                  (document) => document.subjectId === subject.id,
                ).length;
                return (
                  <tr key={subject.id} className="group transition-colors hover:bg-slate-50/70">
                    <td className="px-5 py-3">
                      <Link
                        to={`/subjects/${subject.id}`}
                        className="flex items-center gap-2.5"
                      >
                        <span
                          className={`h-2 w-2 shrink-0 rounded-full ${subjectColorStyles[subject.color].dot}`}
                          aria-hidden="true"
                        />
                        <span className="min-w-0">
                          <span className="block truncate text-[13px] font-medium text-ink group-hover:text-brand-700">
                            {subject.name}
                          </span>
                          <span className="block text-[11.5px] text-ink-faint">
                            {subject.code}
                          </span>
                        </span>
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-[12.5px] text-ink-subtle">
                      {subject.semester}
                    </td>
                    <td className="px-4 py-3 text-right text-[12.5px] tabular-nums text-ink-subtle">
                      {subject.units.length}
                    </td>
                    <td className="px-4 py-3 text-right text-[12.5px] tabular-nums text-ink-subtle">
                      {docCount}
                    </td>
                    <td className="px-5 py-3 text-right text-[12px] text-ink-faint">
                      {formatRelativeTime(
                        subject.lastAccessedAt ?? subject.updatedAt,
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex items-center justify-between border-t border-slate-100 px-5 py-2.5">
        <p className="text-[11.5px] text-ink-faint">
          Units are managed per subject.
        </p>
        <Link
          to="/subjects"
          className="inline-flex items-center gap-1 text-[12px] font-medium text-brand-700 hover:text-brand-800"
        >
          Manage subjects
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </SectionCard>
  );
}
