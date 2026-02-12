"use client";

import { useState } from "react";

export function DismissibleWrapper({ children }: { children: React.ReactNode }) {
	const [visible, setVisible] = useState(true);

	if (!visible) {
		return (
			<button
				onClick={() => setVisible(true)}
				className="text-sm text-blue-600 hover:text-blue-800 font-medium px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-colors">
				Show notification
			</button>
		);
	}

	return (
		<div className="bg-blue-50 border border-blue-200 rounded-lg p-6 relative">
			<button
				onClick={() => setVisible(false)}
				className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 w-6 h-6 flex items-center justify-center rounded-full hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-300 transition-colors"
				aria-label="Dismiss">
				✕
			</button>
			{children}
		</div>
	);
}
