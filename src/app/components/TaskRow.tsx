"use client";

import { toggleStatus, remove } from "@/app/lib/taskStore";
import type { Task } from "@/app/lib/types";
import { useState } from "react";
import ConfirmDialog from "@/app/components/ConfirmDialog";

interface Props {
	task: Task;
	onChange?: () => void;
}

export default function TaskRow({ task, onChange }: Props) {
	const [confirmOpen, setConfirmOpen] = useState<boolean>(false);
	return (
		<div className="flex items-center justify-between border-b py-3 px-3 sm:px-4 gap-4">
			<div className="min-w-0">
				<div className="font-medium truncate">{task.title}</div>
				<div className="text-xs text-gray-500 flex gap-2">
					<span className="inline-block rounded px-2 py-0.5 border text-gray-600">{task.status}</span>
					{task.dueDate ? <span>Due {task.dueDate}</span> : null}
				</div>
			</div>
			<div className="flex gap-2 shrink-0">
				<button
					className="text-xs border rounded px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
					aria-label="Toggle status"
					onClick={() => {
						toggleStatus(task.id);
						onChange?.();
					}}
				>
					Toggle
				</button>
				<button
					className="text-xs border rounded px-2 py-1 text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
					aria-haspopup="dialog"
					aria-controls={`confirm-${task.id}`}
					aria-label="Delete task"
					onClick={() => setConfirmOpen(true)}
				>
					Delete
				</button>
			</div>
			<ConfirmDialog
				open={confirmOpen}
				title="Delete task"
				message={`Are you sure you want to delete "${task.title}"?`}
				confirmText="Delete"
				cancelText="Cancel"
				onCancel={() => setConfirmOpen(false)}
				onConfirm={() => {
					remove(task.id);
					setConfirmOpen(false);
					onChange?.();
				}}
			/>
		</div>
	);
}


