import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createDemoState } from "./demoData";
import type {
  ActivityEvent,
  Subject,
  SubjectDraft,
  SubjectUnit,
  UnitDraft,
  WorkspaceSettings,
  WorkspaceState,
} from "./types";
import { createId } from "./utils";

/**
 * Workspace data access.
 *
 * This milestone ships a local-first store: the workspace lives in the browser
 * and is persisted to localStorage. Every read and write goes through this
 * module, so a server API can replace `loadWorkspace` / `persistWorkspace`
 * later without touching a single page component.
 */

const STORAGE_KEY = "academic-ai:workspace:v1";
const STATE_VERSION = 1;
const MAX_ACTIVITY_EVENTS = 40;
/** Avoid stacking an activity entry every time a subject page re-mounts. */
const OPEN_EVENT_COOLDOWN_MS = 30 * 60 * 1000;

type Status = "loading" | "ready" | "error";

interface WorkspaceContextValue {
  status: Status;
  loadError: string | null;
  persistenceError: string | null;
  subjects: Subject[];
  documents: WorkspaceState["documents"];
  activity: ActivityEvent[];
  settings: WorkspaceSettings;
  stats: {
    subjectCount: number;
    documentCount: number;
    unitCount: number;
    updatesThisWeek: number;
  };
  getSubject: (id: string) => Subject | undefined;
  addSubject: (draft: SubjectDraft) => Subject;
  updateSubject: (id: string, draft: SubjectDraft) => void;
  deleteSubject: (id: string) => void;
  addUnit: (subjectId: string, draft: UnitDraft) => void;
  updateUnit: (subjectId: string, unitId: string, draft: UnitDraft) => void;
  deleteUnit: (subjectId: string, unitId: string) => void;
  openSubject: (id: string) => void;
  updateSettings: (patch: Partial<WorkspaceSettings>) => void;
  resetDemoData: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

type Action =
  | { type: "hydrate"; state: WorkspaceState }
  | { type: "subject/create"; subject: Subject; event: ActivityEvent }
  | { type: "subject/update"; subject: Subject; event: ActivityEvent }
  | { type: "subject/delete"; id: string; event: ActivityEvent }
  | { type: "subject/open"; id: string; at: string; event?: ActivityEvent }
  | { type: "settings/update"; settings: WorkspaceSettings }
  | { type: "workspace/reset"; state: WorkspaceState };

function withActivity(
  activity: ActivityEvent[],
  event: ActivityEvent,
): ActivityEvent[] {
  return [event, ...activity].slice(0, MAX_ACTIVITY_EVENTS);
}

function reducer(state: WorkspaceState, action: Action): WorkspaceState {
  switch (action.type) {
    case "hydrate":
    case "workspace/reset":
      return action.state;

    case "subject/create":
      return {
        ...state,
        subjects: [action.subject, ...state.subjects],
        activity: withActivity(state.activity, action.event),
      };

    case "subject/update":
      return {
        ...state,
        subjects: state.subjects.map((subject) =>
          subject.id === action.subject.id ? action.subject : subject,
        ),
        activity: withActivity(state.activity, action.event),
      };

    case "subject/delete":
      return {
        ...state,
        subjects: state.subjects.filter((subject) => subject.id !== action.id),
        documents: state.documents.filter(
          (document) => document.subjectId !== action.id,
        ),
        activity: withActivity(state.activity, action.event),
      };

    case "subject/open":
      return {
        ...state,
        subjects: state.subjects.map((subject) =>
          subject.id === action.id
            ? { ...subject, lastAccessedAt: action.at }
            : subject,
        ),
        activity: action.event
          ? withActivity(state.activity, action.event)
          : state.activity,
      };

    case "settings/update":
      return { ...state, settings: action.settings };

    default:
      return state;
  }
}

function validateWorkspace(value: unknown): WorkspaceState | null {
  if (!value || typeof value !== "object") return null;
  const candidate = value as Partial<WorkspaceState>;
  if (typeof candidate.version !== "number") return null;
  if (candidate.version > STATE_VERSION) return null;
  if (!Array.isArray(candidate.subjects)) return null;
  if (!Array.isArray(candidate.documents)) return null;
  if (!Array.isArray(candidate.activity)) return null;
  if (!candidate.settings || typeof candidate.settings.displayName !== "string")
    return null;
  return {
    version: STATE_VERSION,
    subjects: candidate.subjects,
    documents: candidate.documents,
    activity: candidate.activity,
    settings: candidate.settings,
  };
}

async function loadWorkspace(): Promise<WorkspaceState | null> {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  const parsed: unknown = JSON.parse(raw);
  return validateWorkspace(parsed);
}

function persistWorkspace(state: WorkspaceState): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/**
 * Units keep the id they were loaded with so that editing a subject never
 * breaks the identity of the units it already holds.
 */
function buildUnits(units: SubjectDraft["units"]): SubjectUnit[] {
  return units
    .filter((unit) => unit.title.trim().length > 0)
    .map((unit) => ({
      id: unit.id ?? createId("unit"),
      title: unit.title.trim(),
      description: unit.description?.trim() || undefined,
    }));
}

/** A copy of the subject with new units and a fresh updated timestamp. */
function withUnits(subject: Subject, units: SubjectUnit[]): Subject {
  return { ...subject, units, updatedAt: new Date().toISOString() };
}

function unitEvent(
  message: string,
  subjectId: string,
  at: string,
): ActivityEvent {
  return {
    id: createId("act"),
    kind: "subject-updated",
    message,
    subjectId,
    at,
  };
}

function subjectFromDraft(draft: SubjectDraft, existing?: Subject): Subject {
  const now = new Date().toISOString();
  return {
    id: existing?.id ?? createId("sub"),
    name: draft.name.trim(),
    code: draft.code.trim().toUpperCase(),
    semester: draft.semester.trim(),
    description: draft.description.trim(),
    color: draft.color,
    units: buildUnits(draft.units),
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
    lastAccessedAt: existing?.lastAccessedAt,
  };
}

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, () =>
    createDemoState(),
  );
  const [status, setStatus] = useState<Status>("loading");
  const [loadError, setLoadError] = useState<string | null>(null);
  const [persistenceError, setPersistenceError] = useState<string | null>(null);
  const hasHydrated = useRef(false);

  // Action creators need the freshest state for lookups (edit/delete/open).
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    let active = true;

    loadWorkspace()
      .then((saved) => {
        if (!active) return;
        dispatch({ type: "hydrate", state: saved ?? createDemoState() });
        hasHydrated.current = true;
        setStatus("ready");
      })
      .catch((error: unknown) => {
        if (!active) return;
        const message =
          error instanceof Error ? error.message : "Unknown storage error";
        // Never leave the student on a broken screen: fall back to demo data
        // and explain what happened.
        setLoadError(
          `Your saved workspace could not be read (${message}). Demonstration data has been loaded instead.`,
        );
        dispatch({ type: "hydrate", state: createDemoState() });
        hasHydrated.current = true;
        setStatus("error");
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hasHydrated.current) return;
    try {
      persistWorkspace(state);
      setPersistenceError(null);
    } catch {
      setPersistenceError(
        "Changes could not be saved to this browser. They will be lost when the page reloads.",
      );
    }
  }, [state]);

  const addSubject = useCallback((draft: SubjectDraft): Subject => {
    const subject = subjectFromDraft(draft);
    dispatch({
      type: "subject/create",
      subject,
      event: {
        id: createId("act"),
        kind: "subject-created",
        message: `Created ${subject.name}`,
        subjectId: subject.id,
        at: new Date().toISOString(),
      },
    });
    return subject;
  }, []);

  const updateSubject = useCallback((id: string, draft: SubjectDraft) => {
    const existing = stateRef.current.subjects.find(
      (subject) => subject.id === id,
    );
    if (!existing) return;
    const subject = subjectFromDraft(draft, existing);
    dispatch({
      type: "subject/update",
      subject,
      event: {
        id: createId("act"),
        kind: "subject-updated",
        message: `Updated ${subject.name}`,
        subjectId: subject.id,
        at: new Date().toISOString(),
      },
    });
  }, []);

  const deleteSubject = useCallback((id: string) => {
    const existing = stateRef.current.subjects.find(
      (subject) => subject.id === id,
    );
    if (!existing) return;
    dispatch({
      type: "subject/delete",
      id,
      event: {
        id: createId("act"),
        kind: "subject-deleted",
        message: `Deleted ${existing.name}`,
        at: new Date().toISOString(),
      },
    });
  }, []);

  const addUnit = useCallback((subjectId: string, draft: UnitDraft) => {
    const subject = stateRef.current.subjects.find(
      (item) => item.id === subjectId,
    );
    const title = draft.title.trim();
    if (!subject || !title) return;

    const unit: SubjectUnit = {
      id: createId("unit"),
      title,
      description: draft.description?.trim() || undefined,
    };
    const at = new Date().toISOString();
    dispatch({
      type: "subject/update",
      subject: withUnits(subject, [...subject.units, unit]),
      event: unitEvent(
        `Added unit “${unit.title}” to ${subject.name}`,
        subjectId,
        at,
      ),
    });
  }, []);

  const updateUnit = useCallback(
    (subjectId: string, unitId: string, draft: UnitDraft) => {
      const subject = stateRef.current.subjects.find(
        (item) => item.id === subjectId,
      );
      const existingUnit = subject?.units.find((unit) => unit.id === unitId);
      const title = draft.title.trim();
      if (!subject || !existingUnit || !title) return;

      const unit: SubjectUnit = {
        ...existingUnit,
        title,
        description: draft.description?.trim() || undefined,
      };
      const at = new Date().toISOString();
      dispatch({
        type: "subject/update",
        subject: withUnits(
          subject,
          subject.units.map((item) => (item.id === unitId ? unit : item)),
        ),
        event: unitEvent(
          `Updated unit “${unit.title}” in ${subject.name}`,
          subjectId,
          at,
        ),
      });
    },
    [],
  );

  const deleteUnit = useCallback((subjectId: string, unitId: string) => {
    const subject = stateRef.current.subjects.find(
      (item) => item.id === subjectId,
    );
    const unit = subject?.units.find((item) => item.id === unitId);
    if (!subject || !unit) return;

    const at = new Date().toISOString();
    dispatch({
      type: "subject/update",
      subject: withUnits(
        subject,
        subject.units.filter((item) => item.id !== unitId),
      ),
      event: unitEvent(
        `Removed unit “${unit.title}” from ${subject.name}`,
        subjectId,
        at,
      ),
    });
  }, []);

  const openSubject = useCallback((id: string) => {
    const { subjects, activity } = stateRef.current;
    const subject = subjects.find((item) => item.id === id);
    if (!subject) return;

    const at = new Date();
    const recentlyLogged = activity.some(
      (event) =>
        event.kind === "subject-opened" &&
        event.subjectId === id &&
        at.getTime() - new Date(event.at).getTime() < OPEN_EVENT_COOLDOWN_MS,
    );

    dispatch({
      type: "subject/open",
      id,
      at: at.toISOString(),
      event: recentlyLogged
        ? undefined
        : {
            id: createId("act"),
            kind: "subject-opened",
            message: `Opened ${subject.name}`,
            subjectId: id,
            at: at.toISOString(),
          },
    });
  }, []);

  const updateSettings = useCallback((patch: Partial<WorkspaceSettings>) => {
    dispatch({
      type: "settings/update",
      settings: { ...stateRef.current.settings, ...patch },
    });
  }, []);

  const resetDemoData = useCallback(() => {
    const demo = createDemoState();
    dispatch({
      type: "workspace/reset",
      state: {
        ...demo,
        activity: [
          {
            id: createId("act"),
            kind: "workspace-reset" as const,
            message: "Restored the demonstration workspace",
            at: new Date().toISOString(),
          },
          ...demo.activity,
        ].slice(0, MAX_ACTIVITY_EVENTS),
      },
    });
  }, []);

  const value = useMemo<WorkspaceContextValue>(() => {
    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const subjects = [...state.subjects].sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );

    return {
      status,
      loadError,
      persistenceError,
      subjects,
      documents: state.documents,
      activity: state.activity,
      settings: state.settings,
      stats: {
        subjectCount: state.subjects.length,
        documentCount: state.documents.length,
        unitCount: state.subjects.reduce(
          (total, subject) => total + subject.units.length,
          0,
        ),
        updatesThisWeek: state.activity.filter(
          (event) => new Date(event.at).getTime() >= weekAgo,
        ).length,
      },
      getSubject: (id: string) =>
        state.subjects.find((subject) => subject.id === id),
      addSubject,
      updateSubject,
      deleteSubject,
      addUnit,
      updateUnit,
      deleteUnit,
      openSubject,
      updateSettings,
      resetDemoData,
    };
  }, [
    state,
    status,
    loadError,
    persistenceError,
    addSubject,
    updateSubject,
    deleteSubject,
    addUnit,
    updateUnit,
    deleteUnit,
    openSubject,
    updateSettings,
    resetDemoData,
  ]);

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace(): WorkspaceContextValue {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error("useWorkspace must be used inside a WorkspaceProvider");
  }
  return context;
}
