"use client";

import type { Task, TaskCreateInput, TaskStatus, TaskStoreShape, TaskUpdatePatch } from "@/app/lib/types";

const STORAGE_KEY = "tiny_tasks_v1";

function getNow(): number {
	return Date.now();
}

export function load(): TaskStoreShape {
	try {
		const raw = typeof window !== "undefined" ? window.localStorage.getItem(STORAGE_KEY) : null;
		if (!raw) return { tasks: [], version: 1 };
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed !== "object") return { tasks: [], version: 1 };
		const tasks = Array.isArray((parsed as TaskStoreShape).tasks) ? (parsed as TaskStoreShape).tasks : [];
		return { tasks, version: 1 };
	} catch (error) {
		console.warn("tiny-tasks: failed to load from localStorage, resetting store", error);
		return { tasks: [], version: 1 };
	}
}

export function save(next: TaskStoreShape): void {
	try {
		if (typeof window === "undefined") return;
		window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
	} catch (error) {
		console.warn("tiny-tasks: failed to save to localStorage", error);
	}
}

export function create(input: TaskCreateInput): Task {
	const now = getNow();
	const id = now.toString();
	const task: Task = {
		id,
		title: input.title,
		notes: input.notes,
		dueDate: input.dueDate,
		status: input.status ?? "todo",
		createdAt: now,
		updatedAt: now,
	};
	const current = load();
	const next: TaskStoreShape = { version: 1, tasks: [task, ...current.tasks] };
	save(next);
	return task;
}

export function update(taskId: string, patch: TaskUpdatePatch): Task | undefined {
	const current = load();
	let updated: Task | undefined;
	const tasks = current.tasks.map((t) => {
		if (t.id !== taskId) return t;
		updated = { ...t, ...patch, updatedAt: getNow() };
		return updated;
	});
	save({ version: 1, tasks });
	return updated;
}

export function remove(taskId: string): boolean {
	const current = load();
	const nextTasks = current.tasks.filter((t) => t.id !== taskId);
	const removed = nextTasks.length !== current.tasks.length;
	if (removed) save({ version: 1, tasks: nextTasks });
	return removed;
}

function nextStatus(status: TaskStatus): TaskStatus {
	if (status === "todo") return "doing";
	if (status === "doing") return "done";
	return "todo";
}

export function toggleStatus(taskId: string): Task | undefined {
	const current = load();
	let updated: Task | undefined;
	const tasks = current.tasks.map((t) => {
		if (t.id !== taskId) return t;
		updated = { ...t, status: nextStatus(t.status), updatedAt: getNow() };
		return updated;
	});
	save({ version: 1, tasks });
	return updated;
}



