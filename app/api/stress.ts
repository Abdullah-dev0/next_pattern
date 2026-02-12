import { NextResponse } from "next/server";

// This forces the route to be Dynamic, not Static
export const dynamic = "force-dynamic";

export async function GET() {
	// Do some useless heavy math to burn CPU
	let result = 0;
	for (let i = 0; i < 1000000; i++) {
		result += Math.sqrt(i);
	}
	return NextResponse.json({ message: "I am sweating now!", result });
}
