"use client";

import { useCallback } from "react";

export function useEventLog() {
	const log = useCallback((eventName: string, payload?: unknown) => {
		// Simple console logger per PRD
		// eslint-disable-next-line no-console
		console.log(`[tiny-tasks] ${eventName}`, payload);
	}, []);

	return log;
}


