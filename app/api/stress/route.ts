// app/api/stress/route.ts
import { NextResponse } from "next/server";
import { Worker } from "worker_threads";
import path from "path";

// ⚠️ FORCE NODE.JS RUNTIME (Workers don't work in Edge)
export const runtime = 'nodejs';

export async function GET() {
	const result = await new Promise((resolve, reject) => {
		// This finds the file relative to the project root at runtime
		const workerPath = path.resolve(process.cwd(), "app/api/stress/worker.js");

		const worker = new Worker(workerPath, {
			workerData: { iterations: 50000000 },
		});

		worker.on("message", resolve);
		worker.on("error", reject);
		worker.on("exit", (code) => {
			if (code !== 0) reject(new Error(`Worker stopped with exit code ${code}`));
		});
	});

	return NextResponse.json({ message: "Done", result });
}
