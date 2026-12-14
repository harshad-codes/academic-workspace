import { Link } from "react-router-dom";
import { ArrowUpRight, Plus, ScanLine, FileText, GraduationCap } from "lucide-react";
import { cn, pluralize } from "../../lib/utils";
import { Badge } from "../ui/Badge";
import { useWorkspace } from "../../lib/workspaceStore";

interface QuickAction {
  title: string;
  description: string;
  to?: string;
  onClick?: () => void;
  icon: typeof Plus;
  planned?: boolean;
}

export function QuickActions({ onAddSubject }: { onAddSubject: () => void }) {
  const { stats } = useWorkspace();

  const actions: QuickAction[] = [
    {
      title: "Add a subject",
      description: "Create a subject and its units",
      onClick: onAddSubject,
      icon: Plus,
    },
    {
      title: "Document library",
      description: `Browse ${pluralize(stats.documentCount, "document")}`,
      to: "/documents",
      icon: FileText,
    },
    {
      title: "Smart Notes Scanner",
      description: "Digitise handwritten notes",
      to: "/scanner",
      icon: ScanLine,
      planned: true,
    },
    {
      title: "AI Study Assistant",
      description: "Ask questions about your material",
      to: "/study-assistant",
      icon: GraduationCap,
      planned: true,
    },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {actions.map((action) => {
        const Icon = action.icon;
        const content = (
          <>
            <div className="flex items-start justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-ink-subtle ring-1 ring-inset ring-slate-100">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              {action.planned ? (
                <Badge tone="neutral">Soon</Badge>
              ) : (
                <ArrowUpRight
                  className="h-4 w-4 text-ink-faint transition-colors group-hover:text-ink-subtle"
                  aria-hidden="true"
                />
              )}
            </div>
            <p className="mt-3 text-[13.5px] font-medium text-ink">{action.title}</p>
            <p className="mt-0.5 text-[12px] leading-relaxed text-ink-faint">
              {action.description}
            </p>
          </>
        );

        const className = cn(
          "group block rounded-xl border border-slate-200 bg-white p-4 text-left shadow-card transition-colors",
          "hover:border-slate-300 hover:bg-slate-50/60",
        );

        return action.to ? (
          <Link key={action.title} to={action.to} className={className}>
            {content}
          </Link>
        ) : (
          <button key={action.title} type="button" onClick={action.onClick} className={className}>
            {content}
          </button>
        );
      })}
    </div>
  );
}
