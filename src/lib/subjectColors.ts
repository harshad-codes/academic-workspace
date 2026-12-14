import type { SubjectColor } from "./types";

/**
 * One accent per subject, kept deliberately muted so the workspace stays calm.
 * Classes are written out in full so Tailwind can see them at build time.
 */
export const subjectColorStyles: Record<
  SubjectColor,
  { label: string; dot: string; tile: string; swatch: string }
> = {
  indigo: {
    label: "Indigo",
    dot: "bg-indigo-500",
    tile: "bg-indigo-50 text-indigo-700 ring-indigo-100",
    swatch: "bg-indigo-500 ring-indigo-200",
  },
  teal: {
    label: "Teal",
    dot: "bg-teal-500",
    tile: "bg-teal-50 text-teal-700 ring-teal-100",
    swatch: "bg-teal-500 ring-teal-200",
  },
  amber: {
    label: "Amber",
    dot: "bg-amber-500",
    tile: "bg-amber-50 text-amber-700 ring-amber-100",
    swatch: "bg-amber-500 ring-amber-200",
  },
  rose: {
    label: "Rose",
    dot: "bg-rose-500",
    tile: "bg-rose-50 text-rose-700 ring-rose-100",
    swatch: "bg-rose-500 ring-rose-200",
  },
  violet: {
    label: "Violet",
    dot: "bg-violet-500",
    tile: "bg-violet-50 text-violet-700 ring-violet-100",
    swatch: "bg-violet-500 ring-violet-200",
  },
  slate: {
    label: "Slate",
    dot: "bg-slate-500",
    tile: "bg-slate-100 text-slate-700 ring-slate-200",
    swatch: "bg-slate-500 ring-slate-300",
  },
};

export const subjectColorOptions = Object.keys(
  subjectColorStyles,
) as SubjectColor[];

export const documentKindLabels: Record<string, string> = {
  "lecture-notes": "Lecture notes",
  assignment: "Assignment",
  reference: "Reference",
  "lab-record": "Lab record",
  "past-paper": "Past paper",
};
