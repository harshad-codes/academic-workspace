import { FileText, Lock } from "lucide-react";
import type { DocumentRecord } from "../../lib/types";
import { documentKindLabels } from "../../lib/subjectColors";
import { formatDate, formatFileSize } from "../../lib/utils";
import { Badge } from "../ui/Badge";
import { EmptyState } from "../ui/EmptyState";

/** Read-only document list. Uploads arrive with the scanner milestone. */
export function DocumentList({
  documents,
  emptyTitle = "No documents yet",
  emptyDescription = "Documents you add will be listed here.",
}: {
  documents: DocumentRecord[];
  emptyTitle?: string;
  emptyDescription?: string;
}) {
  if (documents.length === 0) {
    return (
      <EmptyState compact icon={FileText} title={emptyTitle} description={emptyDescription} />
    );
  }

  return (
    <ul className="divide-y divide-slate-100">
      {documents.map((document) => (
        <li key={document.id} className="flex items-center gap-3 py-3 first:pt-1 last:pb-1">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-ink-faint ring-1 ring-inset ring-slate-100">
            <FileText className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium text-ink">
              {document.title}
            </p>
            <p className="mt-0.5 truncate text-[11.5px] text-ink-faint">
              {document.fileName} · {document.pages} pages ·{" "}
              {formatFileSize(document.sizeKb)} · Added {formatDate(document.addedAt)}
            </p>
          </div>
          <Badge tone="neutral" className="hidden sm:inline-flex">
            {documentKindLabels[document.kind] ?? document.kind}
          </Badge>
          <span
            className="flex items-center gap-1 text-[11px] text-ink-faint"
            title="Document preview arrives in a later milestone"
          >
            <Lock className="h-3 w-3" aria-hidden="true" />
            <span className="hidden sm:inline">Read only</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
