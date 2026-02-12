import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
	// We will simulate a "Spike Test" to mimic 100k users getting a notification
	// and rushing to your site at once.
	stages: [
		{ duration: "1m", target: 100 }, // Warm up: 100 users arrive slowly
		{ duration: "2m", target: 500 }, // Ramp up: 500 concurrent users
		{ duration: "2m", target: 1000 }, // High Load: 1000 concurrent users (Heavy stress)
		{ duration: "3m", target: 1000 }, // Sustain: Hold 1000 users for 3 mins
		{ duration: "1m", target: 0 }, // Cooldown: Users leave
	],

	// Success Criteria:
	// 1. 95% of requests must finish in under 2 seconds (2000ms)
	// 2. Error rate must be below 5%
	thresholds: {
		http_req_duration: ["p(95)<2000"],
		http_req_failed: ["rate<0.05"],
	},
};

export default function () {
	// --- Step 1: User hits Homepage ---
	let res = http.get("https://nextpattern.abdullahtech.me/");
	check(res, { "Homepage 200 OK": (r) => r.status === 200 });

	// User reads for 1-2 seconds
	sleep(Math.random() * 1 + 1);

	// --- Step 2: User navigates to /donut ---
	res = http.get("https://nextpattern.abdullahtech.me/donut");
	check(res, { "Donut Page 200 OK": (r) => r.status === 200 });

	// User looks at the donut for 1-2 seconds
	sleep(Math.random() * 1 + 1);

	// --- Step 3: User navigates to /banner ---
	res = http.get("https://nextpattern.abdullahtech.me/banner");
	check(res, { "Banner Page 200 OK": (r) => r.status === 200 });

	// User leaves (End of session)
	sleep(1);
}
