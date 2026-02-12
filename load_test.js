import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
	// This simulates a "Ramp-up" to 200 users.
	// Handling 200 concurrent users successfully usually means you can
	// handle 100k+ daily visitors easily.
	stages: [
		{ duration: "1m", target: 50 }, // Phase 1: 50 users (Normal traffic)
		{ duration: "2m", target: 50 },
		{ duration: "1m", target: 150 }, // Phase 2: 150 users (Spike/Heavy traffic)
		{ duration: "2m", target: 150 },
		{ duration: "1m", target: 300 }, // Phase 3: Stress Test (300 concurrent users)
		{ duration: "2m", target: 300 },
		{ duration: "1m", target: 0 }, // Cool down
	],
	thresholds: {
		http_req_failed: ["rate<0.05"], // Error rate must be less than 5%
		http_req_duration: ["p(95)<2000"], // 95% of requests should be under 2s
	},
};

export default function () {
	const domain = "https://nextpattern.abdullahtech.me";

	// --- Step 1: Visit Homepage ---
	let home = http.get(`${domain}/`);
	check(home, { "Home loads": (r) => r.status === 200 });
	sleep(1);

	// --- Step 2: Check Static Content ---
	let responses = http.batch([
		["GET", `${domain}/donut`],
		["GET", `${domain}/banner`],
	]);
	check(responses[0], { "Donut loads": (r) => r.status === 200 });
	check(responses[1], { "Banner loads": (r) => r.status === 200 });
	sleep(1);

	// --- Step 3: Hit the Heavy API ---
	// We use a longer timeout here because we know this route is heavy.
	let stress = http.get(`${domain}/api/stress`, { timeout: "60s" });
	check(stress, {
		"Stress API 200": (r) => r.status === 200,
		"Calculation valid": (r) => r.body && r.body.includes("Heavy calculation complete"),
	});

	// Random sleep to simulate real human behavior
	sleep(Math.random() * 3 + 1);
}
