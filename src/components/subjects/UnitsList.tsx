import { Layers } from "lucide-react";
import type { SubjectUnit } from "../../lib/types";
import { EmptyState } from "../ui/EmptyState";

export function UnitsList({ units }: { units: SubjectUnit[] }) {
  if (units.length === 0) {
    return (
      <EmptyState
        compact
        icon={Layers}
        title="No units yet"
        description="Edit this subject to break its syllabus into units."
      />
    );
  }

  return (
    <ol className="divide-y divide-slate-100">
      {units.map((unit, index) => (
        <li key={unit.id} className="flex gap-3 px-1 py-3 first:pt-1 last:pb-1">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[11px] font-semibold text-ink-subtle">
            {index + 1}
          </span>
          <div className="min-w-0">
            <p className="text-[13.5px] font-medium leading-snug text-ink">
              {unit.title}
            </p>
            {unit.description ? (
              <p className="mt-0.5 text-[12.5px] leading-relaxed text-ink-subtle">
                {unit.description}
              </p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
