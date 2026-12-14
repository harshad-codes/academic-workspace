import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  FileText,
  Layers,
  Pencil,
  Plus,
  ScanLine,
  Trash2,
} from "lucide-react";
import { SectionCard } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { ConfirmDialog } from "../components/ui/ConfirmDialog";
import { EmptyState } from "../components/ui/EmptyState";
import { PageSkeleton } from "../components/ui/Skeleton";
import { UnitsList } from "../components/subjects/UnitsList";
import { UnitFormModal } from "../components/subjects/UnitFormModal";
import { DocumentList } from "../components/subjects/DocumentList";
import { SubjectFormModal } from "../components/subjects/SubjectFormModal";
import { DeleteSubjectDialog } from "../components/subjects/DeleteSubjectDialog";
import { useToast } from "../components/ui/Toast";
import { useWorkspace } from "../lib/workspaceStore";
import { subjectColorStyles } from "../lib/subjectColors";
import { formatDate, formatRelativeTime, pluralize } from "../lib/utils";
import type { SubjectDraft, SubjectUnit, UnitDraft } from "../lib/types";

export function SubjectDetailPage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const {
    status,
    getSubject,
    documents,
    openSubject,
    updateSubject,
    deleteSubject,
    addUnit,
    updateUnit,
    deleteUnit,
  } = useWorkspace();
  const { notify } = useToast();

  const [formOpen, setFormOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [unitFormOpen, setUnitFormOpen] = useState(false);
  const [editingUnit, setEditingUnit] = useState<SubjectUnit | null>(null);
  const [pendingUnitDelete, setPendingUnitDelete] = useState<SubjectUnit | null>(
    null,
  );

  const subject = getSubject(id);

  // Record the visit once per subject id (the store de-duplicates rapid repeats
  // and ignores unknown ids, so this stays stable while the subject updates).
  useEffect(() => {
    openSubject(id);
  }, [id, openSubject]);

  if (status === "loading") return <PageSkeleton />;

  if (!subject) {
    return (
      <EmptyState
        icon={BookOpen}
        title="Subject not found"
        description="This subject may have been deleted, or the link is out of date."
        action={
          <Link
            to="/subjects"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-600 px-4 text-sm font-medium text-white hover:bg-brand-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to My Subjects
          </Link>
        }
      />
    );
  }

  const subjectDocuments = documents.filter(
    (document) => document.subjectId === subject.id,
  );
  const colors = subjectColorStyles[subject.color];

  const handleSave = (draft: SubjectDraft) => {
    updateSubject(subject.id, draft);
    setFormOpen(false);
    notify({ title: "Subject updated", description: `${draft.name.trim()} has been saved.` });
  };

  const handleDelete = () => {
    deleteSubject(subject.id);
    setConfirmDelete(false);
    notify({
      title: "Subject deleted",
      description: `${subject.name} and its linked records were removed.`,
    });
    navigate("/subjects");
  };

  const openUnitForm = (unit: SubjectUnit | null) => {
    setEditingUnit(unit);
    setUnitFormOpen(true);
  };

  const handleUnitSubmit = (draft: UnitDraft) => {
    if (editingUnit) {
      updateUnit(subject.id, editingUnit.id, draft);
      notify({
        title: "Unit updated",
        description: `${draft.title.trim()} has been saved.`,
      });
    } else {
      addUnit(subject.id, draft);
      notify({
        title: "Unit added",
        description: `${draft.title.trim()} was added to ${subject.name}.`,
      });
    }
    setUnitFormOpen(false);
    setEditingUnit(null);
  };

  const handleUnitDelete = () => {
    if (!pendingUnitDelete) return;
    deleteUnit(subject.id, pendingUnitDelete.id);
    notify({
      title: "Unit deleted",
      description: `${pendingUnitDelete.title} was removed from ${subject.name}.`,
    });
    setPendingUnitDelete(null);
  };

  const editingUnitNumber = editingUnit
    ? subject.units.findIndex((unit) => unit.id === editingUnit.id) + 1
    : subject.units.length + 1;

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/subjects"
          className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink-subtle transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          My Subjects
        </Link>

        <div className="mt-3 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-3.5">
            <span
              className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ${colors.tile}`}
              aria-hidden="true"
            >
              <BookOpen className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[22px] font-semibold leading-tight text-ink sm:text-2xl">
                  {subject.name}
                </h1>
                <Badge tone="neutral">{subject.code}</Badge>
                <Badge tone="brand">{subject.semester}</Badge>
              </div>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-muted">
                {subject.description || "No description added yet."}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Button variant="secondary" size="sm" onClick={() => setFormOpen(true)}>
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Edit
            </Button>
            <Button
              variant="secondary"
              size="sm"
              className="text-rose-600 hover:border-rose-200 hover:bg-rose-50"
              onClick={() => setConfirmDelete(true)}
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Delete
            </Button>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-card">
          <p className="flex items-center gap-1.5 text-[11.5px] uppercase tracking-wide text-ink-faint">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Units
          </p>
          <p className="mt-1.5 text-2xl font-semibold tabular-nums text-ink">
            {subject.units.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-card">
          <p className="flex items-center gap-1.5 text-[11.5px] uppercase tracking-wide text-ink-faint">
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Documents
          </p>
          <p className="mt-1.5 text-2xl font-semibold tabular-nums text-ink">
            {subjectDocuments.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-card">
          <p className="text-[11.5px] uppercase tracking-wide text-ink-faint">
            Last opened
          </p>
          <p className="mt-1.5 text-[15px] font-medium text-ink">
            {formatRelativeTime(subject.lastAccessedAt ?? subject.updatedAt)}
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <SectionCard
          title="Units"
          description={`${pluralize(subject.units.length, "unit")} in this subject`}
          className="lg:col-span-2"
          action={
            <Button
              size="sm"
              variant="secondary"
              onClick={() => openUnitForm(null)}
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add unit
            </Button>
          }
        >
          <UnitsList
            units={subject.units}
            onAdd={() => openUnitForm(null)}
            onEdit={openUnitForm}
            onDelete={setPendingUnitDelete}
          />
        </SectionCard>

        <SectionCard title="Subject details">
          <dl className="space-y-3 text-[13px]">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ink-faint">Code</dt>
              <dd className="font-medium text-ink">{subject.code}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ink-faint">Semester</dt>
              <dd className="font-medium text-ink">{subject.semester}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ink-faint">Created</dt>
              <dd className="text-ink-muted">{formatDate(subject.createdAt)}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ink-faint">Updated</dt>
              <dd className="text-ink-muted">{formatDate(subject.updatedAt)}</dd>
            </div>
          </dl>

          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50/70 p-3">
            <p className="flex items-center gap-1.5 text-[12px] font-medium text-ink-muted">
              <ScanLine className="h-3.5 w-3.5" aria-hidden="true" />
              Scanned material
            </p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-ink-faint">
              Adding scanned pages to a subject arrives with the Smart Notes
              Scanner milestone.
            </p>
          </div>
        </SectionCard>
      </div>

      <SectionCard
        title="Documents"
        description="Material linked to this subject"
        bodyClassName="p-5"
      >
        <DocumentList
          documents={subjectDocuments}
          emptyTitle="No documents linked yet"
          emptyDescription="Sample documents are linked to other subjects in this demo workspace."
        />
      </SectionCard>

      <SubjectFormModal
        open={formOpen}
        subject={subject}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSave}
      />

      <DeleteSubjectDialog
        subject={confirmDelete ? subject : null}
        documentCount={subjectDocuments.length}
        onConfirm={handleDelete}
        onClose={() => setConfirmDelete(false)}
      />

      <UnitFormModal
        open={unitFormOpen}
        unit={editingUnit}
        unitNumber={editingUnitNumber}
        subjectName={subject.name}
        onClose={() => {
          setUnitFormOpen(false);
          setEditingUnit(null);
        }}
        onSubmit={handleUnitSubmit}
      />

      <ConfirmDialog
        open={pendingUnitDelete !== null}
        title="Delete unit?"
        description={
          pendingUnitDelete
            ? `“${pendingUnitDelete.title}” will be removed from ${subject.name}. This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete unit"
        onConfirm={handleUnitDelete}
        onClose={() => setPendingUnitDelete(null)}
      />
    </div>
  );
}
