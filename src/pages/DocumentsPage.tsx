import { useMemo, useState } from "react";
import { FileText, Search, Upload } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeader } from "../components/ui/PageHeader";
import { PageSkeleton } from "../components/ui/Skeleton";
import { EmptyState } from "../components/ui/EmptyState";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { useWorkspace } from "../lib/workspaceStore";
import { documentKindLabels } from "../lib/subjectColors";
import { formatDate, formatFileSize, pluralize } from "../lib/utils";

export function DocumentsPage() {
  const { status, documents, subjects } = useWorkspace();
  const [query, setQuery] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("all");

  const subjectName = (subjectId: string) =>
    subjects.find((subject) => subject.id === subjectId)?.name ?? "Unassigned";

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return documents
      .filter((document) => {
        const matchesTerm =
          term.length === 0 ||
          document.title.toLowerCase().includes(term) ||
          document.fileName.toLowerCase().includes(term);
        const matchesSubject =
          subjectFilter === "all" || document.subjectId === subjectFilter;
        return matchesTerm && matchesSubject;
      })
      .sort(
        (a, b) => new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime(),
      );
  }, [documents, query, subjectFilter]);

  if (status === "loading") return <PageSkeleton />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Document Library"
        description="Every document in the workspace, organised by the subject it belongs to."
        actions={
          <Button disabled title="Uploads arrive with the Smart Notes Scanner milestone">
            <Upload className="h-4 w-4" aria-hidden="true" />
            Upload document
          </Button>
        }
      />

      <div className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3">
        <FileText className="mt-0.5 h-4 w-4 shrink-0 text-ink-faint" aria-hidden="true" />
        <p className="text-[12.5px] leading-relaxed text-ink-muted">
          This milestone shows sample document records. Uploading, scanning and
          previewing files are part of the Smart Notes Scanner milestone and are
          not available yet.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search documents"
            aria-label="Search documents"
            className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </div>

        <div>
          <label htmlFor="document-subject-filter" className="sr-only">
            Filter by subject
          </label>
          <select
            id="document-subject-filter"
            value={subjectFilter}
            onChange={(event) => setSubjectFilter(event.target.value)}
            className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 pr-8 text-[13px] text-ink focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100 sm:w-64"
          >
            <option value="all">All subjects</option>
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-[12px] text-ink-faint">
        Showing {pluralize(filtered.length, "document")}
      </p>

      {filtered.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No documents found"
          description={
            documents.length === 0
              ? "Documents added to a subject will appear here."
              : "No document matches this search. Try a different term or subject."
          }
          action={
            documents.length > 0 ? (
              <Button
                variant="secondary"
                onClick={() => {
                  setQuery("");
                  setSubjectFilter("all");
                }}
              >
                Clear filters
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/60 text-[11px] uppercase tracking-wide text-ink-faint">
                  <th scope="col" className="px-5 py-3 font-medium">Document</th>
                  <th scope="col" className="px-4 py-3 font-medium">Subject</th>
                  <th scope="col" className="px-4 py-3 font-medium">Type</th>
                  <th scope="col" className="px-4 py-3 text-right font-medium">Pages</th>
                  <th scope="col" className="px-5 py-3 text-right font-medium">Added</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((document) => (
                  <tr key={document.id} className="transition-colors hover:bg-slate-50/70">
                    <td className="px-5 py-3">
                      <p className="text-[13px] font-medium text-ink">{document.title}</p>
                      <p className="mt-0.5 text-[11.5px] text-ink-faint">
                        {document.fileName} · {formatFileSize(document.sizeKb)}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-[12.5px]">
                      <Link
                        to={`/subjects/${document.subjectId}`}
                        className="text-ink-muted hover:text-brand-700"
                      >
                        {subjectName(document.subjectId)}
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <Badge tone="neutral">
                        {documentKindLabels[document.kind] ?? document.kind}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right text-[12.5px] tabular-nums text-ink-subtle">
                      {document.pages}
                    </td>
                    <td className="px-5 py-3 text-right text-[12px] text-ink-faint">
                      {formatDate(document.addedAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
