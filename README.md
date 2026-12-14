# Academic AI — Intelligent Learning Workspace

Academic AI is an academic productivity workspace for university students. It
organises the semester into subjects and units, keeps study material in one
place, and gives the planned AI modules a home inside a coherent product.

This repository contains **Milestone 1: the workspace foundation**.

## What is included

| Area | Status |
| --- | --- |
| Application layout, sidebar navigation, responsive shell | Working |
| Dashboard: welcome, totals, recent subjects, activity, quick actions, overview table | Working |
| Subject management: list, search, filter, create, edit, delete, units, subject detail page | Working |
| Document library (sample records, search and subject filter) | Working, read-only |
| Settings: student profile, workspace data, build information | Working |
| Smart Notes Scanner, Smart Notes Generator, Academic Knowledge Base, AI Study Assistant, AI Examination Assistant | **Not implemented** — honest "planned" pages |
| OCR, handwriting recognition, LLM, RAG, answer evaluation | **Not implemented** |

No AI capability is simulated anywhere in this build: the five planned modules
describe what they will do and state plainly that nothing is processing content
yet.

## Stack

- React 19 + TypeScript, bundled by Vite
- React Router for navigation
- Tailwind CSS for the design system
- Lucide icons
- No backend in this milestone: the workspace persists in `localStorage`

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Or with Docker (the setup used by the preview environment):

```bash
docker compose -f docker-compose.base44.yml up -d --build
```

Other scripts: `npm run build` (type-check + production bundle),
`npm run preview`, `npm run typecheck`.

## Project structure

```
src/
  components/
    layout/AppShell.tsx        sidebar, mobile drawer, top bar, global alerts
    ui/                        Button, Card, Badge, Modal, fields, Toast, EmptyState…
    dashboard/                 welcome panel, quick actions, recents, overview
    subjects/                  subject card, form modal, delete dialog, units, documents
    modules/PlannedModule.tsx  shared honest placeholder for unbuilt modules
  lib/
    types.ts                   domain model
    workspaceStore.tsx         state, actions, localStorage persistence
    demoData.ts                demonstration workspace
    navigation.ts              sidebar sections and routes
    subjectColors.ts           subject accent tokens
  pages/                       one component per route
```

## Data model

`Subject` holds a name, code, semester, description, accent colour and an
ordered list of `Unit`s. `DocumentRecord`s reference a subject. `ActivityEvent`s
record workspace changes. Everything is described in `src/lib/types.ts`.

Demonstration data lives in `src/lib/demoData.ts` and can be restored from
**Settings → Reset demonstration data**.

## Roadmap

1. **Milestone 1 (this build)** — layout, dashboard, subject management, sample data.
2. Smart Notes Scanner — capture, OCR and review.
3. Academic Knowledge Base — subject-linked index and search.
4. AI Study Assistant — grounded study help.
5. AI Examination Assistant — mock papers and evaluation.
6. Smart Notes Generator — structured notes from source material.
