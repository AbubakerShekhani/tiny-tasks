"use client";

import { useEffect, useState } from "react";
import { create, update } from "@/app/lib/taskStore";
import type { Task, TaskStatus } from "@/app/lib/types";
import { useEventLog } from "@/app/hooks/useEventLog";

interface Props {
	task?: Task;
	onSaved?: () => void;
	onCreated?: () => void;
	onCancel?: () => void;
}

export default function TaskForm({ task, onSaved, onCreated, onCancel }: Props) {
	const [title, setTitle] = useState<string>(task?.title ?? "");
	const [notes, setNotes] = useState<string>(task?.notes ?? "");
	const [dueDate, setDueDate] = useState<string>(task?.dueDate ?? "");
	const [status, setStatus] = useState<TaskStatus>(task?.status ?? "todo");
	const [error, setError] = useState<string>("");
	const log = useEventLog();

	useEffect(() => {
		setTitle(task?.title ?? "");
		setNotes(task?.notes ?? "");
		setDueDate(task?.dueDate ?? "");
		setStatus(task?.status ?? "todo");
	}, [task]);

	function showToast(message: string) {
		if (typeof document === "undefined") return;
		const el = document.createElement("div");
		el.textContent = message;
		el.className = "fixed bottom-4 right-4 z-50 rounded bg-black text-white text-xs px-3 py-2 opacity-90";
		document.body.appendChild(el);
		window.setTimeout(() => {
			if (el.parentNode) el.parentNode.removeChild(el);
		}, 1600);
	}

	return (
		<form
			className="border rounded p-4 space-y-3"
			onSubmit={(e) => {
				e.preventDefault();
				if (!title.trim()) {
					setError("Title is required");
					return;
				}
				if (task) {
					update(task.id, {
						title: title.trim(),
						notes: notes || undefined,
						dueDate: dueDate || undefined,
						status,
					});
					log("task_updated", { id: task.id });
					showToast("Task updated");
				} else {
					create({ title: title.trim(), notes: notes || undefined, dueDate: dueDate || undefined, status });
					log("task_created", { title });
					showToast("Task created");
				}
				setTitle("");
				setNotes("");
				setDueDate("");
				setStatus("todo");
				setError("");
				onSaved?.();
				onCreated?.();
				onCancel?.();
			}}
		>
			<div className="space-y-1">
				<label className="block text-sm font-medium" htmlFor="title">Title</label>
				<input
					id="title"
					value={title}
					onChange={(e) => setTitle(e.target.value)}
					className="w-full border rounded px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
					placeholder="e.g. Buy groceries"
				/>
				{error ? <p className="text-xs text-red-600">{error}</p> : null}
			</div>
			<div className="space-y-1">
				<label className="block text-sm font-medium" htmlFor="notes">Notes</label>
				<textarea
					id="notes"
					value={notes}
					onChange={(e) => setNotes(e.target.value)}
					className="w-full border rounded px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
					rows={3}
				/>
			</div>
			<div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
				<div className="space-y-1">
					<label className="block text-sm font-medium" htmlFor="dueDate">Due date</label>
					<input
						id="dueDate"
						type="date"
						value={dueDate}
						onChange={(e) => setDueDate(e.target.value)}
						className="w-full border rounded px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
					/>
				</div>
				<div className="space-y-1">
					<label className="block text-sm font-medium" htmlFor="status">Status</label>
					<select
						id="status"
						value={status}
						onChange={(e) => setStatus(e.target.value as TaskStatus)}
						className="w-full border rounded px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
					>
						<option value="todo">Todo</option>
						<option value="doing">Doing</option>
						<option value="done">Done</option>
					</select>
				</div>
			</div>
			<div className="flex gap-2">
				<button type="submit" className="border rounded px-3 py-2 text-sm bg-foreground text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">{task ? "Update" : "Save"}</button>
				<button type="button" className="border rounded px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" onClick={() => onCancel?.()}>Cancel</button>
			</div>
		</form>
	);
}


