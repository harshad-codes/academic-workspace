import { useState } from "react";
import { Activity, BookOpen, FileText, Layers } from "lucide-react";
import { WelcomePanel } from "../components/dashboard/WelcomePanel";
import { QuickActions } from "../components/dashboard/QuickActions";
import { RecentSubjects } from "../components/dashboard/RecentSubjects";
import { RecentActivity } from "../components/dashboard/RecentActivity";
import { WorkspaceOverview } from "../components/dashboard/WorkspaceOverview";
import { StatCard } from "../components/ui/StatCard";
import { PageSkeleton } from "../components/ui/Skeleton";
import { SubjectFormModal } from "../components/subjects/SubjectFormModal";
import { useToast } from "../components/ui/Toast";
import { useWorkspace } from "../lib/workspaceStore";
import type { SubjectDraft } from "../lib/types";

export function DashboardPage() {
  const { status, stats, addSubject } = useWorkspace();
  const { notify } = useToast();
  const [formOpen, setFormOpen] = useState(false);

  if (status === "loading") return <PageSkeleton />;

  const handleCreate = (draft: SubjectDraft) => {
    const subject = addSubject(draft);
    setFormOpen(false);
    notify({
      title: "Subject created",
      description: `${subject.name} is ready in My Subjects.`,
    });
  };

  return (
    <div className="space-y-6">
      <WelcomePanel onAddSubject={() => setFormOpen(true)} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Subjects"
          value={stats.subjectCount}
          icon={BookOpen}
          caption="Courses in this workspace"
        />
        <StatCard
          label="Documents"
          value={stats.documentCount}
          icon={FileText}
          caption="Sample material available"
        />
        <StatCard
          label="Units"
          value={stats.unitCount}
          icon={Layers}
          caption="Syllabus units organised"
        />
        <StatCard
          label="Updates this week"
          value={stats.updatesThisWeek}
          icon={Activity}
          caption="Recorded workspace activity"
        />
      </div>

      <section aria-labelledby="quick-actions-heading" className="space-y-3">
        <h2
          id="quick-actions-heading"
          className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-faint"
        >
          Quick actions
        </h2>
        <QuickActions onAddSubject={() => setFormOpen(true)} />
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <RecentSubjects />
        <RecentActivity />
      </div>

      <WorkspaceOverview />

      <SubjectFormModal
        open={formOpen}
        subject={null}
        onClose={() => setFormOpen(false)}
        onSubmit={handleCreate}
      />
    </div>
  );
}
