import {
  FilePlus2,
  FolderPlus,
  History,
  PencilLine,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { SectionCard } from "../ui/Card";
import { EmptyState } from "../ui/EmptyState";
import { useWorkspace } from "../../lib/workspaceStore";
import type { ActivityKind } from "../../lib/types";
import { formatRelativeTime } from "../../lib/utils";

const activityIcons: Record<ActivityKind, typeof History> = {
  "subject-created": FolderPlus,
  "subject-updated": PencilLine,
  "subject-deleted": Trash2,
  "subject-opened": History,
  "document-added": FilePlus2,
  "workspace-reset": RotateCcw,
};

export function RecentActivity() {
  const { activity } = useWorkspace();
  const recent = activity.slice(0, 6);

  return (
    <SectionCard
      title="Recent activity"
      description="A running log of changes in this workspace."
      bodyClassName="p-2"
    >
      {recent.length === 0 ? (
        <div className="p-3">
          <EmptyState
            compact
            icon={History}
            title="No activity yet"
            description="Adding a subject or opening one will start your activity log."
          />
        </div>
      ) : (
        <ol className="divide-y divide-slate-100">
          {recent.map((event) => {
            const Icon = activityIcons[event.kind] ?? History;
            return (
              <li key={event.id} className="flex items-start gap-3 px-3 py-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-50 text-ink-faint ring-1 ring-inset ring-slate-100">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] leading-snug text-ink-muted">
                    {event.message}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-ink-faint">
                    {formatRelativeTime(event.at)}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </SectionCard>
  );
}
