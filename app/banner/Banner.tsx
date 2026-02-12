async function getCurrentUser() {
	try {
		const res = await fetch("https://jsonplaceholder.typicode.com/users/1");

		// Simulate network delay
		await new Promise((resolve) => setTimeout(resolve, 1000));

		if (!res.ok) return null;
		return await res.json();
	} catch (error) {
		console.error("Failed to fetch user:", error);
		return null;
	}
}

// Simulate fetching discount data
async function getDiscountData(userId: number) {
	await new Promise((resolve) => setTimeout(resolve, 1000));

	const discounts: Record<number, number> = {
		1: 15,
		2: 20,
		3: 10,
		4: 25,
		5: 12,
	};

	return discounts[userId] || Math.floor(Math.random() * 20) + 5;
}

function GeneralBanner() {
	return (
		<div className="space-y-3">
			<p className="text-lg font-semibold text-gray-900">Special Offer Just For You!</p>
			<p className="text-gray-700">Sign up for our newsletter and get 10% off your next purchase.</p>
			<button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
				Sign Up
			</button>
		</div>
	);
}

async function PersonalizedBanner() {
	const user = await getCurrentUser();

	if (!user) {
		return <GeneralBanner />;
	}

	const discount = await getDiscountData(user.id);

	return (
		<div className="space-y-3">
			<p className="text-lg font-semibold text-gray-900">Welcome back, {user.name}!</p>
			<p className="text-gray-700">You currently have {discount}% off your next purchase as a loyal customer.</p>
			<div className="mt-4 pt-4 border-t border-blue-100">
				<p className="text-sm text-gray-600">
					Member ID: <span className="font-mono font-semibold text-blue-600">{user.id}</span>
				</p>
				<p className="text-sm text-gray-600 mt-1">
					Email: <span className="font-semibold">{user.email}</span>
				</p>
			</div>
			<button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
				Claim Your Discount
			</button>
		</div>
	);
}

export { PersonalizedBanner, GeneralBanner };
