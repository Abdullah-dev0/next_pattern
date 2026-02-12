"use client";

import { useState } from "react";

export default function StressTestPage() {
	const [data, setData] = useState<any>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	const runTest = async () => {
		setLoading(true);
		setError("");
		setData(null);

		try {
			const res = await fetch("/api/stress");
			if (!res.ok) throw new Error("Server failed or timed out");
			const json = await res.json();
			setData(json);
		} catch (err: any) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div style={{ padding: "50px", fontFamily: "sans-serif" }}>
			<h1>CPU Stress Test</h1>
			<p>Click the button to force the server to perform 50 million calculations.</p>

			<button
				onClick={runTest}
				disabled={loading}
				style={{
					padding: "10px 20px",
					fontSize: "16px",
					cursor: loading ? "not-allowed" : "pointer",
					backgroundColor: loading ? "#ccc" : "#d32f2f",
					color: "white",
					border: "none",
					borderRadius: "5px",
				}}>
				{loading ? "Crunching Numbers..." : "🔥 Burn CPU 🔥"}
			</button>

			<div style={{ marginTop: "20px" }}>
				{error && <p style={{ color: "red" }}>Error: {error}</p>}
				{data && (
					<div style={{ background: "#f5f5f5", padding: "15px", borderRadius: "5px" }}>
						<p>
							<strong>Status:</strong> Success ✅
						</p>
						<p>
							<strong>Time Taken:</strong> {data.duration_ms}ms
						</p>
						<p>
							<strong>Result:</strong> {data.result}
						</p>
					</div>
				)}
			</div>
		</div>
	);
}
