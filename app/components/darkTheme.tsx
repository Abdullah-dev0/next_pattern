"use client";

import { use, useEffect } from "react";

const DarkTheme = () => {
	const toggleTheme = () => {
		const theme = document.documentElement.classList.contains("dark") ? "light" : "dark";
		document.documentElement.classList.toggle("dark");
		localStorage.setItem("theme", theme);
	};

	useEffect(() => {
		const savedTheme = localStorage.getItem("theme");
		if (savedTheme === "dark") {
			document.documentElement.classList.add("dark");
		}
	}, []);

	return (
		<div>
			<button className="border-md bg-primary p-5" onClick={() => toggleTheme()}>
				Toggle theme
			</button>
		</div>
	);
};

export default DarkTheme;
