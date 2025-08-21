export type TaskId = string;

export type TaskStatus = "todo" | "doing" | "done";

export interface Task {
	id: TaskId;
	title: string;
	notes?: string;
	dueDate?: string; // ISO date (yyyy-mm-dd) or ''
	status: TaskStatus;
	createdAt: number; // epoch ms
	updatedAt: number; // epoch ms
}

export interface TaskStoreShape {
	tasks: Task[];
	version: 1;
}

export interface TaskCreateInput {
	title: string;
	notes?: string;
	dueDate?: string;
	status?: TaskStatus;
}

export type TaskUpdatePatch = Partial<Pick<Task, "title" | "notes" | "dueDate" | "status">>;



