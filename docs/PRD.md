Project: Tiny Tasks (No-DB)
1) Goal

Build a tiny, fast task manager that works entirely in the browser. Data is stored in localStorage. No server, no auth, no DB.

2) Users

Single user on a single device (MVP). Tasks persist across page refreshes via localStorage.

3) Core Features (MVP)

Create task: title (required), notes (optional), dueDate (optional), status (todo | doing | done)

Read task list: filter by status, simple keyword search (title + notes)

Update task: edit any field, toggle status

Delete task

Persist tasks to localStorage under a single key (e.g., tiny_tasks_v1)

Basic empty states + basic validation (title required)

4) Non-Goals (for MVP)

Authentication / multi-user

Server/database

Real-time sync

Subtasks, attachments, tags

Push notifications

5) Success Criteria

All CRUD actions work and persist across reloads

Zero errors in the console during normal usage

Lighthouse Performance ≥ 90 on a simple list of 50 tasks

Usable on mobile and desktop (responsive)

6) Tech Stack

Frontend: Next.js 14+ (App Router), TypeScript, Tailwind CSS

State: React state + single “TaskStore” wrapper over localStorage

Testing (optional): React Testing Library for store utils only

7) Screens / Flows

Tasks List (home /)

Header with app title + “Add Task” button (opens inline form or modal)

Controls: status filter (All/Todo/Doing/Done), search input

Task rows: title, status pill, due date (if any), actions: Edit / Delete / Toggle status

Empty states: “No tasks yet” / “No results”

Edit/Create

Fields: title (required), notes (textarea), dueDate (date input), status (select)

Save/Cancel; validation on required title

Delete

Confirm dialog

8) Data Model
type TaskId = string; // e.g., nanoid or Date.now().toString()
type TaskStatus = 'todo' | 'doing' | 'done';

interface Task {
  id: TaskId;
  title: string;
  notes?: string;
  dueDate?: string; // ISO date (yyyy-mm-dd) or ''
  status: TaskStatus;
  createdAt: number; // epoch ms
  updatedAt: number; // epoch ms
}

interface TaskStoreShape {
  tasks: Task[];
  version: 1;
}

9) LocalStorage Contract

Key: tiny_tasks_v1

Shape: TaskStoreShape (above)

Operations (atomic):

load(): parse from localStorage, fallback to { tasks: [], version: 1 }

save(next): stringify to localStorage

create(taskPartial), update(id, patch), remove(id), toggleStatus(id)

10) Accessibility & UX

Keyboard-friendly: reachable buttons/inputs, focus states

Form errors announced near fields

Clear labels for controls

Buttons have aria-labels where icon-only

11) Performance

Avoid heavy libraries

Debounce search (e.g., 200ms)

Batch writes to localStorage where reasonable

12) Analytics (optional stub)

No real analytics. Provide a simple hook stub useEventLog(eventName, payload) that console.logs.

13) Future (not in MVP)

Export/Import JSON

PWA installable

iCloud/Drive backup