import { useEffect, useState } from "react";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";
import { TextAreaField, TextField } from "../ui/FormControls";
import type { SubjectUnit, UnitDraft } from "../../lib/types";

interface UnitFormModalProps {
  open: boolean;
  /** The unit being edited, or null when adding a new one. */
  unit: SubjectUnit | null;
  /** Position used in the placeholder, e.g. "Unit 3 · Trees". */
  unitNumber: number;
  subjectName: string;
  onClose: () => void;
  onSubmit: (draft: UnitDraft) => void;
}

export function UnitFormModal({
  open,
  unit,
  unitNumber,
  subjectName,
  onClose,
  onSubmit,
}: UnitFormModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | undefined>();

  // Start each dialog with the unit's current values.
  useEffect(() => {
    if (!open) return;
    setTitle(unit?.title ?? "");
    setDescription(unit?.description ?? "");
    setError(undefined);
  }, [open, unit]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) {
      setError("A unit title is required.");
      return;
    }
    onSubmit({ id: unit?.id, title, description });
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={unit ? "Edit unit" : "Add a unit"}
      description={
        unit
          ? `Update this unit in ${subjectName}.`
          : `Break ${subjectName} into teachable sections.`
      }
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="unit-form">
            {unit ? "Save changes" : "Add unit"}
          </Button>
        </>
      }
    >
      <form id="unit-form" onSubmit={handleSubmit} noValidate className="space-y-4">
        <TextField
          label="Unit title"
          required
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            if (error) setError(undefined);
          }}
          placeholder={`e.g. Unit ${unitNumber} · Graphs`}
          error={error}
          autoComplete="off"
          maxLength={120}
        />
        <TextAreaField
          label="Scope note"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Topics this unit covers"
          rows={3}
          maxLength={280}
          hint="Optional. A short reminder of what this unit covers."
        />
      </form>
    </Modal>
  );
}
