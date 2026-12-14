import {
  BookOpen,
  ClipboardCheck,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Library,
  ScanLine,
  Settings,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  /** Short label used in the top bar on small screens. */
  shortLabel: string;
  /** Modules announced but not built yet in this milestone. */
  planned?: boolean;
}

export interface NavSection {
  id: string;
  label: string;
  items: NavItem[];
}

export const navSections: NavSection[] = [
  {
    id: "workspace",
    label: "Workspace",
    items: [
      {
        to: "/",
        label: "Dashboard",
        shortLabel: "Dashboard",
        icon: LayoutDashboard,
      },
      {
        to: "/subjects",
        label: "My Subjects",
        shortLabel: "Subjects",
        icon: BookOpen,
      },
      {
        to: "/documents",
        label: "Document Library",
        shortLabel: "Documents",
        icon: FileText,
      },
    ],
  },
  {
    id: "academic-tools",
    label: "Academic tools",
    items: [
      {
        to: "/scanner",
        label: "Smart Notes Scanner",
        shortLabel: "Scanner",
        icon: ScanLine,
        planned: true,
      },
      {
        to: "/generator",
        label: "Smart Notes Generator",
        shortLabel: "Generator",
        icon: Sparkles,
        planned: true,
      },
      {
        to: "/knowledge-base",
        label: "Academic Knowledge Base",
        shortLabel: "Knowledge Base",
        icon: Library,
        planned: true,
      },
    ],
  },
  {
    id: "ai-assistants",
    label: "AI assistants",
    items: [
      {
        to: "/study-assistant",
        label: "AI Study Assistant",
        shortLabel: "Study Assistant",
        icon: GraduationCap,
        planned: true,
      },
      {
        to: "/exam-assistant",
        label: "AI Examination Assistant",
        shortLabel: "Exam Assistant",
        icon: ClipboardCheck,
        planned: true,
      },
    ],
  },
];

export const settingsNavItem: NavItem = {
  to: "/settings",
  label: "Settings",
  shortLabel: "Settings",
  icon: Settings,
};

export const allNavItems: NavItem[] = [
  ...navSections.flatMap((section) => section.items),
  settingsNavItem,
];

/** Human-readable page name for the top bar. */
export function pageTitleFor(pathname: string): string {
  if (pathname.startsWith("/subjects/")) return "Subject details";
  const match = allNavItems.find((item) => item.to === pathname);
  return match?.label ?? "Academic AI";
}
