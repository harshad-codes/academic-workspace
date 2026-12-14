import { useEffect, useState } from "react";
import { Database, RotateCcw, ShieldCheck, UserRound } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { SectionCard } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { SelectField, TextField } from "../components/ui/FormControls";
import { ConfirmDialog } from "../components/ui/ConfirmDialog";
import { Badge } from "../components/ui/Badge";
import { useToast } from "../components/ui/Toast";
import { useWorkspace } from "../lib/workspaceStore";
import { pluralize } from "../lib/utils";

const SEMESTERS = Array.from({ length: 8 }, (_, index) => `Semester ${index + 1}`);

export function SettingsPage() {
  const { settings, stats, activity, updateSettings, resetDemoData } = useWorkspace();
  const { notify } = useToast();

  const [form, setForm] = useState(settings);
  const [nameError, setNameError] = useState<string | undefined>();
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const semesterOptions = SEMESTERS.includes(form.semester)
    ? SEMESTERS
    : [form.semester, ...SEMESTERS];

  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.displayName.trim()) {
      setNameError("A display name is required.");
      return;
    }
    setNameError(undefined);
    updateSettings({
      displayName: form.displayName.trim(),
      institution: form.institution.trim(),
      programme: form.programme.trim(),
      semester: form.semester,
    });
    notify({ title: "Settings saved", description: "Your profile has been updated." });
  };

  const handleReset = () => {
    resetDemoData();
    setConfirmReset(false);
    notify({
      title: "Demonstration data restored",
      description: "The sample subjects, documents and activity are back.",
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Your student profile, workspace data and details about this build."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <SectionCard
          title="Student profile"
          description="Shown across the workspace and in the dashboard greeting."
          className="lg:col-span-1"
        >
          <form onSubmit={handleSave} className="space-y-4">
            <TextField
              label="Display name"
              required
              value={form.displayName}
              onChange={(event) =>
                setForm((current) => ({ ...current, displayName: event.target.value }))
              }
              error={nameError}
              placeholder="Your name"
            />
            <TextField
              label="Institution"
              value={form.institution}
              onChange={(event) =>
                setForm((current) => ({ ...current, institution: event.target.value }))
              }
              placeholder="University or college"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                label="Programme"
                value={form.programme}
                onChange={(event) =>
                  setForm((current) => ({ ...current, programme: event.target.value }))
                }
                placeholder="B.Tech · Computer Science"
              />
              <SelectField
                label="Current semester"
                value={form.semester}
                onChange={(event) =>
                  setForm((current) => ({ ...current, semester: event.target.value }))
                }
              >
                {semesterOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </SelectField>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <Button type="submit">
                <UserRound className="h-4 w-4" aria-hidden="true" />
                Save changes
              </Button>
            </div>
          </form>
        </SectionCard>

        <SectionCard
          title="Workspace data"
          description="What is stored in this browser right now."
          className="lg:col-span-1"
        >
          <dl className="grid grid-cols-3 gap-3">
            {[
              { label: "Subjects", value: stats.subjectCount },
              { label: "Documents", value: stats.documentCount },
              { label: "Activity", value: activity.length },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-slate-200 bg-slate-50/60 px-3 py-3"
              >
                <dt className="text-[11px] uppercase tracking-wide text-ink-faint">
                  {item.label}
                </dt>
                <dd className="mt-1 text-xl font-semibold tabular-nums text-ink">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-4 flex items-start gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-3">
            <Database className="mt-0.5 h-4 w-4 shrink-0 text-ink-faint" aria-hidden="true" />
            <p className="text-[12px] leading-relaxed text-ink-muted">
              This milestone stores the workspace locally in your browser. Nothing
              leaves this device, and clearing site data removes it.
            </p>
          </div>

          <div className="mt-4 border-t border-slate-100 pt-4">
            <p className="text-[13px] font-medium text-ink">Demonstration data</p>
            <p className="mt-0.5 text-[12px] leading-relaxed text-ink-faint">
              {pluralize(stats.subjectCount, "subject")} and{" "}
              {pluralize(stats.documentCount, "document")} are preloaded for
              demonstration. Resetting replaces everything with that sample set.
            </p>
            <Button
              variant="secondary"
              size="sm"
              className="mt-3"
              onClick={() => setConfirmReset(true)}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset demonstration data
            </Button>
          </div>
        </SectionCard>
      </div>

      <SectionCard
        title="About this build"
        description="Milestone 1 — workspace foundation"
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="neutral">Version 0.1.0</Badge>
          <Badge tone="brand">Milestone 1 of 6</Badge>
          <Badge tone="success">
            <ShieldCheck className="h-3 w-3" aria-hidden="true" />
            No secrets or external services
          </Badge>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-faint">
              Included
            </p>
            <ul className="mt-2 space-y-1.5 text-[12.5px] leading-relaxed text-ink-muted">
              <li>Application layout and navigation</li>
              <li>Dashboard with workspace overview</li>
              <li>Subject management with units</li>
              <li>Document library (sample records)</li>
              <li>Demonstration data</li>
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-faint">
              Not in this build
            </p>
            <ul className="mt-2 space-y-1.5 text-[12.5px] leading-relaxed text-ink-muted">
              <li>OCR and handwriting recognition</li>
              <li>Notes generation (no language model)</li>
              <li>Knowledge base search and retrieval</li>
              <li>Study and examination assistants</li>
              <li>File upload and document preview</li>
            </ul>
          </div>
        </div>
      </SectionCard>

      <ConfirmDialog
        open={confirmReset}
        title="Reset demonstration data?"
        description="This replaces the current subjects, documents, activity and profile with the original sample workspace. Any subjects you added will be removed."
        confirmLabel="Reset workspace"
        onConfirm={handleReset}
        onClose={() => setConfirmReset(false)}
      />
    </div>
  );
}
