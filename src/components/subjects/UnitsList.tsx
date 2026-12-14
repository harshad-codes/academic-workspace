import { Layers, Pencil, Plus, Trash2 } from "lucide-react";
import type { SubjectUnit } from "../../lib/types";
import { EmptyState } from "../ui/EmptyState";
import { Button } from "../ui/Button";

interface UnitsListProps {
  units: SubjectUnit[];
  onAdd?: () => void;
  onEdit?: (unit: SubjectUnit) => void;
  onDelete?: (unit: SubjectUnit) => void;
}

export function UnitsList({ units, onAdd, onEdit, onDelete }: UnitsListProps) {
  if (units.length === 0) {
    return (
      <EmptyState
        compact
        icon={Layers}
        title="No units yet"
        description="Add units to break this subject's syllabus into teachable sections."
        action={
          onAdd ? (
            <Button size="sm" variant="secondary" onClick={onAdd}>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add first unit
            </Button>
          ) : undefined
        }
      />
    );
  }

  return (
    <ol className="divide-y divide-slate-100">
      {units.map((unit, index) => (
        <li
          key={unit.id}
          className="flex items-start gap-3 px-1 py-3 first:pt-1 last:pb-1"
        >
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[11px] font-semibold text-ink-subtle">
            {index + 1}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[13.5px] font-medium leading-snug text-ink">
              {unit.title}
            </p>
            {unit.description ? (
              <p className="mt-0.5 text-[12.5px] leading-relaxed text-ink-subtle">
                {unit.description}
              </p>
            ) : null}
          </div>
          {onEdit || onDelete ? (
            <div className="flex shrink-0 items-center gap-0.5">
              {onEdit ? (
                <button
                  type="button"
                  onClick={() => onEdit(unit)}
                  className="rounded-md p-1.5 text-ink-faint transition-colors hover:bg-slate-100 hover:text-ink"
                  aria-label={`Edit ${unit.title}`}
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : null}
              {onDelete ? (
                <button
                  type="button"
                  onClick={() => onDelete(unit)}
                  className="rounded-md p-1.5 text-ink-faint transition-colors hover:bg-rose-50 hover:text-rose-600"
                  aria-label={`Delete ${unit.title}`}
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
