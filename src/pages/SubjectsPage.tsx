import { useMemo, useState } from "react";
import { BookOpen, Plus, Search, X } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { PageSkeleton } from "../components/ui/Skeleton";
import { EmptyState } from "../components/ui/EmptyState";
import { Button } from "../components/ui/Button";
import { SubjectCard } from "../components/subjects/SubjectCard";
import { SubjectFormModal } from "../components/subjects/SubjectFormModal";
import { DeleteSubjectDialog } from "../components/subjects/DeleteSubjectDialog";
import { useToast } from "../components/ui/Toast";
import { useWorkspace } from "../lib/workspaceStore";
import type { Subject, SubjectDraft } from "../lib/types";
import { pluralize } from "../lib/utils";

export function SubjectsPage() {
  const { status, subjects, documents, addSubject, updateSubject, deleteSubject } =
    useWorkspace();
  const { notify } = useToast();

  const [query, setQuery] = useState("");
  const [semesterFilter, setSemesterFilter] = useState("all");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Subject | null>(null);
  const [pendingDelete, setPendingDelete] = useState<Subject | null>(null);

  const semesters = useMemo(
    () => Array.from(new Set(subjects.map((subject) => subject.semester))).sort(),
    [subjects],
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return subjects.filter((subject) => {
      const matchesTerm =
        term.length === 0 ||
        subject.name.toLowerCase().includes(term) ||
        subject.code.toLowerCase().includes(term) ||
        subject.description.toLowerCase().includes(term);
      const matchesSemester =
        semesterFilter === "all" || subject.semester === semesterFilter;
      return matchesTerm && matchesSemester;
    });
  }, [subjects, query, semesterFilter]);

  const documentCountFor = (subjectId: string) =>
    documents.filter((document) => document.subjectId === subjectId).length;

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const handleSubmit = (draft: SubjectDraft) => {
    if (editing) {
      updateSubject(editing.id, draft);
      notify({
        title: "Subject updated",
        description: `${draft.name.trim()} has been saved.`,
      });
    } else {
      const subject = addSubject(draft);
      notify({
        title: "Subject created",
        description: `${subject.name} was added to your workspace.`,
      });
    }
    setFormOpen(false);
    setEditing(null);
  };

  const handleDelete = () => {
    if (!pendingDelete) return;
    const name = pendingDelete.name;
    deleteSubject(pendingDelete.id);
    setPendingDelete(null);
    notify({
      title: "Subject deleted",
      description: `${name} and its linked records were removed.`,
    });
  };

  if (status === "loading") return <PageSkeleton />;

  const hasFilters = query.trim().length > 0 || semesterFilter !== "all";

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Subjects"
        description="Organise the semester into subjects, each with its own units and documents."
        actions={
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add subject
          </Button>
        }
      />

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
            placeholder="Search by name, code or topic"
            aria-label="Search subjects"
            className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="semester-filter" className="sr-only">
            Filter by semester
          </label>
          <select
            id="semester-filter"
            value={semesterFilter}
            onChange={(event) => setSemesterFilter(event.target.value)}
            className="h-10 rounded-lg border border-slate-200 bg-white px-3 pr-8 text-[13px] text-ink focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
          >
            <option value="all">All semesters</option>
            {semesters.map((semester) => (
              <option key={semester} value={semester}>
                {semester}
              </option>
            ))}
          </select>
          {hasFilters ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setQuery("");
                setSemesterFilter("all");
              }}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Clear
            </Button>
          ) : null}
        </div>
      </div>

      <p className="text-[12px] text-ink-faint">
        Showing {pluralize(filtered.length, "subject")}
        {hasFilters ? ` of ${subjects.length}` : ""}
      </p>

      {subjects.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No subjects in your workspace"
          description="Create your first subject to organise units, documents and study material."
          action={
            <Button onClick={openCreate}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add your first subject
            </Button>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No subjects match your filters"
          description="Try a different search term or clear the semester filter."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setQuery("");
                setSemesterFilter("all");
              }}
            >
              Clear filters
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((subject) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              documentCount={documentCountFor(subject.id)}
              onEdit={(item) => {
                setEditing(item);
                setFormOpen(true);
              }}
              onDelete={(item) => setPendingDelete(item)}
            />
          ))}
        </div>
      )}

      <SubjectFormModal
        open={formOpen}
        subject={editing}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        onSubmit={handleSubmit}
      />

      <DeleteSubjectDialog
        subject={pendingDelete}
        documentCount={
          pendingDelete ? documentCountFor(pendingDelete.id) : 0
        }
        onConfirm={handleDelete}
        onClose={() => setPendingDelete(null)}
      />
    </div>
  );
}
