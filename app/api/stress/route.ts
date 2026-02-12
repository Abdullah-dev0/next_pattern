import { NextResponse } from "next/server";

export async function GET() {
	const start = Date.now();

	let result = 0;
	// INCREASED LOAD: 50,000,000 iterations
	// We use Math.random() to prevent the compiler from optimizing the loop away
	for (let i = 0; i < 50000000; i++) {
		result += Math.sqrt(i) * Math.random();
	}

	const end = Date.now();
	const duration = end - start;

	return NextResponse.json({
		message: "Heavy calculation complete",
		iterations: "50 Million",
		duration_ms: duration, // How long the CPU was locked
		result: result.toFixed(2), // Just to prove we did the math
	});
}
