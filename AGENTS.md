# Repository notes for agents

## What this is

Academic AI — a React + TypeScript single-page app (Vite, Tailwind CSS, React
Router) for university students. It was started from an empty repository, so
there is no legacy framework to follow.

## Running it

```bash
docker compose -f docker-compose.base44.yml up -d --build
```

- One service, `web`, runs `vite` on port 3000 from the bind-mounted source.
- `npm ci` runs on every container start against the committed
  `package-lock.json`; dependencies live in the `academic_ai_node_modules`
  named volume. Update the lockfile in a container (never on the host):
  `docker compose -f docker-compose.base44.yml exec web npm install <pkg>` and
  commit the resulting `package-lock.json`.
- File watching uses polling (`usePolling` in `vite.config.ts`) because bind
  mounts on Linux do not reliably emit file events.

## Checks

```bash
docker compose -f docker-compose.base44.yml exec -T web npx tsc -b
docker compose -f docker-compose.base44.yml exec -T web npx vite build
```

There is no test runner in this milestone; verify behaviour in the browser.

## Things that are not obvious

- **No backend.** The workspace is persisted in `localStorage` under
  `academic-ai:workspace:v1` through `src/lib/workspaceStore.tsx`. That module
  is the only place that touches storage — replace `loadWorkspace` /
  `persistWorkspace` to move to an API. Bump `STATE_VERSION` and add a
  migration in `validateWorkspace` when the shape changes.
- **Deleting a subject also deletes its documents** (they are subject-linked
  sample records). Keep that invariant if you add a backend.
- **Demo data lives in `src/lib/demoData.ts`.** The UI labels it as
  demonstration data and Settings can reset it. Do not present sample records
  as the user's own data.
- **Milestone 1 scope.** The five AI modules (scanner, generator, knowledge
  base, study assistant, exam assistant) are deliberately honest placeholders
  rendered by `src/components/modules/PlannedModule.tsx`. Do not add simulated
  AI output, fake progress or stub responses — either wire a real capability or
  keep the planned-state copy.
- Design tokens (colours, shadows, radii) live in `tailwind.config.js`; subject
  accent colours must stay in `src/lib/subjectColors.ts` because Tailwind needs
  literal class names.
