"use client";

import { useEffect, useMemo, useState } from "react";
import { load } from "@/app/lib/taskStore";
import type { Task, TaskStatus } from "@/app/lib/types";
import TaskForm from "@/app/components/TaskForm";
import StatusFilter from "@/app/components/StatusFilter";
import SearchBox from "@/app/components/SearchBox";
import TaskRow from "@/app/components/TaskRow";
import EmptyState from "@/app/components/EmptyState";

export default function Home() {
  const [showForm, setShowForm] = useState<boolean>(false);
  const [filter, setFilter] = useState<TaskStatus | "all">("all");
  const [q, setQ] = useState<string>("");
  const [nonce, setNonce] = useState<number>(0);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [hasLoaded, setHasLoaded] = useState<boolean>(false);

  useEffect(() => {
    // Read from localStorage only on the client after mount/updates
    setTasks(load().tasks);
    setHasLoaded(true);
  }, [nonce]);

  const filtered = useMemo(() => {
    const keyword = q.trim().toLowerCase();
    return tasks.filter((t) => {
      if (filter !== "all" && t.status !== filter) return false;
      if (!keyword) return true;
      const hay = `${t.title} ${t.notes ?? ""}`.toLowerCase();
      return hay.includes(keyword);
    });
  }, [tasks, filter, q]);

  return (
    <main className="mx-auto max-w-2xl p-6 space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Tiny Tasks</h1>
        <button
          className="border rounded px-3 py-2 text-sm bg-foreground text-background"
          onClick={() => setShowForm((s) => !s)}
        >
          {showForm ? "Close" : "Add Task"}
        </button>
      </header>

      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <StatusFilter value={filter} onChange={setFilter} />
        <SearchBox value={q} onChange={setQ} />
      </div>

      {showForm ? (
        <TaskForm
          onCreated={() => {
            setShowForm(false);
            setNonce((n) => n + 1);
          }}
          onCancel={() => setShowForm(false)}
        />
      ) : null}

      <section className="border rounded p-1 sm:p-2 space-y-2">
        {!hasLoaded ? (
          <div className="p-4">
            <div className="animate-pulse space-y-3">
              <div className="h-4 bg-gray-200 rounded w-3/4" />
              <div className="h-4 bg-gray-200 rounded w-1/2" />
              <div className="h-4 bg-gray-200 rounded w-2/3" />
            </div>
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState message={tasks.length === 0 ? "No tasks yet" : "No results"} />
        ) : (
          filtered.map((t) => (
            <TaskRow
              key={t.id}
              task={t}
              onChange={() => setNonce((n) => n + 1)}
            />
          ))
        )}
      </section>
    </main>
  );
}
