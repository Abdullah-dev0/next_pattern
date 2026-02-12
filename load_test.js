import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
	// We don't need many users to crash the CPU with this route.
	// 50 concurrent requests of this heavy calculation = Massive load.
	stages: [
		{ duration: "30s", target: 10 }, // Warm up with 10 concurrent
		{ duration: "1m", target: 50 }, // Push to 50 (This should spike CPU to 100%)
		{ duration: "30s", target: 0 }, // Cooldown
	],
	thresholds: {
		// We expect this to be slow (over 1s), so we set the fail threshold high
		http_req_duration: ["p(95)<4000"], // Fail if 95% of requests take longer than 4s
		http_req_failed: ["rate<0.05"], // Fail if errors > 5%
	},
};

export default function () {
	// 1. Hit the heavy API
	const res = http.get("https://nextpattern.abdullahtech.me/api/stress");

	// 2. Check if it survived
	check(res, {
		"status is 200": (r) => r.status === 200,
		"calculation finished": (r) => r.body.includes("Heavy calculation complete"),
	});

	// 3. Small sleep to let the event loop recover slightly
	sleep(1);
}
