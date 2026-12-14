import { ConfirmDialog } from "../ui/ConfirmDialog";
import type { Subject } from "../../lib/types";
import { pluralize } from "../../lib/utils";

interface DeleteSubjectDialogProps {
  subject: Subject | null;
  documentCount: number;
  onConfirm: () => void;
  onClose: () => void;
}

export function DeleteSubjectDialog({
  subject,
  documentCount,
  onConfirm,
  onClose,
}: DeleteSubjectDialogProps) {
  if (!subject) return null;

  const detail =
    documentCount > 0
      ? ` Its ${pluralize(documentCount, "linked document")} will be removed as well.`
      : "";

  return (
    <ConfirmDialog
      open
      title="Delete subject?"
      description={`“${subject.name}” and its ${pluralize(
        subject.units.length,
        "unit",
      )} will be removed from your workspace.${detail} This action cannot be undone.`}
      confirmLabel="Delete subject"
      onConfirm={onConfirm}
      onClose={onClose}
    />
  );
}
