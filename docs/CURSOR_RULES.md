You are collaborating on Tiny Tasks (No-DB). Follow these rules strictly.

1) Architecture Rules

Single Next.js app (App Router) in / (no separate backend).

Use TypeScript everywhere.

Use Tailwind for styling. Keep styles minimal, semantic, responsive.

State stored in React + a small TaskStore utility wrapping localStorage.

No external state managers (no Redux, Zustand) for MVP.

Do not add server components that require a DB. Everything runs client-side.

Prefer small, composable components.

2) File/Folder Structure
/ (Next.js app)
  app/
    layout.tsx
    page.tsx              // Tasks List screen
    components/
      TaskForm.tsx
      TaskRow.tsx
      StatusFilter.tsx
      SearchBox.tsx
      ConfirmDialog.tsx
      EmptyState.tsx
    hooks/
      useLocalStorage.ts  // generic hook
      useEventLog.ts      // console logger
    lib/
      taskStore.ts        // CRUD over localStorage with types
      types.ts            // Task, TaskStatus, etc.
    styles/
      globals.css
  public/
  docs/
    PRD.md
    CURSOR_RULES.md
  package.json
  tailwind.config.ts
  postcss.config.js
  tsconfig.json
  README.md

3) Coding Rules

Implement Task/TaskStoreShape exactly as defined in PRD.

taskStore.ts must export: load(), save(), create(), update(), remove(), toggleStatus().

Validate title (non-empty) in TaskForm before saving.

Use functional updates where possible. Avoid mutating arrays/objects directly.

Handle parse errors in load() gracefully (auto-reset to empty + console.warn).

All user actions should update updatedAt.

Use Date.now() for timestamps; id via simple Date.now().toString() (or a tiny helper).

Debounce search with 200ms.

Keep components ≤ 150 lines where possible; extract UI bits.

4) UX Rules

Buttons and inputs must have accessible labels.

Confirm before delete.

Show inline validation message if title is empty.

Use a simple, clean layout: max-width container, vertical rhythm, sensible spacing.

5) Testing Rules (lightweight)

Add unit tests only for taskStore.ts (create, update, remove, toggle, load/save).

No E2E tests in MVP.

6) Performance Rules

Do not re-render entire list on every keystroke—debounce search.

Avoid unnecessary context; lift state just enough for list + form.

7) Commit Rules

Conventional commits (feat:, fix:, refactor:).

Keep PRs small and scoped (≤ 200 LOC preferred).