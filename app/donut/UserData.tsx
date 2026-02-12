async function getUser(id: number) {
	try {
		const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
			next: { revalidate: 60 },
		});

		await new Promise((resolve) => setTimeout(resolve, 1000));

		if (!res.ok) {
			console.error("API request failed:", res.status, res.statusText);
			return null;
		}

		return await res.json();
	} catch (error) {
		console.error("Failed to fetch user:", error);
		return null;
	}
}

export async function UserData() {
	const user = await getUser(1);
	const displayUser = user;

	if (!displayUser) {
		return (
			<div className="p-6 bg-red-50 border border-red-200 rounded-lg">
				<p className="text-red-700 font-medium">Unable to load user data. Please try again later.</p>
			</div>
		);
	}

	return (
		<div className="flex items-start gap-5">
			<div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-purple-500/25">
				{displayUser.name.charAt(0)}
			</div>
			<div className="flex-1 space-y-2">
				<div>
					<h3 className="text-xl font-bold text-gray-900">{displayUser.name}</h3>
					<p className="text-sm font-medium text-purple-600">@{displayUser.username}</p>
				</div>
				<p className="text-gray-600 flex items-center gap-2">
					<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
						/>
					</svg>
					{displayUser.email}
				</p>
				<p className="text-gray-600 flex items-center gap-2">
					<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
						/>
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
					</svg>
					{displayUser.address.city}, {displayUser.address.street}
				</p>
				<div className="pt-3 border-t border-gray-100 mt-3">
					<p className="text-sm text-gray-500 flex items-center gap-2">
						<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
							/>
						</svg>
						{displayUser.company.name}
					</p>
					<p className="text-xs text-gray-400 italic mt-1">"{displayUser.company.catchPhrase}"</p>
				</div>
			</div>
		</div>
	);
}
