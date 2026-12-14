/**
 * Core domain types for the Academic AI workspace.
 *
 * Everything the interface reads is described here so the demo data store and
 * any future API client can share one contract.
 */

export type SubjectColor =
  | "indigo"
  | "teal"
  | "amber"
  | "rose"
  | "violet"
  | "slate";

/** A unit (module) that organises a subject's material. */
export interface SubjectUnit {
  id: string;
  title: string;
  /** Optional short scope note, e.g. "Trees, graphs, traversal". */
  description?: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  semester: string;
  description: string;
  color: SubjectColor;
  units: SubjectUnit[];
  createdAt: string;
  updatedAt: string;
  /** Set whenever the subject detail page is opened. */
  lastAccessedAt?: string;
}

export type DocumentKind =
  | "lecture-notes"
  | "assignment"
  | "reference"
  | "lab-record"
  | "past-paper";

export interface DocumentRecord {
  id: string;
  title: string;
  fileName: string;
  subjectId: string;
  kind: DocumentKind;
  pages: number;
  sizeKb: number;
  addedAt: string;
}

export type ActivityKind =
  | "subject-created"
  | "subject-updated"
  | "subject-deleted"
  | "subject-opened"
  | "document-added"
  | "workspace-reset";

export interface ActivityEvent {
  id: string;
  kind: ActivityKind;
  message: string;
  subjectId?: string;
  at: string;
}

export interface WorkspaceSettings {
  displayName: string;
  institution: string;
  programme: string;
  semester: string;
}

export interface WorkspaceState {
  version: number;
  subjects: Subject[];
  documents: DocumentRecord[];
  activity: ActivityEvent[];
  settings: WorkspaceSettings;
}

/** Input accepted for a unit, from the subject form or the unit dialog. */
export interface UnitDraft {
  /** Existing unit id when editing; omitted for a new unit. */
  id?: string;
  title: string;
  description?: string;
}

/** Input accepted by the subject form. */
export interface SubjectDraft {
  name: string;
  code: string;
  semester: string;
  description: string;
  color: SubjectColor;
  units: UnitDraft[];
}
