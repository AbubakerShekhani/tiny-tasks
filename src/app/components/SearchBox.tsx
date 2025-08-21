"use client";

import { useEffect, useMemo, useRef, useState } from "react";

interface Props {
	value: string;
	onChange: (next: string) => void;
}

export default function SearchBox({ value, onChange }: Props) {
	const [input, setInput] = useState<string>(value);
	const timeoutRef = useRef<number | null>(null);

	useEffect(() => {
		setInput(value);
	}, [value]);

	const handleChange = useMemo(() => {
		return (next: string) => {
			setInput(next);
			if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
			timeoutRef.current = window.setTimeout(() => {
				onChange(next);
			}, 200);
		};
	}, [onChange]);

	useEffect(() => {
		return () => {
			if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
		};
	}, []);

	return (
		<input
			type="search"
			value={input}
			onChange={(e) => handleChange(e.target.value)}
			placeholder="Search tasks..."
			aria-label="Search tasks"
			className="w-full sm:w-72 border rounded px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
		/>
	);
}


