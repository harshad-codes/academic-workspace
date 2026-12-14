import { Link } from "react-router-dom";
import { ArrowRight, FileText, Layers, Pencil, Trash2 } from "lucide-react";
import type { Subject } from "../../lib/types";
import { subjectColorStyles } from "../../lib/subjectColors";
import { cn, formatRelativeTime, initials, pluralize } from "../../lib/utils";
import { Badge } from "../ui/Badge";

interface SubjectCardProps {
  subject: Subject;
  documentCount: number;
  onEdit: (subject: Subject) => void;
  onDelete: (subject: Subject) => void;
}

export function SubjectCard({
  subject,
  documentCount,
  onEdit,
  onDelete,
}: SubjectCardProps) {
  const colors = subjectColorStyles[subject.color];

  return (
    <article className="group flex flex-col rounded-xl border border-slate-200 bg-white shadow-card transition-shadow hover:shadow-raised">
      <div className="flex-1 p-5">
        <div className="flex items-start justify-between gap-2">
          <span
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-lg text-[13px] font-semibold ring-1 ring-inset",
              colors.tile,
            )}
            aria-hidden="true"
          >
            {initials(subject.name)}
          </span>

          <div className="flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => onEdit(subject)}
              className="rounded-md p-1.5 text-ink-faint transition-colors hover:bg-slate-100 hover:text-ink"
              aria-label={`Edit ${subject.name}`}
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(subject)}
              className="rounded-md p-1.5 text-ink-faint transition-colors hover:bg-rose-50 hover:text-rose-600"
              aria-label={`Delete ${subject.name}`}
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <h3 className="mt-3.5 text-[15px] font-semibold leading-snug text-ink">
          <Link
            to={`/subjects/${subject.id}`}
            className="hover:text-brand-700 focus-visible:text-brand-700"
          >
            {subject.name}
          </Link>
        </h3>

        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          <Badge tone="neutral">{subject.code}</Badge>
          <span className="text-[11.5px] text-ink-faint">{subject.semester}</span>
        </div>

        <p className="mt-2.5 line-clamp-2 text-[12.5px] leading-relaxed text-ink-muted">
          {subject.description || "No description added yet."}
        </p>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-slate-100 px-5 py-3">
        <div className="flex items-center gap-3 text-[11.5px] text-ink-faint">
          <span className="inline-flex items-center gap-1">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            {pluralize(subject.units.length, "unit")}
          </span>
          <span className="inline-flex items-center gap-1">
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            {pluralize(documentCount, "doc")}
          </span>
        </div>
        <Link
          to={`/subjects/${subject.id}`}
          className="inline-flex items-center gap-1 text-[12px] font-medium text-brand-700 hover:text-brand-800"
        >
          Open
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <p className="sr-only">
        Last opened {formatRelativeTime(subject.lastAccessedAt ?? subject.updatedAt)}
      </p>
    </article>
  );
}
