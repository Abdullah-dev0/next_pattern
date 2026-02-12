"use client";

import { useState, Children, ReactNode } from "react";
import { MotionDiv } from "./MotionWrappers";

interface ShowMoreProps {
	children: ReactNode;
	initial?: number;
}

export default function ShowMore({ children, initial = 5 }: ShowMoreProps) {
	const [expanded, setExpanded] = useState(false);
	const childrenArray = Children.toArray(children);
	const items = expanded ? childrenArray : childrenArray.slice(0, initial);
	const remaining = childrenArray.length - initial;

	return (
		<div>
			<div className="space-y-2">
				{items.map((item, index) => (
					<div className="mb-4" key={index}>{item}</div>
				))}
			</div>
			{remaining > 0 && (
				<button
					onClick={() => setExpanded(!expanded)}
					className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 active:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 transition-all font-medium">
					{expanded ? "↑ Show Less" : `+ Show More (${remaining})`}
				</button>
			)}
		</div>
	);
}
