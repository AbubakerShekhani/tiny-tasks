"use client";

import type { TaskStatus } from "@/app/lib/types";

interface Props {
	value: TaskStatus | "all";
	onChange: (next: TaskStatus | "all") => void;
}

export default function StatusFilter({ value, onChange }: Props) {
	return (
		<div className="inline-flex gap-2 items-center text-sm">
			<label className="sr-only" htmlFor="status-filter">Filter by status</label>
			<select
				id="status-filter"
				className="border rounded px-2 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
				value={value}
				onChange={(e) => onChange(e.target.value as Props["value"])}
			>
				<option value="all">All</option>
				<option value="todo">Todo</option>
				<option value="doing">Doing</option>
				<option value="done">Done</option>
			</select>
		</div>
	);
}


