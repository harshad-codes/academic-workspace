import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";
import { SelectField, TextAreaField, TextField } from "../ui/FormControls";
import { subjectColorOptions, subjectColorStyles } from "../../lib/subjectColors";
import { useWorkspace } from "../../lib/workspaceStore";
import type { Subject, SubjectColor, SubjectDraft } from "../../lib/types";
import { cn } from "../../lib/utils";

const SEMESTERS = Array.from({ length: 8 }, (_, index) => `Semester ${index + 1}`);

interface UnitDraftState {
  id?: string;
  title: string;
  description: string;
}

interface SubjectFormModalProps {
  open: boolean;
  subject: Subject | null;
  onClose: () => void;
  onSubmit: (draft: SubjectDraft) => void;
}

const newUnit = (): UnitDraftState => ({ title: "", description: "" });

interface FormErrors {
  name?: string;
  code?: string;
  units?: string;
}

export function SubjectFormModal({
  open,
  subject,
  onClose,
  onSubmit,
}: SubjectFormModalProps) {
  const { settings, subjects } = useWorkspace();
  // A new subject defaults to the semester the student is currently in.
  const defaultSemester = SEMESTERS.includes(settings.semester)
    ? settings.semester
    : "Semester 5";

  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [semester, setSemester] = useState(defaultSemester);
  const [description, setDescription] = useState("");
  const [color, setColor] = useState<SubjectColor>("indigo");
  const [units, setUnits] = useState<UnitDraftState[]>([newUnit()]);
  const [errors, setErrors] = useState<FormErrors>({});

  // Reset the form each time the dialog opens (or the edited subject changes).
  useEffect(() => {
    if (!open) return;
    setName(subject?.name ?? "");
    setCode(subject?.code ?? "");
    setSemester(subject?.semester ?? defaultSemester);
    setDescription(subject?.description ?? "");
    setColor(subject?.color ?? "indigo");
    setUnits(
      subject && subject.units.length > 0
        ? subject.units.map((unit) => ({
            id: unit.id,
            title: unit.title,
            description: unit.description ?? "",
          }))
        : [newUnit()],
    );
    setErrors({});
  }, [open, subject, defaultSemester]);

  const semesterOptions =
    subject && !SEMESTERS.includes(subject.semester)
      ? [subject.semester, ...SEMESTERS]
      : SEMESTERS;

  const updateUnit = (index: number, patch: Partial<UnitDraftState>) => {
    setUnits((current) =>
      current.map((unit, position) =>
        position === index ? { ...unit, ...patch } : unit,
      ),
    );
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    if (!name.trim()) nextErrors.name = "A subject name is required.";
    if (!code.trim()) {
      nextErrors.code = "A subject code is required.";
    } else {
      const normalisedCode = code.trim().toUpperCase();
      const duplicate = subjects.some(
        (item) =>
          item.id !== subject?.id &&
          item.semester === semester &&
          item.code.trim().toUpperCase() === normalisedCode,
      );
      if (duplicate) {
        nextErrors.code = `Another ${semester} subject already uses ${normalisedCode}.`;
      }
    }

    const untitledRows = units
      .map((unit, index) =>
        !unit.title.trim() && unit.description.trim() ? index + 1 : 0,
      )
      .filter(Boolean);
    if (untitledRows.length > 0) {
      nextErrors.units = `Unit ${untitledRows.join(", unit ")} ${
        untitledRows.length === 1 ? "needs" : "need"
      } a title, or remove its scope note.`;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({
      name,
      code,
      semester,
      description,
      color,
      units: units
        .filter((unit) => unit.title.trim().length > 0)
        .map((unit) => ({
          id: unit.id,
          title: unit.title,
          description: unit.description.trim() || undefined,
        })),
    });
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title={subject ? "Edit subject" : "Add a subject"}
      description={
        subject
          ? "Update the subject details and its units."
          : "Subjects group your units, documents and study material for one course."
      }
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="subject-form">
            {subject ? "Save changes" : "Create subject"}
          </Button>
        </>
      }
    >
      <form
        id="subject-form"
        onSubmit={handleSubmit}
        noValidate
        className="space-y-4"
      >
        <div className="grid gap-4 sm:grid-cols-[1fr_160px]">
          <TextField
            label="Subject name"
            required
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (errors.name) setErrors((current) => ({ ...current, name: undefined }));
            }}
            placeholder="e.g. Operating Systems"
            error={errors.name}
            autoComplete="off"
            maxLength={120}
          />
          <TextField
            label="Subject code"
            required
            value={code}
            onChange={(event) => {
              setCode(event.target.value);
              if (errors.code) setErrors((current) => ({ ...current, code: undefined }));
            }}
            placeholder="CS-302"
            error={errors.code}
            autoComplete="off"
            maxLength={20}
            hint={errors.code ? undefined : "As used on your timetable"}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_160px]">
          <SelectField
            label="Semester"
            value={semester}
            onChange={(event) => setSemester(event.target.value)}
          >
            {semesterOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </SelectField>

          <fieldset>
            <legend className="mb-1.5 text-[13px] font-medium text-ink">Accent</legend>
            <div className="flex h-10 items-center gap-1.5">
              {subjectColorOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setColor(option)}
                  aria-label={subjectColorStyles[option].label}
                  aria-pressed={color === option}
                  className={cn(
                    "h-6 w-6 rounded-full ring-2 ring-offset-2 transition-transform hover:scale-105",
                    subjectColorStyles[option].swatch,
                    color === option ? "ring-slate-400" : "ring-transparent",
                  )}
                />
              ))}
            </div>
          </fieldset>
        </div>

        <TextAreaField
          label="Description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="What does this subject cover?"
          rows={3}
        />

        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[13px] font-medium text-ink">Units</p>
              <p className="text-[12px] text-ink-faint">
                Organise the syllabus into units. Blank rows are ignored.
              </p>
            </div>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setUnits((current) => [...current, newUnit()])}
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add unit
            </Button>
          </div>

          <div className="mt-3 space-y-2">
            {units.map((unit, index) => (
              <div
                key={unit.id ?? `new-${index}`}
                className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-2.5 sm:flex-row sm:items-start"
              >
                <span className="mt-2 hidden h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[11px] font-semibold text-ink-subtle sm:flex">
                  {index + 1}
                </span>
                <div className="flex-1 space-y-2">
                  <input
                    value={unit.title}
                    onChange={(event) =>
                      updateUnit(index, { title: event.target.value })
                    }
                    placeholder={`Unit ${index + 1} title`}
                    aria-label={`Unit ${index + 1} title`}
                    maxLength={120}
                    className="h-9 w-full rounded-md border border-slate-200 px-2.5 text-[13px] text-ink placeholder:text-ink-faint focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                  />
                  <input
                    value={unit.description}
                    onChange={(event) =>
                      updateUnit(index, { description: event.target.value })
                    }
                    placeholder="Optional scope note"
                    aria-label={`Unit ${index + 1} description`}
                    maxLength={280}
                    className="h-8 w-full rounded-md border border-slate-200 px-2.5 text-[12px] text-ink placeholder:text-ink-faint focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setUnits((current) =>
                      current.length === 1
                        ? [newUnit()]
                        : current.filter((_, position) => position !== index),
                    )
                  }
                  className="self-start rounded-md p-1.5 text-ink-faint transition-colors hover:bg-rose-50 hover:text-rose-600"
                  aria-label={`Remove unit ${index + 1}`}
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          {errors.units ? (
            <p role="alert" className="mt-2 text-[12px] font-medium text-rose-600">
              {errors.units}
            </p>
          ) : null}
        </div>
      </form>
    </Modal>
  );
}
