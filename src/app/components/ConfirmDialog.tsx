"use client";

import { useEffect, useRef } from "react";

interface Props {
	open: boolean;
	title?: string;
	message?: string;
	confirmText?: string;
	cancelText?: string;
	onConfirm: () => void;
	onCancel: () => void;
}

export default function ConfirmDialog({
	open,
	title = "Confirm",
	message = "Are you sure?",
	confirmText = "Delete",
	cancelText = "Cancel",
	onConfirm,
	onCancel,
}: Props) {
	const dialogRef = useRef<HTMLDivElement>(null);
	const cancelRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (open) {
			cancelRef.current?.focus();
		}
	}, [open]);

	if (!open) return null;

	return (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center"
			aria-labelledby="confirm-title"
			aria-describedby="confirm-message"
			role="dialog"
			aria-modal="true"
		>
			<div className="absolute inset-0 bg-black/50" onClick={onCancel} aria-hidden="true" />
			<div
				ref={dialogRef}
				className="relative bg-white text-black rounded border shadow-lg w-[90%] max-w-sm p-4"
				role="document"
			>
				<h2 id="confirm-title" className="text-sm font-semibold mb-2">{title}</h2>
				<p id="confirm-message" className="text-sm text-gray-700 mb-4">{message}</p>
				<div className="flex gap-2 justify-end">
					<button
						ref={cancelRef}
						className="border rounded px-3 py-2 text-sm"
						onClick={onCancel}
						aria-label={cancelText}
					>
						{cancelText}
					</button>
					<button
						className="border rounded px-3 py-2 text-sm bg-red-600 text-white"
						onClick={onConfirm}
						aria-label={confirmText}
					>
						{confirmText}
					</button>
				</div>
			</div>
		</div>
	);
}


