"use client";

interface Props {
	message: string;
}

export default function EmptyState({ message }: Props) {
	return (
		<div className="py-12 text-center">
			<div className="mx-auto max-w-sm border rounded p-6 bg-gray-50">
				<p className="text-sm text-gray-600">{message}</p>
			</div>
		</div>
	);
}


